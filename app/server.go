package main

import (
	"bufio"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net"
	"net/http"
	"os"
	"os/signal"
	"path"
	"path/filepath"
	"strconv"
	"strings"
	"sync"
	"syscall"
	"time"

	"github.com/gorilla/websocket"
	"go.yaml.in/yaml/v3"
	"golang.org/x/net/icmp"
	"golang.org/x/net/ipv4"
)

const (
	AppVersion = "2.4.0"

	WSSendBufferSize  = 256
	WSReadBufferSize  = 4096
	WSWriteBufferSize = 4096
	ShutdownTimeout   = 30 * time.Second

	// Default min intervals in seconds
	minCryptoRefresh   = 30
	minCurrencyRefresh = 60
	minThemeCheck      = 1
	defaultHTTPTimeout = 10 * time.Second
)

// Config is the root YAML config.
type Config struct {
	Server    ServerConfig    `yaml:"server"`
	Weather   WeatherConfig   `yaml:"weather"`
	Crypto    CryptoConfig    `yaml:"crypto"`
	Currency  CurrencyConfig  `yaml:"currency"`
	WebSocket WebSocketConfig `yaml:"websocket"`
	Theme     ThemeConfig     `yaml:"theme"`
	Remote    RemoteConfig    `yaml:"remote"`
}

type ServerConfig struct {
	Port         int    `yaml:"port"`
	Host         string `yaml:"host"`
	ReadTimeout  int    `yaml:"read_timeout"`
	WriteTimeout int    `yaml:"write_timeout"`
	IdleTimeout  int    `yaml:"idle_timeout"`
	StaticDir    string `yaml:"static_dir"`
}

type WeatherLocation struct {
	Name        string  `json:"name" yaml:"name"`
	City        string  `json:"city" yaml:"city"`
	Lat         float64 `json:"lat" yaml:"lat"`
	Lon         float64 `json:"lon" yaml:"lon"`
	Units       string  `json:"units" yaml:"units"`
	RefreshRate int     `json:"refresh_rate" yaml:"refresh_rate"`
}

// CustomProvider describes a user-defined HTTP endpoint.
// url supports placeholders: {lat} {lon} {api_key} {units} {symbols} {vs_currency} {base}
// json_paths maps output field to a dotted path in the JSON response, e.g. "main.temp".
type CustomProvider struct {
	URL       string            `yaml:"url"`
	Headers   map[string]string `yaml:"headers"`
	JSONPaths map[string]string `yaml:"json_paths"`
}

type WeatherProvider struct {
	Type     string            `yaml:"type"` // open-meteo | openweathermap | weatherapi | custom
	APIKey   string            `yaml:"api_key"`
	Fallback []string          `yaml:"fallback"`
	Custom   *CustomProvider   `yaml:"custom"`
	Units    string            `yaml:"units"`
	BaseURL  string            `yaml:"base_url"`
	Headers  map[string]string `yaml:"headers"`
}

type WeatherConfig struct {
	Enabled   bool              `yaml:"enabled"`
	Provider  WeatherProvider   `yaml:"provider"`
	Locations []WeatherLocation `yaml:"locations"`
}

type CryptoProvider struct {
	Type     string          `yaml:"type"` // binance | kraken | coinbase | coingecko | coinapi | cryptocompare | custom
	APIKey   string          `yaml:"api_key"`
	Fallback []string        `yaml:"fallback"`
	Custom   *CustomProvider `yaml:"custom"`
	BaseURL  string          `yaml:"base_url"`
}

type CryptoConfig struct {
	Enabled     bool           `yaml:"enabled"`
	Provider    CryptoProvider `yaml:"provider"`
	Currencies  []string       `yaml:"currencies"`
	VsCurrency  string         `yaml:"vs_currency"`
	RefreshRate int            `yaml:"refresh_rate"`
	Normalize   bool           `yaml:"normalize"`
}

type CurrencyProvider struct {
	Type     string          `yaml:"type"` // frankfurter | cbr | ecb | exchangerate | openexchange | custom
	APIKey   string          `yaml:"api_key"`
	Fallback []string        `yaml:"fallback"`
	Custom   *CustomProvider `yaml:"custom"`
	BaseURL  string          `yaml:"base_url"`
}

type CurrencyConfig struct {
	Enabled     bool             `yaml:"enabled"`
	Provider    CurrencyProvider `yaml:"provider"`
	Base        string           `yaml:"base"`
	Currencies  []string         `yaml:"currencies"`
	RefreshRate int              `yaml:"refresh_rate"`
}

type WebSocketConfig struct {
	PingInterval   int `yaml:"ping_interval"`
	PongWait       int `yaml:"pong_wait"`
	WriteWait      int `yaml:"write_wait"`
	MaxMessageSize int `yaml:"max_message_size"`
	SendBufferSize int `yaml:"send_buffer_size"`
}

type ThemeConfig struct {
	Mode          string   `yaml:"mode"`
	DefaultTheme  string   `yaml:"default_theme"`
	CheckInterval int      `yaml:"check_interval"`
	Devices       []Device `yaml:"devices"`
}

type Device struct {
	IP           string `yaml:"ip"`
	Theme        string `yaml:"theme"`
	CheckTimeout int    `yaml:"check_timeout"`
}

type RemoteConfig struct {
	Enabled           bool   `yaml:"enabled"`
	PresetFile        string `yaml:"preset_file"`
	ForceHideSettings bool   `yaml:"force_hide_settings"`
	ForceTheme        bool   `yaml:"force_theme"`
}

// RemotePreset mirrors the client-side localStorage schema.
type RemotePreset struct {
	Theme           string                 `json:"theme"`
	ThemeMode       string                 `json:"themeMode"`
	LightThemeStart string                 `json:"lightThemeStart"`
	LightThemeEnd   string                 `json:"lightThemeEnd"`
	GlobalTimezone  string                 `json:"globalTimezone"`
	BgMode          string                 `json:"bgMode"`
	WidgetData      map[string]interface{} `json:"widgetData"`
	BgImage         string                 `json:"bgImage"`
	CustomImages    map[string]string      `json:"customImages"`
	AnimationSpeed  float64                `json:"animationSpeed"`
	SnapEnabled     bool                   `json:"snapEnabled"`
	WidgetCounter   int                    `json:"widgetCounter"`
	PinCode         string                 `json:"pinCode"`
	DisableSysCtx   bool                   `json:"disableSystemContextMenu"`
	HideButtons     bool                   `json:"hideButtons"`
	Language        string                 `json:"language"`
	CustomQuote     string                 `json:"customQuote"`
}

type WSMessage struct {
	Type      string          `json:"type"`
	Data      json.RawMessage `json:"data,omitempty"`
	Timestamp int64           `json:"timestamp"`
}

// WSClient uses done channel so senders never write to a closed Send channel.
type WSClient struct {
	Conn      *websocket.Conn
	Send      chan []byte
	done      chan struct{}
	closeOnce sync.Once
	mu        sync.Mutex
	closed    bool
	lastPing  time.Time
}

func (c *WSClient) safeClose() {
	c.closeOnce.Do(func() {
		c.mu.Lock()
		c.closed = true
		c.mu.Unlock()
		close(c.done)
		close(c.Send)
	})
}

func (c *WSClient) isClosed() bool {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.closed
}

// trySend safely enqueues data; select on done prevents send-on-closed panic.
func (c *WSClient) trySend(data []byte) bool {
	select {
	case <-c.done:
		return false
	case c.Send <- data:
		return true
	default:
		return false
	}
}

type WeatherData struct {
	Location    string  `json:"location"`
	City        string  `json:"city"`
	Temperature float64 `json:"temperature"`
	FeelsLike   float64 `json:"feels_like"`
	Humidity    int     `json:"humidity"`
	Pressure    int     `json:"pressure"`
	WindSpeed   float64 `json:"wind_speed"`
	Description string  `json:"description"`
	Icon        string  `json:"icon"`
	Units       string  `json:"units"`
	UpdatedAt   int64   `json:"updated_at"`
}

type CryptoData map[string]map[string]float64

type CurrencyData struct {
	Date       string                  `json:"date"`
	Timestamp  string                  `json:"timestamp"`
	Currencies map[string]CurrencyInfo `json:"currencies"`
}

type CurrencyInfo struct {
	ID       string  `json:"id"`
	NumCode  string  `json:"num_code"`
	CharCode string  `json:"char_code"`
	Nominal  int     `json:"nominal"`
	Name     string  `json:"name"`
	Value    float64 `json:"value"`
	Previous float64 `json:"previous"`
}

type App struct {
	config     Config
	configDir  string
	wsClients  map[*WSClient]bool
	wsMu       sync.RWMutex
	upgrader   websocket.Upgrader
	shutdown   bool
	shutdownMu sync.RWMutex
	startTime  time.Time
	logger     *log.Logger

	weatherData      map[string]WeatherData
	weatherMu        sync.RWMutex
	weatherUpdatedAt time.Time

	cryptoData      CryptoData
	cryptoMu        sync.RWMutex
	cryptoUpdatedAt time.Time

	currencyData      *CurrencyData
	currencyMu        sync.RWMutex
	currencyUpdatedAt time.Time

	currentTheme string
	themeMu      sync.RWMutex

	weatherLocations []WeatherLocation
	locationMu       sync.RWMutex

	themeCancel context.CancelFunc
	themeMuCtx  sync.Mutex

	remoteMu     sync.RWMutex
	remotePreset *RemotePreset
}

