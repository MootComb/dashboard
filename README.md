# Dashboard

A customizable, self-hosted dashboard for displaying clock, weather, cryptocurrency rates, currency exchange rates, quotes, and custom widgets.

## Features

- **Widgets** — clock, calendar, weather, quote, crypto, currency, custom JS, iframe site, connection status, custom key/value.
- **Drag & drop editing** — move, resize, clone, delete widgets directly in the browser.
- **Multi-select** — Shift+click or drag a selection box to select multiple widgets, move or delete them together.
- **Undo / redo** — Ctrl+Z / Ctrl+Y (or Ctrl+Shift+Z) in edit mode.
- **Alignment guides** — smart snapping while dragging.
- **Layout presets** — center, left, right, corners.
- **HTML templates** — full control over widget markup via the built-in raw editor with `$placeholder` variables.
- **Themes** — light / dark, static / scheduled / server-driven.
- **Backgrounds** — theme gradient, uploaded image, random gradient.
- **Security** — optional PIN/password lock.
- **Remote control** — listen to a server via WebSocket for live weather, crypto, currency, theme, and layout presets.

## Quick start

```bash
docker compose build
docker compose up -d
```

## Backend

The frontend can connect to a WebSocket server at `/ws` to receive live data.

Expected message format (JSON):

```json
{
  "type": "initial_data",
  "data": {
    "weathers": { "home": { "temperature": 22, "description": "clear sky", "city": "New York", "units": "metric" } },
    "crypto":   { "bitcoin": { "usd": 65000 }, "ethereum": { "usd": 3200 } },
    "currency": { "currencies": { "USD": { "value": 92.5, "nominal": 1 }, "EUR": { "value": 99.1, "nominal": 1 } } },
    "theme":    "dark",
  }
}
```

Supported message types: `initial_data`, `weathers`, `crypto`, `currency`, `connection`, `theme`, `locations`, `remote_preset`, `pong`.

The frontend also sends `ping` message.

## Configuration

All user settings are stored in `localStorage`:

| Key | Description |
|-----|-------------|
| `theme` | `light` / `dark` |
| `themeMode` | `static` / `schedule` / `server` |
| `lightThemeStart`, `lightThemeEnd` | Schedule window (HH:MM) |
| `bgMode` | `theme` / `image` |
| `bgImage` | Current background (URL or CSS gradient) |
| `customImages` | Saved backgrounds (JSON) |
| `widgetData` | Per-widget position, styles, and content (JSON) |
| `language` | Interface language |
| `pinCode` | Hashed PIN (SHA-256) |
| `hideButtons` | Hide control buttons |
| `remoteControlEnabled` | Listen to WebSocket server |
| `multiSelectEnabled` | Multi-select mode |
| `snapEnabled` | Alignment snapping |
| `animationSpeed` | UI animation multiplier |
| `disableSystemContextMenu` | Disable native context menu |

Settings can be exported and imported as JSON via **Settings**.

## Default settings

If `localStorage` is empty, the app tries to load `settings.json` relative to the page. You can provide default layout, widgets, and preferences there. See `app/assets/settings.json` for an example.

## Keyboard shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+Z` / `Cmd+Z` | Undo |
| `Ctrl+Y` / `Ctrl+Shift+Z` | Redo |
| `Shift+Click` | Add / remove widget from selection |
| `Delete` / `Backspace` | Delete selected widgets |
| `Esc` | Clear selection / close modals |
| `Arrow keys` | Move selected widgets (Shift for 10px step) |

## License

See [LICENSE](LICENSE).