func main() {
	app := &App{
		configDir:    "./configs",
		startTime:    time.Now(),
		wsClients:    make(map[*WSClient]bool),
		currentTheme: "light",
		weatherData:  make(map[string]WeatherData),
	}

	app.setupLogging()
	app.logger.Printf("Starting HTTP Server v%s", AppVersion)

	os.MkdirAll(app.configDir, 0700)
	app.loadConfig()
	app.initUpgrader()

	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	if app.config.Weather.Enabled {
		go app.weatherFetcher(ctx)
	}
	if app.config.Crypto.Enabled {
		go app.cryptoFetcher(ctx)
	}
	if app.config.Currency.Enabled {
		go app.currencyFetcher(ctx)
	}
	app.startThemeChecker(ctx)

	mux := http.NewServeMux()
	mux.HandleFunc("/", app.handleStatic)
	mux.HandleFunc("/ws", app.handleWebSocket)
	mux.HandleFunc("/health", app.handleHealth)
	mux.HandleFunc("/api/weather", app.handleWeatherAPI)
	mux.HandleFunc("/api/crypto", app.handleCryptoAPI)
	mux.HandleFunc("/api/currency", app.handleCurrencyAPI)
	mux.HandleFunc("/api/config", app.handleConfigAPI)
	mux.HandleFunc("/api/theme", app.handleThemeAPI)
	mux.HandleFunc("/api/locations", app.handleLocationsAPI)
	mux.HandleFunc("/api/remote/preset", app.handleRemotePreset)

	server := &http.Server{
		Addr:         fmt.Sprintf("%s:%d", app.config.Server.Host, app.config.Server.Port),
		Handler:      app.loggingMiddleware(mux),
		ReadTimeout:  time.Duration(app.config.Server.ReadTimeout) * time.Second,
		WriteTimeout: time.Duration(app.config.Server.WriteTimeout) * time.Second,
		IdleTimeout:  time.Duration(app.config.Server.IdleTimeout) * time.Second,
		ErrorLog:     app.logger,
	}

	shutdownChan := make(chan os.Signal, 1)
	signal.Notify(shutdownChan, syscall.SIGINT, syscall.SIGTERM, syscall.SIGQUIT)

	go func() {
		sig := <-shutdownChan
		app.logger.Printf("Received signal %v, initiating graceful shutdown...", sig)

		app.shutdownMu.Lock()
		app.shutdown = true
		app.shutdownMu.Unlock()

		cancel()
		app.closeAllWebSockets()

		shutdownCtx, cancelShutdown := context.WithTimeout(context.Background(), ShutdownTimeout)
		defer cancelShutdown()
		if err := server.Shutdown(shutdownCtx); err != nil {
			app.logger.Printf("Server shutdown error: %v", err)
		}
	}()

	app.logger.Printf("Starting server on http://%s:%d", app.config.Server.Host, app.config.Server.Port)
	app.logger.Printf("Health check: http://%s:%d/health", app.config.Server.Host, app.config.Server.Port)

	if err := server.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		app.logger.Fatalf("Server failed: %v", err)
	}

	app.logger.Println("Server stopped gracefully")
}

func (app *App) initUpgrader() {
	app.upgrader = websocket.Upgrader{
		ReadBufferSize:  WSReadBufferSize,
		WriteBufferSize: WSWriteBufferSize,
		CheckOrigin: func(r *http.Request) bool {
			origin := r.Header.Get("Origin")
			if origin == "" {
				return true // non-browser client
			}
			host := r.Host
			return strings.HasSuffix(origin, "://"+host)
		},
	}
}

func (app *App) setupLogging() {
	app.logger = log.New(os.Stdout, "", log.LstdFlags)
}

func (app *App) loadConfig() {
	configPath := filepath.Join(app.configDir, "config.yaml")

	// Sensible defaults; overwritten by config.yaml when present.
	app.config = Config{
		Server: ServerConfig{
			Port:         8080,
			Host:         "0.0.0.0",
			ReadTimeout:  15,
			WriteTimeout: 15,
			IdleTimeout:  120,
			StaticDir:    "assets",
		},
		Weather: WeatherConfig{
			Enabled:  false,
			Provider: WeatherProvider{Type: "open-meteo", Units: "metric"},
			Locations: []WeatherLocation{
				{Name: "moscow", City: "Moscow", Lat: 55.7558, Lon: 37.6173, Units: "metric", RefreshRate: 60},
				{Name: "london", City: "London", Lat: 51.5074, Lon: -0.1278, Units: "metric", RefreshRate: 60},
			},
		},
		Crypto: CryptoConfig{
			Enabled:     true,
			Provider:    CryptoProvider{Type: "binance"},
			Currencies:  []string{"BTCUSDT", "ETHUSDT"},
			VsCurrency:  "usdt",
			RefreshRate: 120,
			Normalize:   true,
		},
		Currency: CurrencyConfig{
			Enabled:     true,
			Provider:    CurrencyProvider{Type: "frankfurter"},
			Base:        "USD",
			Currencies:  []string{"EUR", "GBP", "CNY", "JPY"},
			RefreshRate: 300,
		},
		WebSocket: WebSocketConfig{
			PingInterval:   30,
			PongWait:       60,
			WriteWait:      10,
			MaxMessageSize: 4096,
			SendBufferSize: WSSendBufferSize,
		},
		Theme: ThemeConfig{
			Mode:          "static",
			DefaultTheme:  "light",
			CheckInterval: 30,
			Devices:       []Device{},
		},
		Remote: RemoteConfig{
			Enabled:           false,
			PresetFile:        "preset.json",
			ForceHideSettings: false,
			ForceTheme:        false,
		},
	}

	if _, err := os.Stat(configPath); os.IsNotExist(err) {
		app.logger.Println("Using default config, creating config.yaml")
		app.saveConfig()
	} else {
		data, err := os.ReadFile(configPath)
		if err != nil {
			app.logger.Printf("Failed to read config: %v, using defaults", err)
		} else if err := yaml.Unmarshal(data, &app.config); err != nil {
			app.logger.Printf("Failed to parse config: %v, using defaults", err)
		} else {
			app.logger.Println("Loaded config.yaml")
		}
	}

	if app.config.Server.StaticDir == "" {
		app.config.Server.StaticDir = "assets"
	}
	if app.config.WebSocket.SendBufferSize <= 0 {
		app.config.WebSocket.SendBufferSize = WSSendBufferSize
	}
	if app.config.Remote.PresetFile == "" {
		app.config.Remote.PresetFile = "preset.json"
	}
	if app.config.Weather.Provider.Type == "" {
		app.config.Weather.Provider.Type = "open-meteo"
	}
	if app.config.Weather.Provider.Units == "" {
		app.config.Weather.Provider.Units = "metric"
	}
	if app.config.Crypto.Provider.Type == "" {
		app.config.Crypto.Provider.Type = "binance"
	}
	if app.config.Currency.Provider.Type == "" {
		app.config.Currency.Provider.Type = "frankfurter"
	}
	if app.config.Currency.Base == "" {
		app.config.Currency.Base = "USD"
	}

	app.weatherLocations = append([]WeatherLocation(nil), app.config.Weather.Locations...)

	app.themeMu.Lock()
	app.currentTheme = app.config.Theme.DefaultTheme
	app.themeMu.Unlock()

	app.loadRemotePreset()
}

// saveConfig persists the current config under configDir.
func (app *App) saveConfig() {
	data, err := yaml.Marshal(&app.config)
	if err != nil {
		app.logger.Printf("Failed to marshal config: %v", err)
		return
	}
	if err := os.WriteFile(filepath.Join(app.configDir, "config.yaml"), data, 0644); err != nil {
		app.logger.Printf("Failed to write config: %v", err)
	}
}

func (app *App) loadRemotePreset() {
	if !app.config.Remote.Enabled {
		return
	}
	p := filepath.Join(app.configDir, app.config.Remote.PresetFile)
	data, err := os.ReadFile(p)
	if err != nil {
		app.logger.Printf("Remote preset not loaded: %v", err)
		return
	}
	var preset RemotePreset
	if err := json.Unmarshal(data, &preset); err != nil {
		app.logger.Printf("Remote preset parse error: %v", err)
		return
	}
	app.remoteMu.Lock()
	app.remotePreset = &preset
	app.remoteMu.Unlock()
	app.logger.Printf("Remote preset loaded: %d widgets, theme=%s", len(preset.WidgetData), preset.Theme)
}

// snapshotRemotePreset returns a deep copy safe to marshal outside the lock.
func (app *App) snapshotRemotePreset() *RemotePreset {
	app.remoteMu.RLock()
	defer app.remoteMu.RUnlock()
	if app.remotePreset == nil {
		return nil
	}
	b, err := json.Marshal(app.remotePreset)
	if err != nil {
		return nil
	}
	var cp RemotePreset
	if err := json.Unmarshal(b, &cp); err != nil {
		return nil
	}
	return &cp
}

func (app *App) getLocations() []WeatherLocation {
	app.locationMu.RLock()
	defer app.locationMu.RUnlock()
	return append([]WeatherLocation(nil), app.weatherLocations...)
}

// httpClient is a shared client with a default timeout.
var httpClient = &http.Client{Timeout: defaultHTTPTimeout}

// jsonPathGet walks a dotted path like "main.temp" or "weather.0.icon".
func jsonPathGet(root interface{}, path string) (interface{}, bool) {
	if path == "" {
		return root, true
	}
	cur := root
	for _, part := range strings.Split(path, ".") {
		switch node := cur.(type) {
		case map[string]interface{}:
			v, ok := node[part]
			if !ok {
				return nil, false
			}
			cur = v
		case []interface{}:
			idx, err := strconv.Atoi(part)
			if err != nil || idx < 0 || idx >= len(node) {
				return nil, false
			}
			cur = node[idx]
		default:
			return nil, false
		}
	}
	return cur, true
}

func jsonPathFloat(root interface{}, path string) (float64, bool) {
	v, ok := jsonPathGet(root, path)
	if !ok {
		return 0, false
	}
	switch n := v.(type) {
	case float64:
		return n, true
	case int:
		return float64(n), true
	case json.Number:
		f, err := n.Float64()
		return f, err == nil
	}
	return 0, false
}

func jsonPathString(root interface{}, path string) (string, bool) {
	v, ok := jsonPathGet(root, path)
	if !ok {
		return "", false
	}
	s, ok := v.(string)
	return s, ok
}

func jsonPathInt(root interface{}, path string) (int, bool) {
	f, ok := jsonPathFloat(root, path)
	return int(f), ok
}

// fetchWeatherForLocation fetches one location using the configured provider.
func (app *App) fetchWeatherForLocation(location WeatherLocation) {
	provider := app.config.Weather.Provider
	wd, err := app.fetchWeatherByProvider(provider, location)
	if err != nil && len(provider.Fallback) > 0 {
		for _, fb := range provider.Fallback {
			alt := provider
			alt.Type = fb
			wd, err = app.fetchWeatherByProvider(alt, location)
			if err == nil {
				break
			}
			app.logger.Printf("Weather fallback %s failed for %s: %v", fb, location.Name, err)
		}
	}
	if err != nil {
		app.logger.Printf("Weather fetch error for %s: %v", location.Name, err)
		return
	}

	app.weatherMu.Lock()
	app.weatherData[location.Name] = wd
	app.weatherUpdatedAt = time.Now()
	app.weatherMu.Unlock()

	app.logger.Printf("Weather updated for %s: %.1f %s, %s", location.Name, wd.Temperature, wd.Units, wd.Description)
}

func (app *App) fetchWeatherByProvider(p WeatherProvider, loc WeatherLocation) (WeatherData, error) {
	switch strings.ToLower(p.Type) {
	case "open-meteo":
		return app.fetchWeatherOpenMeteo(p, loc)
	case "openweathermap":
		return app.fetchWeatherOpenWeatherMap(p, loc)
	case "weatherapi":
		return app.fetchWeatherAPI(p, loc)
	case "custom":
		return app.fetchWeatherCustom(p, loc)
	}
	return WeatherData{}, fmt.Errorf("unknown weather provider: %s", p.Type)
}

func (app *App) fetchWeatherOpenMeteo(p WeatherProvider, loc WeatherLocation) (WeatherData, error) {
	unitParam := "celsius"
	if loc.Units == "imperial" {
		unitParam = "fahrenheit"
	}
	base := p.BaseURL
	if base == "" {
		base = "https://api.open-meteo.com/v1/forecast"
	}
	url := fmt.Sprintf(
		"%s?latitude=%.4f&longitude=%.4f&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&temperature_unit=%s&timezone=auto",
		base, loc.Lat, loc.Lon, unitParam,
	)
	resp, err := httpClient.Get(url)
	if err != nil {
		return WeatherData{}, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return WeatherData{}, fmt.Errorf("open-meteo status %d: %s", resp.StatusCode, string(body))
	}

	var apiResp struct {
		Current struct {
			Temperature2m       float64 `json:"temperature_2m"`
			RelativeHumidity2m  int     `json:"relative_humidity_2m"`
			ApparentTemperature float64 `json:"apparent_temperature"`
			WeatherCode         int     `json:"weather_code"`
			WindSpeed10m        float64 `json:"wind_speed_10m"`
		} `json:"current"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&apiResp); err != nil {
		return WeatherData{}, err
	}

	desc, icon := weatherCodeToDesc(apiResp.Current.WeatherCode)
	return WeatherData{
		Location:    loc.Name,
		City:        loc.City,
		Temperature: apiResp.Current.Temperature2m,
		FeelsLike:   apiResp.Current.ApparentTemperature,
		Humidity:    apiResp.Current.RelativeHumidity2m,
		Pressure:    0, // open-meteo current does not include pressure
		WindSpeed:   apiResp.Current.WindSpeed10m,
		Description: desc,
		Icon:        icon,
		Units:       loc.Units,
		UpdatedAt:   time.Now().Unix(),
	}, nil
}

func (app *App) fetchWeatherOpenWeatherMap(p WeatherProvider, loc WeatherLocation) (WeatherData, error) {
	if p.APIKey == "" {
		return WeatherData{}, fmt.Errorf("openweathermap: api_key required")
	}
	base := p.BaseURL
	if base == "" {
		base = "https://api.openweathermap.org/data/2.5/weather"
	}
	url := fmt.Sprintf(
		"%s?lat=%.4f&lon=%.4f&appid=%s&units=%s",
		base, loc.Lat, loc.Lon, p.APIKey, loc.Units,
	)
	resp, err := httpClient.Get(url)
	if err != nil {
		return WeatherData{}, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return WeatherData{}, fmt.Errorf("openweathermap status %d: %s", resp.StatusCode, string(body))
	}

	var apiResp struct {
		Main struct {
			Temp      float64 `json:"temp"`
			FeelsLike float64 `json:"feels_like"`
			Humidity  int     `json:"humidity"`
			Pressure  int     `json:"pressure"`
		} `json:"main"`
		Weather []struct {
			Description string `json:"description"`
			Icon        string `json:"icon"`
		} `json:"weather"`
		Wind struct {
			Speed float64 `json:"speed"`
		} `json:"wind"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&apiResp); err != nil {
		return WeatherData{}, err
	}

	var desc, icon string
	if len(apiResp.Weather) > 0 {
		desc = apiResp.Weather[0].Description
		icon = apiResp.Weather[0].Icon
	}
	return WeatherData{
		Location:    loc.Name,
		City:        loc.City,
		Temperature: apiResp.Main.Temp,
		FeelsLike:   apiResp.Main.FeelsLike,
		Humidity:    apiResp.Main.Humidity,
		Pressure:    apiResp.Main.Pressure,
		WindSpeed:   apiResp.Wind.Speed,
		Description: desc,
		Icon:        icon,
		Units:       loc.Units,
		UpdatedAt:   time.Now().Unix(),
	}, nil
}

// fetchWeatherAPI supports weatherapi.com; kept minimal and generic.
func (app *App) fetchWeatherAPI(p WeatherProvider, loc WeatherLocation) (WeatherData, error) {
	if p.APIKey == "" {
		return WeatherData{}, fmt.Errorf("weatherapi: api_key required")
	}
	base := p.BaseURL
	if base == "" {
		base = "https://api.weatherapi.com/v1/current.json"
	}
	url := fmt.Sprintf("%s?key=%s&q=%.4f,%.4f", base, p.APIKey, loc.Lat, loc.Lon)
	resp, err := httpClient.Get(url)
	if err != nil {
		return WeatherData{}, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return WeatherData{}, fmt.Errorf("weatherapi status %d: %s", resp.StatusCode, string(body))
	}
	var root interface{}
	if err := json.NewDecoder(resp.Body).Decode(&root); err != nil {
		return WeatherData{}, err
	}
	temp, _ := jsonPathFloat(root, "current.temp_c")
	if loc.Units == "imperial" {
		if f, ok := jsonPathFloat(root, "current.temp_f"); ok {
			temp = f
		}
	}
	feels, _ := jsonPathFloat(root, "current.feelslike_c")
	if loc.Units == "imperial" {
		if f, ok := jsonPathFloat(root, "current.feelslike_f"); ok {
			feels = f
		}
	}
	humidity, _ := jsonPathInt(root, "current.humidity")
	pressure, _ := jsonPathFloat(root, "current.pressure_mb")
	windKph, _ := jsonPathFloat(root, "current.wind_kph")
	desc, _ := jsonPathString(root, "current.condition.text")
	icon, _ := jsonPathString(root, "current.condition.icon")
	return WeatherData{
		Location:    loc.Name,
		City:        loc.City,
		Temperature: temp,
		FeelsLike:   feels,
		Humidity:    humidity,
		Pressure:    int(pressure),
		WindSpeed:   windKph,
		Description: desc,
		Icon:        icon,
		Units:       loc.Units,
		UpdatedAt:   time.Now().Unix(),
	}, nil
}

func (app *App) fetchWeatherCustom(p WeatherProvider, loc WeatherLocation) (WeatherData, error) {
	if p.Custom == nil || p.Custom.URL == "" {
		return WeatherData{}, fmt.Errorf("custom weather: url required")
	}
	url := strings.NewReplacer(
		"{lat}", fmt.Sprintf("%.4f", loc.Lat),
		"{lon}", fmt.Sprintf("%.4f", loc.Lon),
		"{api_key}", p.APIKey,
		"{units}", loc.Units,
	).Replace(p.Custom.URL)

	req, err := http.NewRequest(http.MethodGet, url, nil)
	if err != nil {
		return WeatherData{}, err
	}
	for k, v := range p.Custom.Headers {
		req.Header.Set(k, strings.ReplaceAll(v, "{api_key}", p.APIKey))
	}
	resp, err := httpClient.Do(req)
	if err != nil {
		return WeatherData{}, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return WeatherData{}, fmt.Errorf("custom weather status %d: %s", resp.StatusCode, string(body))
	}
	var root interface{}
	if err := json.NewDecoder(resp.Body).Decode(&root); err != nil {
		return WeatherData{}, err
	}

	getFloat := func(key string) float64 {
		if path, ok := p.Custom.JSONPaths[key]; ok {
			if v, ok := jsonPathFloat(root, path); ok {
				return v
			}
		}
		return 0
	}
	getStr := func(key string) string {
		if path, ok := p.Custom.JSONPaths[key]; ok {
			if v, ok := jsonPathString(root, path); ok {
				return v
			}
		}
		return ""
	}
	getInt := func(key string) int {
		if path, ok := p.Custom.JSONPaths[key]; ok {
			if v, ok := jsonPathInt(root, path); ok {
				return v
			}
		}
		return 0
	}

	return WeatherData{
		Location:    loc.Name,
		City:        loc.City,
		Temperature: getFloat("temperature"),
		FeelsLike:   getFloat("feels_like"),
		Humidity:    getInt("humidity"),
		Pressure:    getInt("pressure"),
		WindSpeed:   getFloat("wind_speed"),
		Description: getStr("description"),
		Icon:        getStr("icon"),
		Units:       loc.Units,
		UpdatedAt:   time.Now().Unix(),
	}, nil
}

// weatherCodeToDesc maps WMO weather codes (used by open-meteo) to text and icon.
func weatherCodeToDesc(code int) (string, string) {
	switch code {
	case 0:
		return "clear sky", "01d"
	case 1, 2, 3:
		return "partly cloudy", "03d"
	case 45, 48:
		return "fog", "50d"
	case 51, 53, 55, 56, 57:
		return "drizzle", "09d"
	case 61, 63, 65, 66, 67:
		return "rain", "10d"
	case 71, 73, 75, 77:
		return "snow", "13d"
	case 80, 81, 82:
		return "rain showers", "09d"
	case 85, 86:
		return "snow showers", "13d"
	case 95, 96, 99:
		return "thunderstorm", "11d"
	}
	return "unknown", "01d"
}

func (app *App) fetchAllWeather() {
	locations := app.getLocations()
	var wg sync.WaitGroup
	for _, loc := range locations {
		wg.Add(1)
		go func(l WeatherLocation) {
			defer wg.Done()
			app.fetchWeatherForLocation(l)
		}(loc)
	}
	wg.Wait()
	app.broadcastAllWeather()
}

// snapshotWeather returns a deep copy safe to marshal outside the lock.
func (app *App) snapshotWeather() map[string]WeatherData {
	app.weatherMu.RLock()
	defer app.weatherMu.RUnlock()
	out := make(map[string]WeatherData, len(app.weatherData))
	for k, v := range app.weatherData {
		out[k] = v
	}
	return out
}

func (app *App) broadcastAllWeather() {
	app.broadcastData("weathers", app.snapshotWeather())
}

func (app *App) weatherFetcher(ctx context.Context) {
	app.logger.Printf("Weather fetcher started (provider: %s)", app.config.Weather.Provider.Type)
	app.fetchAllWeather()

	ticker := time.NewTicker(60 * time.Second)
	defer ticker.Stop()

	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			app.fetchAllWeather()
		}
	}
}

func (app *App) cryptoFetcher(ctx context.Context) {
	app.logger.Printf("Crypto fetcher started for %v (provider: %s, refresh: %ds)",
		app.config.Crypto.Currencies, app.config.Crypto.Provider.Type, app.config.Crypto.RefreshRate)
	app.fetchCrypto()

	interval := time.Duration(app.config.Crypto.RefreshRate) * time.Second
	if interval < minCryptoRefresh*time.Second {
		interval = minCryptoRefresh * time.Second
	}
	ticker := time.NewTicker(interval)
	defer ticker.Stop()

	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			app.fetchCrypto()
		}
	}
}

func (app *App) fetchCrypto() {
	provider := app.config.Crypto.Provider
	data, err := app.fetchCryptoByProvider(provider)
	if err != nil && len(provider.Fallback) > 0 {
		for _, fb := range provider.Fallback {
			alt := provider
			alt.Type = fb
			data, err = app.fetchCryptoByProvider(alt)
			if err == nil {
				break
			}
			app.logger.Printf("Crypto fallback %s failed: %v", fb, err)
		}
	}
	if err != nil {
		app.logger.Printf("Crypto fetch error: %v", err)
		return
	}

	app.cryptoMu.Lock()
	app.cryptoData = data
	app.cryptoUpdatedAt = time.Now()
	app.cryptoMu.Unlock()

	app.logger.Printf("Crypto updated: %v", data)
	app.broadcastData("crypto", data)
}

func (app *App) fetchCryptoByProvider(p CryptoProvider) (CryptoData, error) {
	switch strings.ToLower(p.Type) {
	case "binance":
		return app.fetchCryptoBinance(p)
	case "kraken":
		return app.fetchCryptoKraken(p)
	case "coinbase":
		return app.fetchCryptoCoinbase(p)
	case "coingecko":
		return app.fetchCryptoCoinGecko(p)
	case "coinapi":
		return app.fetchCryptoCoinAPI(p)
	case "cryptocompare":
		return app.fetchCryptoCryptoCompare(p)
	case "custom":
		return app.fetchCryptoCustom(p)
	}
	return nil, fmt.Errorf("unknown crypto provider: %s", p.Type)
}

func (app *App) fetchCryptoBinance(p CryptoProvider) (CryptoData, error) {
	base := p.BaseURL
	if base == "" {
		base = "https://data-api.binance.vision"
	}
	symbolsJSON, err := json.Marshal(app.config.Crypto.Currencies)
	if err != nil {
		return nil, err
	}
	url := fmt.Sprintf("%s/api/v3/ticker/price?symbols=%s", base, string(symbolsJSON))
	resp, err := httpClient.Get(url)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("binance status %d: %s", resp.StatusCode, string(body))
	}
	var arr []struct {
		Symbol string `json:"symbol"`
		Price  string `json:"price"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&arr); err != nil {
		return nil, err
	}

	out := make(CryptoData)
	for _, item := range arr {
		price, err := strconv.ParseFloat(item.Price, 64)
		if err != nil {
			continue
		}
		baseAsset, quote := splitSymbol(item.Symbol, app.config.Crypto.Currencies)
		if baseAsset == "" {
			continue
		}
		if out[baseAsset] == nil {
			out[baseAsset] = make(map[string]float64)
		}
		out[baseAsset][strings.ToLower(quote)] = price
	}
	return out, nil
}

// splitSymbol extracts BASE and QUOTE from a symbol like BTCUSDT given the configured pairs.
func splitSymbol(symbol string, pairs []string) (string, string) {
	quotes := []string{"USDT", "USDC", "BUSD", "USD", "EUR", "BTC", "ETH", "BNB"}
	upper := strings.ToUpper(symbol)
	for _, q := range quotes {
		if strings.HasSuffix(upper, q) && len(upper) > len(q) {
			return upper[:len(upper)-len(q)], q
		}
	}
	return "", ""
}

func (app *App) fetchCryptoKraken(p CryptoProvider) (CryptoData, error) {
	base := p.BaseURL
	if base == "" {
		base = "https://api.kraken.com/0/public/Ticker"
	}
	// Kraken accepts comma-separated pairs.
	pairs := strings.Join(app.config.Crypto.Currencies, ",")
	url := fmt.Sprintf("%s?pair=%s", base, pairs)
	resp, err := httpClient.Get(url)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("kraken status %d: %s", resp.StatusCode, string(body))
	}
	var apiResp struct {
		Error  []string `json:"error"`
		Result map[string]struct {
			Close []string `json:"c"`
		} `json:"result"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&apiResp); err != nil {
		return nil, err
	}
	if len(apiResp.Error) > 0 {
		return nil, fmt.Errorf("kraken: %s", strings.Join(apiResp.Error, ", "))
	}

	out := make(CryptoData)
	for key, val := range apiResp.Result {
		if len(val.Close) == 0 {
			continue
		}
		price, err := strconv.ParseFloat(val.Close[0], 64)
		if err != nil {
			continue
		}
		// Kraken prefixes X/Z; strip and normalize.
		name := strings.TrimPrefix(key, "X")
		name = strings.TrimPrefix(name, "Z")
		baseAsset, quote := splitSymbol(name, app.config.Crypto.Currencies)
		if baseAsset == "" {
			continue
		}
		if out[baseAsset] == nil {
			out[baseAsset] = make(map[string]float64)
		}
		out[baseAsset][strings.ToLower(quote)] = price
	}
	return out, nil
}

func (app *App) fetchCryptoCoinbase(p CryptoProvider) (CryptoData, error) {
	out := make(CryptoData)
	for _, pair := range app.config.Crypto.Currencies {
		base := p.BaseURL
		if base == "" {
			base = "https://api.coinbase.com/v2/prices"
		}
		url := fmt.Sprintf("%s/%s/spot", base, pair)
		resp, err := httpClient.Get(url)
		if err != nil {
			return nil, err
		}
		body, err := io.ReadAll(resp.Body)
		resp.Body.Close()
		if err != nil {
			return nil, err
		}
		if resp.StatusCode != http.StatusOK {
			return nil, fmt.Errorf("coinbase status %d: %s", resp.StatusCode, string(body))
		}
		var apiResp struct {
			Data struct {
				Base  string `json:"base"`
				Quote string `json:"currency"`
				Amt   string `json:"amount"`
			} `json:"data"`
		}
		if err := json.Unmarshal(body, &apiResp); err != nil {
			return nil, err
		}
		price, err := strconv.ParseFloat(apiResp.Data.Amt, 64)
		if err != nil {
			continue
		}
		if out[apiResp.Data.Base] == nil {
			out[apiResp.Data.Base] = make(map[string]float64)
		}
		out[apiResp.Data.Base][strings.ToLower(apiResp.Data.Quote)] = price
	}
	return out, nil
}

func (app *App) fetchCryptoCoinGecko(p CryptoProvider) (CryptoData, error) {
	base := p.BaseURL
	if base == "" {
		base = "https://api.coingecko.com/api/v3"
	}
	currencies := strings.Join(app.config.Crypto.Currencies, ",")
	url := fmt.Sprintf("%s/simple/price?ids=%s&vs_currencies=%s",
		base, currencies, app.config.Crypto.VsCurrency)

	req, err := http.NewRequest(http.MethodGet, url, nil)
	if err != nil {
		return nil, err
	}
	if p.APIKey != "" {
		req.Header.Set("x-cg-demo-api-key", p.APIKey)
	}
	resp, err := httpClient.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("coingecko status %d: %s", resp.StatusCode, string(body))
	}
	var data CryptoData
	if err := json.NewDecoder(resp.Body).Decode(&data); err != nil {
		return nil, err
	}
	return data, nil
}

func (app *App) fetchCryptoCoinAPI(p CryptoProvider) (CryptoData, error) {
	if p.APIKey == "" {
		return nil, fmt.Errorf("coinapi: api_key required")
	}
	base := p.BaseURL
	if base == "" {
		base = "https://rest.coinapi.io/v1/exchangerate"
	}
	out := make(CryptoData)
	for _, sym := range app.config.Crypto.Currencies {
		url := fmt.Sprintf("%s/%s/%s", base, sym, strings.ToUpper(app.config.Crypto.VsCurrency))
		req, err := http.NewRequest(http.MethodGet, url, nil)
		if err != nil {
			return nil, err
		}
		req.Header.Set("X-CoinAPI-Key", p.APIKey)
		resp, err := httpClient.Do(req)
		if err != nil {
			return nil, err
		}
		body, err := io.ReadAll(resp.Body)
		resp.Body.Close()
		if err != nil {
			return nil, err
		}
		if resp.StatusCode != http.StatusOK {
			return nil, fmt.Errorf("coinapi status %d: %s", resp.StatusCode, string(body))
		}
		var apiResp struct {
			AssetIDBase  string  `json:"asset_id_base"`
			AssetIDQuote string  `json:"asset_id_quote"`
			Rate         float64 `json:"rate"`
		}
		if err := json.Unmarshal(body, &apiResp); err != nil {
			return nil, err
		}
		if out[apiResp.AssetIDBase] == nil {
			out[apiResp.AssetIDBase] = make(map[string]float64)
		}
		out[apiResp.AssetIDBase][strings.ToLower(apiResp.AssetIDQuote)] = apiResp.Rate
	}
	return out, nil
}

func (app *App) fetchCryptoCryptoCompare(p CryptoProvider) (CryptoData, error) {
	base := p.BaseURL
	if base == "" {
		base = "https://min-api.cryptocompare.com/data/pricemulti"
	}
	fsyms := strings.Join(app.config.Crypto.Currencies, ",")
	tsyms := strings.ToUpper(app.config.Crypto.VsCurrency)
	url := fmt.Sprintf("%s?fsyms=%s&tsyms=%s", base, fsyms, tsyms)
	req, err := http.NewRequest(http.MethodGet, url, nil)
	if err != nil {
		return nil, err
	}
	if p.APIKey != "" {
		req.Header.Set("authorization", "Apikey "+p.APIKey)
	}
	resp, err := httpClient.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("cryptocompare status %d: %s", resp.StatusCode, string(body))
	}
	var raw map[string]map[string]float64
	if err := json.NewDecoder(resp.Body).Decode(&raw); err != nil {
		return nil, err
	}
	out := make(CryptoData)
	for sym, quotes := range raw {
		out[sym] = make(map[string]float64)
		for q, price := range quotes {
			out[sym][strings.ToLower(q)] = price
		}
	}
	return out, nil
}

func (app *App) fetchCryptoCustom(p CryptoProvider) (CryptoData, error) {
	if p.Custom == nil || p.Custom.URL == "" {
		return nil, fmt.Errorf("custom crypto: url required")
	}
	url := strings.NewReplacer(
		"{symbols}", strings.Join(app.config.Crypto.Currencies, ","),
		"{vs_currency}", app.config.Crypto.VsCurrency,
		"{api_key}", p.APIKey,
	).Replace(p.Custom.URL)

	req, err := http.NewRequest(http.MethodGet, url, nil)
	if err != nil {
		return nil, err
	}
	for k, v := range p.Custom.Headers {
		req.Header.Set(k, strings.ReplaceAll(v, "{api_key}", p.APIKey))
	}
	resp, err := httpClient.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("custom crypto status %d: %s", resp.StatusCode, string(body))
	}
	var root interface{}
	if err := json.NewDecoder(resp.Body).Decode(&root); err != nil {
		return nil, err
	}

	out := make(CryptoData)
	vs := strings.ToLower(app.config.Crypto.VsCurrency)
	for _, symbol := range app.config.Crypto.Currencies {
		path, ok := p.Custom.JSONPaths[symbol]
		if !ok {
			continue
		}
		if price, ok := jsonPathFloat(root, path); ok {
			if out[symbol] == nil {
				out[symbol] = make(map[string]float64)
			}
			out[symbol][vs] = price
		}
	}
	return out, nil
}

func (app *App) currencyFetcher(ctx context.Context) {
	app.logger.Printf("Currency fetcher started for %v (provider: %s, refresh: %ds)",
		app.config.Currency.Currencies, app.config.Currency.Provider.Type, app.config.Currency.RefreshRate)
	app.fetchCurrency()

	interval := time.Duration(app.config.Currency.RefreshRate) * time.Second
	if interval < minCurrencyRefresh*time.Second {
		interval = minCurrencyRefresh * time.Second
	}
	ticker := time.NewTicker(interval)
	defer ticker.Stop()

	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			app.fetchCurrency()
		}
	}
}

func (app *App) fetchCurrency() {
	provider := app.config.Currency.Provider
	data, err := app.fetchCurrencyByProvider(provider)
	if err != nil && len(provider.Fallback) > 0 {
		for _, fb := range provider.Fallback {
			alt := provider
			alt.Type = fb
			data, err = app.fetchCurrencyByProvider(alt)
			if err == nil {
				break
			}
			app.logger.Printf("Currency fallback %s failed: %v", fb, err)
		}
	}
	if err != nil {
		app.logger.Printf("Currency fetch error: %v", err)
		return
	}

	app.currencyMu.Lock()
	app.currencyData = data
	app.currencyUpdatedAt = time.Now()
	app.currencyMu.Unlock()

	app.logger.Printf("Currency updated: %d currencies", len(data.Currencies))
	app.broadcastData("currency", data)
}

func (app *App) fetchCurrencyByProvider(p CurrencyProvider) (*CurrencyData, error) {
	switch strings.ToLower(p.Type) {
	case "frankfurter":
		return app.fetchCurrencyFrankfurter(p)
	case "cbr":
		return app.fetchCurrencyCBR(p)
	case "ecb":
		return app.fetchCurrencyECB(p)
	case "exchangerate":
		return app.fetchCurrencyExchangeRate(p)
	case "openexchange":
		return app.fetchCurrencyOpenExchange(p)
	case "custom":
		return app.fetchCurrencyCustom(p)
	}
	return nil, fmt.Errorf("unknown currency provider: %s", p.Type)
}

func (app *App) fetchCurrencyFrankfurter(p CurrencyProvider) (*CurrencyData, error) {
	base := p.BaseURL
	if base == "" {
		base = "https://api.frankfurter.app"
	}
	symbols := strings.Join(app.config.Currency.Currencies, ",")
	url := fmt.Sprintf("%s/latest?base=%s&symbols=%s", base, app.config.Currency.Base, symbols)
	resp, err := httpClient.Get(url)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("frankfurter status %d: %s", resp.StatusCode, string(body))
	}
	var apiResp struct {
		Date  string             `json:"date"`
		Base  string             `json:"base"`
		Rates map[string]float64 `json:"rates"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&apiResp); err != nil {
		return nil, err
	}
	currencies := make(map[string]CurrencyInfo)
	for code, rate := range apiResp.Rates {
		currencies[code] = CurrencyInfo{
			CharCode: code,
			Name:     code,
			Nominal:  1,
			Value:    rate,
		}
	}
	return &CurrencyData{
		Date:       apiResp.Date,
		Timestamp:  time.Now().Format(time.RFC3339),
		Currencies: currencies,
	}, nil
}

func (app *App) fetchCurrencyCBR(p CurrencyProvider) (*CurrencyData, error) {
	base := p.BaseURL
	if base == "" {
		base = "https://www.cbr-xml-daily.ru/daily_json.js"
	}
	resp, err := httpClient.Get(base)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("cbr status %d: %s", resp.StatusCode, string(body))
	}
	var apiResp struct {
		Date      string `json:"Date"`
		Timestamp string `json:"Timestamp"`
		Valute    map[string]struct {
			ID       string  `json:"ID"`
			NumCode  string  `json:"NumCode"`
			CharCode string  `json:"CharCode"`
			Nominal  int     `json:"Nominal"`
			Name     string  `json:"Name"`
			Value    float64 `json:"Value"`
			Previous float64 `json:"Previous"`
		} `json:"Valute"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&apiResp); err != nil {
		return nil, err
	}
	filtered := make(map[string]CurrencyInfo)
	for _, code := range app.config.Currency.Currencies {
		if v, ok := apiResp.Valute[code]; ok {
			filtered[code] = CurrencyInfo{
				ID: v.ID, NumCode: v.NumCode, CharCode: v.CharCode,
				Nominal: v.Nominal, Name: v.Name, Value: v.Value, Previous: v.Previous,
			}
		}
	}
	return &CurrencyData{
		Date:       apiResp.Date,
		Timestamp:  apiResp.Timestamp,
		Currencies: filtered,
	}, nil
}

// fetchCurrencyECB uses the ECB daily reference rates via the frankfurter endpoint.
func (app *App) fetchCurrencyECB(p CurrencyProvider) (*CurrencyData, error) {
	base := p.BaseURL
	if base == "" {
		base = "https://api.frankfurter.app"
	}
	url := fmt.Sprintf("%s/latest?base=%s", base, app.config.Currency.Base)
	resp, err := httpClient.Get(url)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("ecb status %d: %s", resp.StatusCode, string(body))
	}
	var apiResp struct {
		Date  string             `json:"date"`
		Rates map[string]float64 `json:"rates"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&apiResp); err != nil {
		return nil, err
	}
	currencies := make(map[string]CurrencyInfo)
	for _, code := range app.config.Currency.Currencies {
		if rate, ok := apiResp.Rates[code]; ok {
			currencies[code] = CurrencyInfo{CharCode: code, Name: code, Nominal: 1, Value: rate}
		}
	}
	return &CurrencyData{
		Date:       apiResp.Date,
		Timestamp:  time.Now().Format(time.RFC3339),
		Currencies: currencies,
	}, nil
}

func (app *App) fetchCurrencyExchangeRate(p CurrencyProvider) (*CurrencyData, error) {
	if p.APIKey == "" {
		return nil, fmt.Errorf("exchangerate: api_key required")
	}
	base := p.BaseURL
	if base == "" {
		base = "https://api.exchangerate.host/latest"
	}
	symbols := strings.Join(app.config.Currency.Currencies, ",")
	url := fmt.Sprintf("%s?base=%s&symbols=%s&access_key=%s",
		base, app.config.Currency.Base, symbols, p.APIKey)
	resp, err := httpClient.Get(url)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("exchangerate status %d: %s", resp.StatusCode, string(body))
	}
	var apiResp struct {
		Date  string             `json:"date"`
		Rates map[string]float64 `json:"rates"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&apiResp); err != nil {
		return nil, err
	}
	currencies := make(map[string]CurrencyInfo)
	for code, rate := range apiResp.Rates {
		currencies[code] = CurrencyInfo{CharCode: code, Name: code, Nominal: 1, Value: rate}
	}
	return &CurrencyData{
		Date:       apiResp.Date,
		Timestamp:  time.Now().Format(time.RFC3339),
		Currencies: currencies,
	}, nil
}

func (app *App) fetchCurrencyOpenExchange(p CurrencyProvider) (*CurrencyData, error) {
	if p.APIKey == "" {
		return nil, fmt.Errorf("openexchange: api_key required")
	}
	base := p.BaseURL
	if base == "" {
		base = "https://openexchangerates.org/api/latest.json"
	}
	url := fmt.Sprintf("%s?app_id=%s&base=%s", base, p.APIKey, app.config.Currency.Base)
	resp, err := httpClient.Get(url)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("openexchange status %d: %s", resp.StatusCode, string(body))
	}
	var apiResp struct {
		Timestamp int64              `json:"timestamp"`
		Rates     map[string]float64 `json:"rates"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&apiResp); err != nil {
		return nil, err
	}
	currencies := make(map[string]CurrencyInfo)
	for _, code := range app.config.Currency.Currencies {
		if rate, ok := apiResp.Rates[code]; ok {
			currencies[code] = CurrencyInfo{CharCode: code, Name: code, Nominal: 1, Value: rate}
		}
	}
	return &CurrencyData{
		Date:       time.Unix(apiResp.Timestamp, 0).Format("2006-01-02"),
		Timestamp:  time.Unix(apiResp.Timestamp, 0).Format(time.RFC3339),
		Currencies: currencies,
	}, nil
}

func (app *App) fetchCurrencyCustom(p CurrencyProvider) (*CurrencyData, error) {
	if p.Custom == nil || p.Custom.URL == "" {
		return nil, fmt.Errorf("custom currency: url required")
	}
	url := strings.NewReplacer(
		"{base}", app.config.Currency.Base,
		"{symbols}", strings.Join(app.config.Currency.Currencies, ","),
		"{api_key}", p.APIKey,
	).Replace(p.Custom.URL)

	req, err := http.NewRequest(http.MethodGet, url, nil)
	if err != nil {
		return nil, err
	}
	for k, v := range p.Custom.Headers {
		req.Header.Set(k, strings.ReplaceAll(v, "{api_key}", p.APIKey))
	}
	resp, err := httpClient.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("custom currency status %d: %s", resp.StatusCode, string(body))
	}
	var root interface{}
	if err := json.NewDecoder(resp.Body).Decode(&root); err != nil {
		return nil, err
	}

	currencies := make(map[string]CurrencyInfo)
	for _, code := range app.config.Currency.Currencies {
		path, ok := p.Custom.JSONPaths[code]
		if !ok {
			continue
		}
		if rate, ok := jsonPathFloat(root, path); ok {
			currencies[code] = CurrencyInfo{CharCode: code, Name: code, Nominal: 1, Value: rate}
		}
	}
	return &CurrencyData{
		Date:       time.Now().Format("2006-01-02"),
		Timestamp:  time.Now().Format(time.RFC3339),
		Currencies: currencies,
	}, nil
}

// startThemeChecker starts (or restarts) the theme auto-checker goroutine.
func (app *App) startThemeChecker(ctx context.Context) {
	app.themeMuCtx.Lock()
	defer app.themeMuCtx.Unlock()

	if app.themeCancel != nil {
		app.themeCancel()
		app.themeCancel = nil
	}

	if app.config.Theme.Mode != "auto" {
		return
	}

	childCtx, cancel := context.WithCancel(ctx)
	app.themeCancel = cancel
	go app.themeAutoChecker(childCtx)
}

func (app *App) themeAutoChecker(ctx context.Context) {
	app.logger.Printf("Theme auto checker started, interval: %ds", app.config.Theme.CheckInterval)
	app.checkTheme()

	interval := time.Duration(app.config.Theme.CheckInterval) * time.Second
	if interval < minThemeCheck*time.Second {
		interval = minThemeCheck * time.Second
	}
	ticker := time.NewTicker(interval)
	defer ticker.Stop()

	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			app.checkTheme()
		}
	}
}

// checkTheme probes all devices in parallel and picks the first reachable device's theme.
func (app *App) checkTheme() {
	devices := app.config.Theme.Devices
	if len(devices) == 0 {
		app.setTheme(app.config.Theme.DefaultTheme)
		return
	}

	type result struct {
		theme string
		ok    bool
	}
	ch := make(chan result, len(devices))

	for _, d := range devices {
		go func(d Device) {
			timeout := d.CheckTimeout
			if timeout <= 0 {
				timeout = 5
			}
			ch <- result{theme: d.Theme, ok: app.isDeviceReachable(d.IP, timeout)}
		}(d)
	}

	newTheme := app.config.Theme.DefaultTheme
	for i := 0; i < len(devices); i++ {
		r := <-ch
		if r.ok {
			newTheme = r.theme
			break
		}
	}

	app.setTheme(newTheme)
}

func (app *App) setTheme(theme string) {
	app.themeMu.Lock()
	changed := app.currentTheme != theme
	if changed {
		app.logger.Printf("Theme changed from %s to %s", app.currentTheme, theme)
		app.currentTheme = theme
	}
	app.themeMu.Unlock()

	if changed {
		app.broadcastTheme(theme)
	}
}

// isDeviceReachable uses ICMP echo. Requires CAP_NET_RAW on Linux.
func (app *App) isDeviceReachable(ip string, timeout int) bool {
	ipAddr := net.ParseIP(ip)
	if ipAddr == nil || ipAddr.To4() == nil {
		return false
	}

	conn, err := icmp.ListenPacket("ip4:icmp", "0.0.0.0")
	if err != nil {
		return false
	}
	defer conn.Close()

	msg := icmp.Message{
		Type: ipv4.ICMPTypeEcho,
		Code: 0,
		Body: &icmp.Echo{
			ID:   os.Getpid() & 0xffff,
			Seq:  1,
			Data: []byte("PING"),
		},
	}
	msgBytes, err := msg.Marshal(nil)
	if err != nil {
		return false
	}

	dst := &net.IPAddr{IP: ipAddr}
	conn.SetDeadline(time.Now().Add(time.Duration(timeout) * time.Second))

	if _, err := conn.WriteTo(msgBytes, dst); err != nil {
		return false
	}

	reply := make([]byte, 1500)
	n, _, err := conn.ReadFrom(reply)
	if err != nil {
		return false
	}

	replyMsg, err := icmp.ParseMessage(1, reply[:n])
	if err != nil {
		return false
	}

	return replyMsg.Type == ipv4.ICMPTypeEchoReply
}

func (app *App) broadcastTheme(theme string) {
	app.broadcastMessage(WSMessage{
		Type:      "theme",
		Data:      mustMarshal(map[string]string{"theme": theme}),
		Timestamp: time.Now().Unix(),
	})
}

func (app *App) broadcastRemotePreset() {
	preset := app.snapshotRemotePreset()
	app.broadcastMessage(WSMessage{
		Type: "remote_preset",
		Data: mustMarshal(map[string]interface{}{"preset": preset}),
	})
}

func (app *App) broadcastMessage(msg WSMessage) {
	data, err := json.Marshal(msg)
	if err != nil {
		app.logger.Printf("Failed to marshal WS message: %v", err)
		return
	}

	app.wsMu.RLock()
	clients := make([]*WSClient, 0, len(app.wsClients))
	for c := range app.wsClients {
		clients = append(clients, c)
	}
	app.wsMu.RUnlock()

	for _, c := range clients {
		if !c.trySend(data) {
			app.logger.Printf("Client buffer full, dropping %s", msg.Type)
		}
	}
}

func (app *App) broadcastData(dataType string, data interface{}) {
	app.broadcastMessage(WSMessage{
		Type:      dataType,
		Data:      mustMarshal(data),
		Timestamp: time.Now().Unix(),
	})
}

func (app *App) handleStatic(w http.ResponseWriter, r *http.Request) {
	staticDir := app.config.Server.StaticDir

	cleanPath := path.Clean("/" + r.URL.Path)
	if cleanPath == "/" {
		cleanPath = "/index.html"
	}

	filePath := filepath.Join(staticDir, cleanPath)

	// Prevent path traversal.
	absStatic, err := filepath.Abs(staticDir)
	if err != nil {
		http.Error(w, "Internal server error", http.StatusInternalServerError)
		return
	}
	absFile, err := filepath.Abs(filePath)
	if err != nil {
		http.Error(w, "Internal server error", http.StatusInternalServerError)
		return
	}
	if absFile != absStatic && !strings.HasPrefix(absFile, absStatic+string(os.PathSeparator)) {
		http.Error(w, "Forbidden", http.StatusForbidden)
		return
	}

	if _, err := os.Stat(filePath); os.IsNotExist(err) {
		filePath = filepath.Join(staticDir, "index.html")
		if _, err := os.Stat(filePath); os.IsNotExist(err) {
			http.Error(w, "File not found", http.StatusNotFound)
			return
		}
	}

	data, err := os.ReadFile(filePath)
	if err != nil {
		http.Error(w, "Internal server error", http.StatusInternalServerError)
		return
	}

	ext := filepath.Ext(filePath)
	contentType := "application/octet-stream"
	switch ext {
	case ".html":
		contentType = "text/html; charset=utf-8"
	case ".js":
		contentType = "application/javascript; charset=utf-8"
	case ".css":
		contentType = "text/css; charset=utf-8"
	case ".png":
		contentType = "image/png"
	case ".jpg", ".jpeg":
		contentType = "image/jpeg"
	case ".svg":
		contentType = "image/svg+xml"
	case ".ico":
		contentType = "image/x-icon"
	case ".json":
		contentType = "application/json; charset=utf-8"
	}

	switch ext {
	case ".html", ".json":
		w.Header().Set("Cache-Control", "no-cache")
	default:
		w.Header().Set("Cache-Control", "public, max-age=3600")
	}
	w.Header().Set("Content-Type", contentType)
	w.Write(data)
}

func (app *App) handleHealth(w http.ResponseWriter, r *http.Request) {
	app.shutdownMu.RLock()
	shutdown := app.shutdown
	app.shutdownMu.RUnlock()

	if shutdown {
		http.Error(w, "Server is shutting down", http.StatusServiceUnavailable)
		return
	}

	app.weatherMu.RLock()
	weatherAt := app.weatherUpdatedAt
	app.weatherMu.RUnlock()

	app.cryptoMu.RLock()
	cryptoAt := app.cryptoUpdatedAt
	app.cryptoMu.RUnlock()

	app.currencyMu.RLock()
	currencyAt := app.currencyUpdatedAt
	app.currencyMu.RUnlock()

	writeJSON(w, http.StatusOK, map[string]interface{}{
		"status":  "ok",
		"version": AppVersion,
		"uptime":  time.Since(app.startTime).String(),
		"providers": map[string]string{
			"weather":  app.config.Weather.Provider.Type,
			"crypto":   app.config.Crypto.Provider.Type,
			"currency": app.config.Currency.Provider.Type,
		},
		"updated_at": map[string]string{
			"weather":  weatherAt.Format(time.RFC3339),
			"crypto":   cryptoAt.Format(time.RFC3339),
			"currency": currencyAt.Format(time.RFC3339),
		},
	})
}

func (app *App) handleWeatherAPI(w http.ResponseWriter, r *http.Request) {
	if !app.config.Weather.Enabled {
		writeJSONError(w, "Weather disabled", http.StatusServiceUnavailable)
		return
	}
	writeJSON(w, http.StatusOK, app.snapshotWeather())
}

func (app *App) handleCryptoAPI(w http.ResponseWriter, r *http.Request) {
	if !app.config.Crypto.Enabled {
		writeJSONError(w, "Crypto disabled", http.StatusServiceUnavailable)
		return
	}
	app.cryptoMu.RLock()
	defer app.cryptoMu.RUnlock()
	if app.cryptoData == nil {
		writeJSONError(w, "Crypto data not available", http.StatusNotFound)
		return
	}
	writeJSON(w, http.StatusOK, app.cryptoData)
}

func (app *App) handleCurrencyAPI(w http.ResponseWriter, r *http.Request) {
	if !app.config.Currency.Enabled {
		writeJSONError(w, "Currency disabled", http.StatusServiceUnavailable)
		return
	}
	app.currencyMu.RLock()
	defer app.currencyMu.RUnlock()
	if app.currencyData == nil {
		writeJSONError(w, "Currency data not available", http.StatusNotFound)
		return
	}
	writeJSON(w, http.StatusOK, app.currencyData)
}

// handleConfigAPI exposes non-sensitive runtime config only.
func (app *App) handleConfigAPI(w http.ResponseWriter, r *http.Request) {
	app.themeMu.RLock()
	themeMode := app.config.Theme.Mode
	currentTheme := app.currentTheme
	app.themeMu.RUnlock()

	writeJSON(w, http.StatusOK, map[string]interface{}{
		"weather": map[string]interface{}{
			"enabled":   app.config.Weather.Enabled,
			"provider":  app.config.Weather.Provider.Type,
			"locations": app.getLocations(),
		},
		"crypto": map[string]interface{}{
			"provider":     app.config.Crypto.Provider.Type,
			"currencies":   app.config.Crypto.Currencies,
			"vs_currency":  app.config.Crypto.VsCurrency,
			"refresh_rate": app.config.Crypto.RefreshRate,
			"enabled":      app.config.Crypto.Enabled,
			"updated_at":   app.cryptoUpdatedAt.Format(time.RFC3339),
		},
		"currency": map[string]interface{}{
			"provider":     app.config.Currency.Provider.Type,
			"base":         app.config.Currency.Base,
			"currencies":   app.config.Currency.Currencies,
			"refresh_rate": app.config.Currency.RefreshRate,
			"enabled":      app.config.Currency.Enabled,
			"updated_at":   app.currencyUpdatedAt.Format(time.RFC3339),
		},
		"theme": map[string]interface{}{
			"mode":           themeMode,
			"current":        currentTheme,
			"default_theme":  app.config.Theme.DefaultTheme,
			"check_interval": app.config.Theme.CheckInterval,
		},
		"remote": map[string]interface{}{
			"enabled":             app.config.Remote.Enabled,
			"force_hide_settings": app.config.Remote.ForceHideSettings,
			"force_theme":         app.config.Remote.ForceTheme,
		},
		"version": AppVersion,
	})
}

func (app *App) handleThemeAPI(w http.ResponseWriter, r *http.Request) {
	app.themeMu.RLock()
	currentTheme := app.currentTheme
	app.themeMu.RUnlock()

	writeJSON(w, http.StatusOK, map[string]interface{}{
		"theme": currentTheme,
		"mode":  app.config.Theme.Mode,
	})
}

func (app *App) handleLocationsAPI(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		writeJSONError(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}
	writeJSON(w, http.StatusOK, map[string]interface{}{"locations": app.getLocations()})
}

func (app *App) handleRemotePreset(w http.ResponseWriter, r *http.Request) {
	if !app.config.Remote.Enabled {
		writeJSONError(w, "Remote disabled", http.StatusServiceUnavailable)
		return
	}

	switch r.Method {
	case http.MethodGet:
		app.remoteMu.RLock()
		preset := app.remotePreset
		app.remoteMu.RUnlock()
		writeJSON(w, http.StatusOK, preset)

	case http.MethodPost:
		var p RemotePreset
		if err := json.NewDecoder(r.Body).Decode(&p); err != nil {
			writeJSONError(w, "Invalid preset", http.StatusBadRequest)
			return
		}
		path := filepath.Join(app.configDir, app.config.Remote.PresetFile)
		data, err := json.MarshalIndent(&p, "", "  ")
		if err != nil {
			writeJSONError(w, "Marshal failed", http.StatusInternalServerError)
			return
		}
		if err := os.WriteFile(path, data, 0644); err != nil {
			writeJSONError(w, "Write failed", http.StatusInternalServerError)
			return
		}
		app.remoteMu.Lock()
		app.remotePreset = &p
		app.remoteMu.Unlock()
		app.broadcastRemotePreset()
		writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})

	case http.MethodDelete:
		path := filepath.Join(app.configDir, app.config.Remote.PresetFile)
		if err := os.Remove(path); err != nil && !os.IsNotExist(err) {
			writeJSONError(w, "Delete failed", http.StatusInternalServerError)
			return
		}
		app.remoteMu.Lock()
		app.remotePreset = nil
		app.remoteMu.Unlock()
		app.broadcastRemotePreset()
		writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})

	default:
		writeJSONError(w, "Method not allowed", http.StatusMethodNotAllowed)
	}
}

func (app *App) handleWebSocket(w http.ResponseWriter, r *http.Request) {
	app.shutdownMu.RLock()
	shutdown := app.shutdown
	app.shutdownMu.RUnlock()
	if shutdown {
		http.Error(w, "Server is shutting down", http.StatusServiceUnavailable)
		return
	}

	conn, err := app.upgrader.Upgrade(w, r, nil)
	if err != nil {
		app.logger.Printf("WebSocket upgrade failed: %v", err)
		return
	}

	client := &WSClient{
		Conn:     conn,
		Send:     make(chan []byte, app.config.WebSocket.SendBufferSize),
		done:     make(chan struct{}),
		lastPing: time.Now(),
	}

	app.wsMu.Lock()
	app.wsClients[client] = true
	app.wsMu.Unlock()

	app.logger.Printf("WebSocket connected: %s", conn.RemoteAddr())

	app.sendInitialData(client)

	go app.writePump(client)
	go app.readPump(client)
}

func (app *App) sendInitialData(client *WSClient) {
	type themePayload struct {
		Theme string `json:"theme"`
		Mode  string `json:"mode"`
	}
	type remotePayload struct {
		Enabled           bool          `json:"enabled"`
		ForceHideSettings bool          `json:"force_hide_settings"`
		ForceTheme        bool          `json:"force_theme"`
		Preset            *RemotePreset `json:"preset,omitempty"`
	}

	initialData := struct {
		Weathers   map[string]WeatherData `json:"weathers,omitempty"`
		Crypto     CryptoData             `json:"crypto,omitempty"`
		Currency   *CurrencyData          `json:"currency,omitempty"`
		Connection struct {
			Status  string `json:"status"`
			Version string `json:"version"`
		} `json:"connection"`
		Theme  themePayload  `json:"theme"`
		Remote remotePayload `json:"remote"`
	}{}

	if app.config.Weather.Enabled {
		ws := app.snapshotWeather()
		if len(ws) > 0 {
			initialData.Weathers = ws
		}
	}

	if app.config.Crypto.Enabled {
		app.cryptoMu.RLock()
		initialData.Crypto = app.cryptoData
		app.cryptoMu.RUnlock()
	}

	if app.config.Currency.Enabled {
		app.currencyMu.RLock()
		initialData.Currency = app.currencyData
		app.currencyMu.RUnlock()
	}

	initialData.Connection.Status = "connected"
	initialData.Connection.Version = AppVersion

	app.themeMu.RLock()
	initialData.Theme.Theme = app.currentTheme
	app.themeMu.RUnlock()
	initialData.Theme.Mode = app.config.Theme.Mode

	initialData.Remote.Enabled = app.config.Remote.Enabled
	initialData.Remote.ForceHideSettings = app.config.Remote.ForceHideSettings
	initialData.Remote.ForceTheme = app.config.Remote.ForceTheme
	initialData.Remote.Preset = app.snapshotRemotePreset()

	data, err := json.Marshal(WSMessage{
		Type:      "initial_data",
		Data:      mustMarshal(initialData),
		Timestamp: time.Now().Unix(),
	})
	if err != nil {
		app.logger.Printf("Initial data marshal error: %v", err)
		return
	}

	if !client.trySend(data) {
		app.logger.Printf("Failed to enqueue initial data, buffer full")
	}
}

func (app *App) readPump(client *WSClient) {
	defer app.disconnectClient(client)

	client.Conn.SetReadDeadline(time.Now().Add(time.Duration(app.config.WebSocket.PongWait) * time.Second))
	client.Conn.SetReadLimit(int64(app.config.WebSocket.MaxMessageSize))

	client.Conn.SetPongHandler(func(string) error {
		client.mu.Lock()
		client.lastPing = time.Now()
		client.mu.Unlock()
		return client.Conn.SetReadDeadline(time.Now().Add(time.Duration(app.config.WebSocket.PongWait) * time.Second))
	})

	for {
		app.shutdownMu.RLock()
		shutdown := app.shutdown
		app.shutdownMu.RUnlock()
		if shutdown || client.isClosed() {
			return
		}

		_, message, err := client.Conn.ReadMessage()
		if err != nil {
			if websocket.IsUnexpectedCloseError(err,
				websocket.CloseGoingAway,
				websocket.CloseNormalClosure,
				websocket.CloseNoStatusReceived,
			) {
				app.logger.Printf("WebSocket read error: %v", err)
			}
			return
		}

		var msg WSMessage
		if err := json.Unmarshal(message, &msg); err != nil {
			continue
		}

		switch msg.Type {
		case "ping":
			app.sendToClient(client, WSMessage{Type: "pong", Timestamp: time.Now().Unix()})

		default:
			app.logger.Printf("Unknown message type: %s", msg.Type)
		}
	}
}

func (app *App) writePump(client *WSClient) {
	ticker := time.NewTicker(time.Duration(app.config.WebSocket.PingInterval) * time.Second)
	defer func() {
		ticker.Stop()
		client.safeClose()
		client.Conn.Close()
	}()

	for {
		select {
		case <-client.done:
			return

		case message, ok := <-client.Send:
			if !ok {
				client.Conn.WriteControl(
					websocket.CloseMessage,
					websocket.FormatCloseMessage(websocket.CloseGoingAway, ""),
					time.Now().Add(time.Second),
				)
				return
			}
			client.Conn.SetWriteDeadline(time.Now().Add(time.Duration(app.config.WebSocket.WriteWait) * time.Second))
			if err := client.Conn.WriteMessage(websocket.TextMessage, message); err != nil {
				return
			}

		case <-ticker.C:
			client.Conn.SetWriteDeadline(time.Now().Add(time.Duration(app.config.WebSocket.WriteWait) * time.Second))
			if err := client.Conn.WriteMessage(websocket.PingMessage, nil); err != nil {
				return
			}
		}
	}
}

func (app *App) disconnectClient(client *WSClient) {
	app.wsMu.Lock()
	if _, ok := app.wsClients[client]; !ok {
		app.wsMu.Unlock()
		return
	}
	delete(app.wsClients, client)
	app.wsMu.Unlock()

	client.safeClose()
	app.logger.Printf("WebSocket disconnected: %s", client.Conn.RemoteAddr())
}

func (app *App) sendToClient(client *WSClient, msg WSMessage) {
	if msg.Timestamp == 0 {
		msg.Timestamp = time.Now().Unix()
	}
	data, err := json.Marshal(msg)
	if err != nil {
		app.logger.Printf("Marshal error: %v", err)
		return
	}
	if !client.trySend(data) {
		app.logger.Printf("Send buffer full, dropping message")
	}
}

func (app *App) closeAllWebSockets() {
	app.wsMu.Lock()
	clients := make([]*WSClient, 0, len(app.wsClients))
	for c := range app.wsClients {
		clients = append(clients, c)
	}
	app.wsMu.Unlock()

	for _, c := range clients {
		c.safeClose()
		c.Conn.WriteControl(
			websocket.CloseMessage,
			websocket.FormatCloseMessage(websocket.CloseGoingAway, "Server shutting down"),
			time.Now().Add(time.Second),
		)
		c.Conn.Close()
	}
}

func (app *App) loggingMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		app.shutdownMu.RLock()
		shutdown := app.shutdown
		app.shutdownMu.RUnlock()
		if shutdown {
			http.Error(w, "Server is shutting down", http.StatusServiceUnavailable)
			return
		}

		start := time.Now()
		rw := &responseWriter{ResponseWriter: w, statusCode: http.StatusOK}
		next.ServeHTTP(rw, r)
		duration := time.Since(start)

		if r.URL.Path != "/ws" && r.URL.Path != "/health" {
			app.logger.Printf("HTTP %s %s %d %v", r.Method, r.URL.Path, rw.statusCode, duration)
		}
	})
}

type responseWriter struct {
	http.ResponseWriter
	statusCode int
}

func (rw *responseWriter) WriteHeader(code int) {
	rw.statusCode = code
	rw.ResponseWriter.WriteHeader(code)
}

func (rw *responseWriter) Hijack() (net.Conn, *bufio.ReadWriter, error) {
	if hj, ok := rw.ResponseWriter.(http.Hijacker); ok {
		return hj.Hijack()
	}
	return nil, nil, fmt.Errorf("http.Hijacker not supported")
}

func (rw *responseWriter) Flush() {
	if f, ok := rw.ResponseWriter.(http.Flusher); ok {
		f.Flush()
	}
}

func mustMarshal(v interface{}) json.RawMessage {
	data, err := json.Marshal(v)
	if err != nil {
		log.Printf("mustMarshal error: %v", err)
		return json.RawMessage("null")
	}
	return data
}

func writeJSON(w http.ResponseWriter, status int, v interface{}) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	if err := json.NewEncoder(w).Encode(v); err != nil {
		log.Printf("writeJSON encode error: %v", err)
	}
}

func writeJSONError(w http.ResponseWriter, msg string, status int) {
	writeJSON(w, status, map[string]string{"error": msg})
}
