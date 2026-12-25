// translations
const translations = {
    ru: {
        multiSelectTitle: 'Множественное выделение',
        multiSelectText: 'Включить выделение:',
        multiSelectHint: 'Shift+клик или рамка мышью',
        rawEditCancel: 'Отмена',
        rawEditApply: 'Применить',
        resetBg: 'Прозрачный фон',
        resetBgHint: 'Убрать фон виджета — будет как у всего дашборда',
        settingsTitle: 'Настройки',
        languageTitle: 'Язык / Language',
        themeTitle: 'Тема',
        themeBtnText: 'Переключить тему',
        themeModeTitle: 'Режим темы',
        themeModeStatic: 'Статическая',
        themeModeSchedule: 'По расписанию',
        themeModeServer: 'Серверная',
        lightThemeTimeLabel: 'Светлая тема с:',
        toLabel: 'до',
        bgModeTitle: 'Режим фона',
        bgModeTheme: 'Тема',
        bgModeImage: 'Изображение',
        securityTitle: 'Безопасность',
        setPinBtnText: 'Установить PIN/пароль',
        hideButtonsText: 'Скрыть кнопки управления',
        remoteControlTitle: 'Управление с сервера',
        remoteControlText: 'Слушать сервер (тема, скрытие настроек, пресеты)',
        contextMenuTitle: 'Контекстное меню',
        contextMenuText: 'Отключить системное контекстное меню браузера',
        animationsTitle: 'Анимации',
        multiplierText: 'Множитель:',
        animationHint: '0 = без анимаций, 1 = стандарт',
        alignmentTitle: 'Выравнивание',
        enableSnapText: 'Включить выравнивание:',
        presetsTitle: 'Пресеты расположения',
        presetCenter: 'В центре',
        presetLeft: 'Слева',
        presetRight: 'Справа',
        presetCorners: 'По углам',
        uploadImageTitle: 'Загрузить своё изображение',
        dropZoneText: 'Перетащите изображение сюда или кликните',
        randomImageTitle: 'Случайный градиент',
        randomImageText: 'Случайный градиент',
        staticPhotosTitle: 'Статичные фоны',
        removeBgText: 'Убрать фон',
        dataTitle: 'Данные',
        exportText: 'Экспорт настроек',
        importText: 'Импорт настроек',
        resetText: 'Сбросить всё',
        addWidgetTitle: 'Добавить виджет',
        editQuoteTitle: 'Изменить цитату',
        customCodeTitle: 'Кастомный JS код',
        setPinTitle: 'Установить PIN/пароль',
        enterPasswordTitle: 'Введите пароль',
        enterUrlTitle: 'Введите URL сайта',
        setSizeTitle: 'Изменить размер',
        customValueTitle: 'Добавить кастомное значение',
        customKeyPlaceholder: 'Ключ (например: Температура)',
        customValuePlaceholder: 'Значение (например: 25°C)',
        multiSelectCount: 'Выбрано: ',
        clearSelection: 'Снять выделение',
        defaultKey: 'Ключ',
        defaultValue: 'Значение',
        defaultConnectionStatus: 'Отключено',
        noSavedBackgrounds: 'Нет сохранённых фонов',
        initLocalStorageEmpty: '[init] localStorage пуст, загружаю settings.json...',
        initSettingsApplied: '[init] Настройки из settings.json успешно применены',
        initSettingsFailed: '[init] Не удалось загрузить settings.json:',
        cancel: 'Отмена',
        save: 'Сохранить',
        unlock: 'Разблокировать',
        themeMode: 'Тема',
        imageMode: 'Изображение',
        resetPosition: 'Сбросить позицию',
        resetStyles: 'Сбросить стили',
        toggleFormat: '12/24 формат',
        changeDateFormat: 'Формат даты',
        toggleUnits: 'Единицы измерения',
        editQuote: 'Изменить цитату',
        editCode: 'Изменить код',
        editUrl: 'Изменить URL',
        changeSize: 'Изменить размер',
        editCustomValue: 'Изменить значение',
        font: 'Шрифт',
        size: 'Размер',
        weight: 'Жирность',
        styles: 'Стили',
        colors: 'Цвет (светлая/тёмная)',
        bgColor: 'Фон',
        clone: 'Клонировать',
        delete: 'Удалить',
        customQuote: 'Ваша цитата',
        weatherError: 'Не удалось получить погоду',
        timezoneForWidget: 'Часовой пояс виджета',
        timezoneHint: 'Введите смещение (например: +5 или -3)',
        connected: 'Подключено',
        disconnected: 'Отключено',
        noData: 'Нет данных',
        currency: 'Курсы валют',
        locationsTitle: 'Локации погоды',
        addLocation: 'Добавить локацию',
        locationName: 'Название',
        locationCity: 'Город',
        locationLat: 'Широта',
        locationLon: 'Долгота',
        locationUnits: 'Единицы',
        locationRefresh: 'Обновление (сек)',
        makeActive: 'Выбрать',
        active: 'Активная',
        noLocations: 'Нет добавленных локаций',
        weatherLocation: 'Локация',
        weatherShow: 'Показывать',
        weatherShowCity: 'Город',
        weatherShowDescription: 'Описание',
        weatherShowTemperature: 'Температуру',
        weatherShowFeelsLike: 'Ощущается как',
        weatherShowHumidity: 'Влажность',
        weatherShowPressure: 'Давление',
        weatherShowWind: 'Ветер',
        weatherShowIcon: 'Иконку',
        weatherTranslate: 'Перевод',
        weatherTranslateDescription: 'Переводить описание',
        weatherTranslateCity: 'Переводить город',
        weatherFormat: 'Формат отображения',
        weatherFormatCompact: 'Компактный',
        weatherFormatFull: 'Полный',
        weatherFormatDetailed: 'Детальный',
        weatherFeelsLike: 'ощущается как',
        weatherHumidity: 'влажность',
        weatherPressure: 'давление',
        weatherWind: 'ветер',
        weatherWindMetric: 'м/с',
        weatherWindImperial: 'mph',
        weatherHpa: 'гПа',
        rawEditTitle: 'Raw редактирование',
        rawEditHint: 'Редактирование данных виджета: JSON или HTML шаблон.',
        rawEditInvalidJson: 'Некорректный JSON',
        rawEditApplied: 'Виджет обновлён',
        rawModeJson: 'JSON',
        rawModeHtml: 'HTML',
        alertTitle: 'Внимание',
        alertOk: 'ОК',
        alertCancel: 'Отмена',
        confirmReset: 'Все настройки будут сброшены. Продолжить?',
        resetTitle: 'Сброс',
        fillAllFields: 'Заполните все поля правильно',
        pinSet: 'Пароль установлен',
        wrongPassword: 'Неверный пароль',
        fileTooLarge: 'Файл слишком большой (макс 5 МБ)',
        imageSaveFailed: 'Не удалось сохранить изображение (лимит localStorage)',
        importError: 'Ошибка импорта',
        deleteLocationConfirm: 'Удалить локацию',
        currencyPerNominal: 'за',
        widgetNames: {
            clock: 'Часы',
            calendar: 'Календарь',
            weather: 'Погода',
            quote: 'Цитата',
            crypto: 'Криптовалюта',
            customCode: 'Кастомный JS',
            iframeSite: 'Сайт (iframe)',
            connectionStatus: 'Статус подключения',
            customValue: 'Кастомное значение'
        }
    },
    en: {
        multiSelectTitle: 'Multi-select',
        multiSelectText: 'Enable selection:',
        multiSelectHint: 'Shift+click or drag a box',
        rawEditCancel: 'Cancel',
        rawEditApply: 'Apply',
        resetBg: 'Transparent background',
        resetBgHint: 'Remove widget background — same as dashboard',
        currency: 'Currency rates',
        settingsTitle: 'Settings',
        languageTitle: 'Language / Язык',
        themeTitle: 'Theme',
        themeBtnText: 'Toggle theme',
        themeModeTitle: 'Theme mode',
        themeModeStatic: 'Static',
        themeModeSchedule: 'Schedule',
        themeModeServer: 'Server',
        lightThemeTimeLabel: 'Light theme from:',
        toLabel: 'to',
        bgModeTitle: 'Background mode',
        bgModeTheme: 'Theme',
        bgModeImage: 'Image',
        securityTitle: 'Security',
        setPinBtnText: 'Set PIN/password',
        hideButtonsText: 'Hide control buttons',
        remoteControlTitle: 'Remote control',
        remoteControlText: 'Listen to server (theme, hide settings, presets)',
        contextMenuTitle: 'Context menu',
        contextMenuText: 'Disable browser system context menu',
        animationsTitle: 'Animations',
        multiplierText: 'Multiplier:',
        animationHint: '0 = no animations, 1 = standard',
        alignmentTitle: 'Alignment',
        enableSnapText: 'Enable alignment:',
        presetsTitle: 'Layout presets',
        presetCenter: 'Center',
        presetLeft: 'Left',
        presetRight: 'Right',
        presetCorners: 'Corners',
        uploadImageTitle: 'Upload your image',
        dropZoneText: 'Drag image here or click',
        randomImageTitle: 'Random gradient',
        randomImageText: 'Random gradient',
        staticPhotosTitle: 'Static backgrounds',
        removeBgText: 'Remove background',
        dataTitle: 'Data',
        exportText: 'Export settings',
        importText: 'Import settings',
        resetText: 'Reset all',
        addWidgetTitle: 'Add widget',
        editQuoteTitle: 'Edit quote',
        customCodeTitle: 'Custom JS code',
        setPinTitle: 'Set PIN/password',
        enterPasswordTitle: 'Enter password',
        enterUrlTitle: 'Enter URL',
        setSizeTitle: 'Change size',
        customValueTitle: 'Add custom value',
        customKeyPlaceholder: 'Key (e.g., Temperature)',
        customValuePlaceholder: 'Value (e.g., 25°C)',
        multiSelectCount: 'Selected: ',
        clearSelection: 'Clear selection',
        defaultKey: 'Key',
        defaultValue: 'Value',
        defaultConnectionStatus: 'Disconnected',
        noSavedBackgrounds: 'No saved backgrounds',
        initLocalStorageEmpty: '[init] localStorage is empty, loading settings.json...',
        initSettingsApplied: '[init] Settings from settings.json applied successfully',
        initSettingsFailed: '[init] Failed to load settings.json:',
        cancel: 'Cancel',
        save: 'Save',
        unlock: 'Unlock',
        themeMode: 'Theme',
        imageMode: 'Image',
        resetPosition: 'Reset position',
        resetStyles: 'Reset styles',
        toggleFormat: '12/24 format',
        changeDateFormat: 'Date format',
        toggleUnits: 'Units',
        editQuote: 'Edit quote',
        editCode: 'Edit code',
        editUrl: 'Edit URL',
        changeSize: 'Change size',
        editCustomValue: 'Edit value',
        font: 'Font',
        size: 'Size',
        weight: 'Weight',
        styles: 'Styles',
        colors: 'Color (light/dark)',
        bgColor: 'Background',
        clone: 'Clone',
        delete: 'Delete',
        customQuote: 'Your quote',
        weatherError: 'Failed to get weather',
        timezoneForWidget: 'Widget timezone',
        timezoneHint: 'Enter offset (e.g., +5 or -3)',
        connected: 'Connected',
        disconnected: 'Disconnected',
        noData: 'No data',
        locationsTitle: 'Weather locations',
        addLocation: 'Add location',
        locationName: 'Name',
        locationCity: 'City',
        locationLat: 'Latitude',
        locationLon: 'Longitude',
        locationUnits: 'Units',
        locationRefresh: 'Refresh (sec)',
        makeActive: 'Select',
        active: 'Active',
        noLocations: 'No locations added',
        weatherLocation: 'Location',
        weatherShow: 'Show',
        weatherShowCity: 'City',
        weatherShowDescription: 'Description',
        weatherShowTemperature: 'Temperature',
        weatherShowFeelsLike: 'Feels like',
        weatherShowHumidity: 'Humidity',
        weatherShowPressure: 'Pressure',
        weatherShowWind: 'Wind',
        weatherShowIcon: 'Icon',
        weatherTranslate: 'Translate',
        weatherTranslateDescription: 'Translate description',
        weatherTranslateCity: 'Translate city',
        weatherFormat: 'Display format',
        weatherFormatCompact: 'Compact',
        weatherFormatFull: 'Full',
        weatherFormatDetailed: 'Detailed',
        weatherFeelsLike: 'feels like',
        weatherHumidity: 'humidity',
        weatherPressure: 'pressure',
        weatherWind: 'wind',
        weatherWindMetric: 'm/s',
        weatherWindImperial: 'mph',
        weatherHpa: 'hPa',
        rawEditTitle: 'Raw edit',
        rawEditHint: 'Edit widget data as JSON or HTML template.',
        rawEditInvalidJson: 'Invalid JSON',
        rawEditApplied: 'Widget updated',
        rawModeJson: 'JSON',
        rawModeHtml: 'HTML',
        alertTitle: 'Notice',
        alertOk: 'OK',
        alertCancel: 'Cancel',
        confirmReset: 'All settings will be reset. Continue?',
        resetTitle: 'Reset',
        fillAllFields: 'Fill all fields correctly',
        pinSet: 'Password set',
        wrongPassword: 'Wrong password',
        fileTooLarge: 'File too large (max 5 MB)',
        imageSaveFailed: 'Failed to save image (localStorage limit)',
        importError: 'Import error',
        deleteLocationConfirm: 'Delete location',
        currencyPerNominal: 'per',
        widgetNames: {
            clock: 'Clock',
            calendar: 'Calendar',
            weather: 'Weather',
            quote: 'Quote',
            crypto: 'Cryptocurrency',
            customCode: 'Custom JS',
            iframeSite: 'Website (iframe)',
            connectionStatus: 'Connection status',
            customValue: 'Custom value'
        }
    }
};

// dom references
const body = document.getElementById('body');
const bgImageLayer = document.getElementById('bgImageLayer');
const bgOverlay = document.getElementById('bgOverlay');
const editFab = document.getElementById('edit-fab');
const settingsFab = document.getElementById('settings-fab');
const addWidgetFab = document.getElementById('add-widget-fab');
const bgModal = document.getElementById('bgModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const randomImageBtn = document.getElementById('randomImageBtn');
const staticThumbs = document.getElementById('staticThumbs');
const removeBgBtn = document.getElementById('removeBgBtn');
const contextMenu = document.getElementById('contextMenu');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const exportBtn = document.getElementById('exportBtn');
const importBtn = document.getElementById('importBtn');
const resetBtn = document.getElementById('resetBtn');
const importFileInput = document.getElementById('importFileInput');
const animationSlider = document.getElementById('animationSlider');
const animationNumber = document.getElementById('animationNumber');
const snapToggle = document.getElementById('snapToggle');
const guideVertical = document.getElementById('guideVertical');
const guideHorizontal = document.getElementById('guideHorizontal');
const addWidgetModal = document.getElementById('addWidgetModal');
const closeAddWidgetModal = document.getElementById('closeAddWidgetModal');
const widgetGrid = document.getElementById('widgetGrid');
const quoteModal = document.getElementById('quoteModal');
const quoteInput = document.getElementById('quoteInput');
const cancelQuoteBtn = document.getElementById('cancelQuoteBtn');
const saveQuoteBtn = document.getElementById('saveQuoteBtn');
const codeModal = document.getElementById('codeModal');
const codeInput = document.getElementById('codeInput');
const cancelCodeBtn = document.getElementById('cancelCodeBtn');
const saveCodeBtn = document.getElementById('saveCodeBtn');
const pinModal = document.getElementById('pinModal');
const pinInput = document.getElementById('pinInput');
const cancelPinBtn = document.getElementById('cancelPinBtn');
const savePinBtn = document.getElementById('savePinBtn');
const unlockModal = document.getElementById('unlockModal');
const unlockInput = document.getElementById('unlockInput');
const cancelUnlockBtn = document.getElementById('cancelUnlockBtn');
const unlockBtn = document.getElementById('unlockBtn');
const setPinBtn = document.getElementById('setPinBtn');
const disableContextMenuToggle = document.getElementById('disableContextMenuToggle');
const hideButtonsToggle = document.getElementById('hideButtonsToggle');
const remoteControlToggle = document.getElementById('remoteControlToggle');
const urlModal = document.getElementById('urlModal');
const urlInput = document.getElementById('urlInput');
const cancelUrlBtn = document.getElementById('cancelUrlBtn');
const saveUrlBtn = document.getElementById('saveUrlBtn');
const sizeModal = document.getElementById('sizeModal');
const widthInput = document.getElementById('widthInput');
const heightInput = document.getElementById('heightInput');
const cancelSizeBtn = document.getElementById('cancelSizeBtn');
const saveSizeBtn = document.getElementById('saveSizeBtn');
const customValueModal = document.getElementById('customValueModal');
const customKeyInput = document.getElementById('customKeyInput');
const customValueInput = document.getElementById('customValueInput');
const cancelCustomValueBtn = document.getElementById('cancelCustomValueBtn');
const saveCustomValueBtn = document.getElementById('saveCustomValueBtn');
const lightThemeStart = document.getElementById('lightThemeStart');
const lightThemeEnd = document.getElementById('lightThemeEnd');
const saveThemeScheduleBtn = document.getElementById('saveThemeScheduleBtn');
const themeModeButtons = document.querySelectorAll('.theme-mode-btn');
const themeScheduleSettings = document.getElementById('themeScheduleSettings');
const themeStaticSettings = document.getElementById('themeStaticSettings');
const themeSettingsBlock = document.getElementById('themeSettingsBlock');
const imageSettingsBlock = document.getElementById('imageSettingsBlock');
const bgModeButtons = document.querySelectorAll('.bg-mode-btn');
const bgModeThemeBtn = document.getElementById('bgModeTheme');
const bgModeImageBtn = document.getElementById('bgModeImage');

// raw editor
const rawEditModal = document.getElementById('rawEditModal');
const rawEditInput = document.getElementById('rawEditInput');
const rawEditCancelBtn = document.getElementById('rawEditCancelBtn');
const rawEditSaveBtn = document.getElementById('rawEditSaveBtn');
const rawEditError = document.getElementById('rawEditError');
const rawEditTitle = document.getElementById('rawEditTitle');
const rawEditHint = document.getElementById('rawEditHint');
const rawEditPlaceholders = document.getElementById('rawEditPlaceholders');
const rawModeButtons = document.querySelectorAll('.raw-mode-btn');
const rawModeJsonBtn = document.getElementById('rawModeJson');
const rawModeHtmlBtn = document.getElementById('rawModeHtml');

// alert modal
const alertModal = document.getElementById('alertModal');
const alertModalTitle = document.getElementById('alertModalTitle');
const alertModalText = document.getElementById('alertModalText');
const alertModalOk = document.getElementById('alertModalOk');
const alertModalCancel = document.getElementById('alertModalCancel');

// state
const BACKUP_KEY = 'backup_1';
let remoteConfig = { enabled: false, forceHideSettings: false, forceTheme: false, preset: null };
let editMode = false;
let currentTheme = localStorage.getItem('theme') || 'light';
let bgMode = localStorage.getItem('bgMode') || 'theme';
let themeMode = localStorage.getItem('themeMode') || 'static';
let lightThemeStartTime = localStorage.getItem('lightThemeStart') || '09:00';
let lightThemeEndTime = localStorage.getItem('lightThemeEnd') || '21:00';
let activeWidgetForMenu = null;
let animationSpeed = parseFloat(localStorage.getItem('animationSpeed')) || 1.0;
let snapEnabled = localStorage.getItem('snapEnabled') !== 'false';
let multiSelectEnabled = localStorage.getItem('multiSelectEnabled') !== 'false';
let widgetCounter = parseInt(localStorage.getItem('widgetCounter')) || 0;
let pinCode = localStorage.getItem('pinCode') || '';
let isLocked = pinCode ? true : false;
let disableSystemContextMenu = localStorage.getItem('disableSystemContextMenu') !== 'false';
let currentLanguage = localStorage.getItem('language') || 'ru';
let currentUrlWidget = null;
let currentSizeWidget = null;
let hideButtons = localStorage.getItem('hideButtons') === 'true';
let remoteControlEnabled = localStorage.getItem('remoteControlEnabled') === 'true';
let ws = null;
let wsConnected = false;
let wsReconnectTimer = null;
let wsQueue = [];
let weatherDataFromServer = {};
let cryptoDataFromServer = null;
let currencyDataFromServer = null;
let serverTheme = null;
let locationsData = [];

const fontsList = ['Inter', 'Montserrat', 'Playfair Display', 'Roboto', 'Open Sans', 'Lato', 'Poppins', 'Raleway', 'Oswald', 'Ubuntu', 'PT Sans', 'PT Serif', 'Exo 2', 'Comfortaa', 'JetBrains Mono', 'Fira Sans', 'Source Sans Pro', 'Noto Sans', 'Noto Serif', 'Merriweather', 'Cormorant Garamond', 'Literata', 'Rubik', 'Jost', 'Manrope', 'Space Grotesk', 'IBM Plex Sans', 'IBM Plex Serif', 'Alice', 'Spectral'];

let widgetData = JSON.parse(localStorage.getItem('widgetData')) || {};

const defaultPositions = {
    time: { left: '50%', top: '12%', transform: 'translateX(-50%)' },
    date: { left: '50%', top: '27%', transform: 'translateX(-50%)' },
    weather: { left: '50%', top: '38%', transform: 'translateX(-50%)' },
    quote: { left: '8%', bottom: '12%', top: 'auto' },
    crypto: { right: '6%', top: '15%', left: 'auto' },
    currency: { right: '6%', top: '35%', left: 'auto' },
    'connection-status': { left: '20px', bottom: '20px', top: 'auto', right: 'auto', transform: 'none' }
};

const widgetTypes = [
    { type: 'clock', name: 'Часы', icon: 'fa-clock', content: '00:00:00', defaultSize: '3rem' },
    { type: 'calendar', name: 'Календарь', icon: 'fa-calendar', content: '01.01.2025', defaultSize: '1.5rem' },
    { type: 'weather', name: 'Погода', icon: 'fa-cloud-sun', content: '--°C', defaultSize: '1.3rem' },
    { type: 'quote', name: 'Цитата', icon: 'fa-quote-right', content: 'Ваша цитата', defaultSize: '1.2rem' },
    { type: 'crypto', name: 'Криптовалюта', icon: 'fa-chart-line', content: 'BTC: $--', defaultSize: '1.1rem' },
    { type: 'currency', name: 'Курсы валют', icon: 'fa-money-bill', content: 'USD: --', defaultSize: '1.1rem' },
    { type: 'custom-code', name: 'Кастомный JS', icon: 'fa-code', content: 'console.log("Привет!")', defaultSize: '1rem' },
    { type: 'iframe-site', name: 'Сайт (iframe)', icon: 'fa-globe', content: 'about:blank', defaultSize: '1rem', isIframe: true },
    { type: 'connection-status', name: 'Статус подключения', icon: 'fa-plug', content: 'Отключено', defaultSize: '1rem' },
    { type: 'custom-value', name: 'Кастомное значение', icon: 'fa-tag', content: 'Ключ: Значение', defaultSize: '1rem' }
];

function translateWeatherCity(city) {
    const map = {
        'moscow': 'Москва', 'st petersburg': 'Санкт-Петербург', 'novosibirsk': 'Новосибирск',
        'yekaterinburg': 'Екатеринбург', 'kazan': 'Казань', 'nizhny novgorod': 'Нижний Новгород',
        'chelyabinsk': 'Челябинск', 'omsk': 'Омск', 'samara': 'Самара', 'rostov-on-don': 'Ростов-на-Дону',
        'ufa': 'Уфа', 'krasnoyarsk': 'Красноярск', 'perm': 'Пермь', 'voronezh': 'Воронеж',
        'volgograd': 'Волгоград', 'krasnodar': 'Краснодар', 'saratov': 'Саратов', 'tyumen': 'Тюмень',
        'tolyatti': 'Тольятти', 'izhevsk': 'Ижевск', 'barnaul': 'Барнаул', 'ulyanovsk': 'Ульяновск',
        'irkutsk': 'Иркутск', 'khabarovsk': 'Хабаровск', 'yaroslavl': 'Ярославль', 'vladivostok': 'Владивосток',
        'makhachkala': 'Махачкала', 'tomsk': 'Томск', 'orenburg': 'Оренбург', 'kemerovo': 'Кемерово',
        'novokuznetsk': 'Новокузнецк', 'ryazan': 'Рязань', 'astrakhan': 'Астрахань',
        'naberezhnye chelny': 'Набережные Челны', 'penza': 'Пенза', 'kirov': 'Киров',
        'lipetsk': 'Липецк', 'cheboksary': 'Чебоксары', 'kaliningrad': 'Калининград', 'tula': 'Тула',
        'kursk': 'Курск', 'stavropol': 'Ставрополь', 'magnitogorsk': 'Магнитогорск', 'sochi': 'Сочи',
        'ivanovo': 'Иваново', 'tver': 'Тверь', 'bryansk': 'Брянск', 'belgorod': 'Белгород',
        'nizhny tagil': 'Нижний Тагил', 'vladimir': 'Владимир', 'arkhangelsk': 'Архангельск',
        'smolensk': 'Смоленск', 'kamensk-uralsky': 'Каменск-Уральский', 'zaykovo': 'Зайково',
        'new york': 'Нью-Йорк', 'los angeles': 'Лос-Анджелес', 'chicago': 'Чикаго',
        'houston': 'Хьюстон', 'phoenix': 'Финикс', 'philadelphia': 'Филадельфия'
    };
    return map[city.toLowerCase()] || city;
}

function translateWeatherDescription(desc) {
    const map = {
        'clear sky': 'ясно', 'few clouds': 'малооблачно', 'scattered clouds': 'рассеянные облака',
        'broken clouds': 'облачно с прояснениями', 'overcast clouds': 'пасмурно',
        'partly cloudy': 'переменная облачность', 'mostly cloudy': 'преимущественно облачно',
        'cloudy': 'облачно', 'clear': 'ясно', 'sunny': 'солнечно',
        'light rain': 'небольшой дождь', 'light drizzle': 'слабый дождь', 'drizzle': 'изморось',
        'moderate rain': 'умеренный дождь', 'heavy rain': 'сильный дождь',
        'shower rain': 'ливень', 'rain showers': 'ливневые дожди', 'light rain showers': 'небольшие ливни',
        'rain': 'дождь', 'light snow': 'небольшой снег', 'moderate snow': 'умеренный снег',
        'heavy snow': 'сильный снег', 'snow showers': 'снежные заряды', 'light snow showers': 'небольшие снегопады',
        'blizzard': 'метель', 'sleet': 'мокрый снег', 'snow': 'снег',
        'thunderstorm': 'гроза', 'thunderstorm with rain': 'гроза с дождём',
        'thunderstorm with heavy rain': 'гроза с сильным дождём', 'light thunderstorm': 'слабая гроза',
        'mist': 'туман', 'fog': 'туман', 'freezing fog': 'ледяной туман', 'smoke': 'смог',
        'haze': 'дымка', 'dust': 'пыль', 'sand': 'песок', 'ash': 'пепел', 'squall': 'шквал',
        'tornado': 'торнадо', 'windy': 'ветрено', 'unknown': 'неизвестно'
    };
    return map[desc] || desc;
}

// helpers
function t(key) {
    return translations[currentLanguage][key] || key;
}

function parseMaybeJSON(v) {
    if (typeof v === 'string') {
        try { return JSON.parse(v); } catch (e) { return null; }
    }
    return v;
}

function safeUrl(url) {
    try {
        const u = new URL(url, location.href);
        if (u.protocol === 'http:' || u.protocol === 'https:') return u.href;
        return 'about:blank';
    } catch (e) { return 'about:blank'; }
}

// parse "UTC+5" / "UTC-3" / "local" to offset in hours
function parseTimezoneOffset(tz) {
    if (!tz || tz === 'local') return 0;
    const m = tz.match(/UTC([+-]\d+)/);
    return m ? parseInt(m[1]) : 0;
}

// alert / confirm
let alertResolve = null;

function showAlert(message, opts = {}) {
    const { title, icon, type = 'info', okText, showCancel = false, cancelText } = opts;
    return new Promise((resolve) => {
        alertResolve = resolve;
        alertModalTitle.textContent = title || t('alertTitle');
        alertModalText.innerHTML = '';
        const msg = document.createElement('div');
        msg.textContent = message;
        alertModalText.appendChild(msg);
        alertModalOk.textContent = okText || t('alertOk');
        alertModalCancel.style.display = showCancel ? 'inline-block' : 'none';
        alertModalCancel.textContent = cancelText || t('alertCancel');
        alertModal.classList.add('active');
    });
}

function showConfirm(message, opts = {}) {
    return showAlert(message, {
        ...opts,
        showCancel: true,
        type: opts.type || 'warning',
    });
}

function closeAlert(result) {
    alertModal.classList.remove('active');
    if (alertResolve) {
        const r = alertResolve;
        alertResolve = null;
        r(result);
    }
}

alertModalOk.addEventListener('click', () => closeAlert(true));
alertModalCancel.addEventListener('click', () => closeAlert(false));
alertModal.addEventListener('click', (e) => { if (e.target === alertModal) closeAlert(false); });

// reset state from storage
function resetRuntimeState() {
    currentTheme = localStorage.getItem('theme') || 'light';
    bgMode = localStorage.getItem('bgMode') || 'theme';
    themeMode = localStorage.getItem('themeMode') || 'static';
    lightThemeStartTime = localStorage.getItem('lightThemeStart') || '09:00';
    lightThemeEndTime = localStorage.getItem('lightThemeEnd') || '21:00';
    animationSpeed = parseFloat(localStorage.getItem('animationSpeed')) || 1.0;
    snapEnabled = localStorage.getItem('snapEnabled') !== 'false';
    multiSelectEnabled = localStorage.getItem('multiSelectEnabled') !== 'false';
    widgetCounter = parseInt(localStorage.getItem('widgetCounter')) || 0;
    pinCode = localStorage.getItem('pinCode') || '';
    isLocked = pinCode ? true : false;
    disableSystemContextMenu = localStorage.getItem('disableSystemContextMenu') !== 'false';
    currentLanguage = localStorage.getItem('language') || 'ru';
    hideButtons = localStorage.getItem('hideButtons') === 'true';
    remoteControlEnabled = localStorage.getItem('remoteControlEnabled') === 'true';
    widgetData = JSON.parse(localStorage.getItem('widgetData')) || {};
}

function removeDynamicWidgets() {
    const base = ['time-widget', 'date-widget', 'weather-widget', 'quote-widget', 'crypto-widget', 'currency-widget', 'connection-status-widget'];
    document.querySelectorAll('.widget').forEach(function(w) {
        if (!base.includes(w.id)) w.remove();
    });
}

function reinitFromStorage() {
    editMode = false;
    contextMenu.classList.remove('active');
    hideGuides();
    bgModal.classList.remove('active');
    addWidgetModal.classList.remove('active');
    document.querySelectorAll('.input-modal').forEach(m => m.classList.remove('active'));

    resetRuntimeState();
    removeDynamicWidgets();

    if (themeMode === 'server' && serverTheme) applyTheme(serverTheme);
    else applyTheme(currentTheme);
    applyBgMode(bgMode);
    applyLanguage(currentLanguage);

    restoreDynamicWidgets();
    updateWidgetStylesFromData();

    lightThemeStart.value = lightThemeStartTime;
    lightThemeEnd.value = lightThemeEndTime;
    snapToggle.checked = snapEnabled;
    disableContextMenuToggle.checked = disableSystemContextMenu;
    hideButtonsToggle.checked = hideButtons;
    remoteControlToggle.checked = remoteControlEnabled;
    animationSlider.value = animationSpeed;
    animationNumber.value = animationSpeed;
    document.documentElement.style.setProperty('--animation-speed', animationSpeed);
    updateThemeModeButtons();
    updateBgModeButtons();

    updateTimeAndDate();
    updateQuote();
    updateConnectionWidgets(wsConnected);
    if (weatherDataFromServer) updateWeatherWidgets(weatherDataFromServer);
    if (cryptoDataFromServer) updateCryptoWidgets(cryptoDataFromServer);
    if (currencyDataFromServer) updateCurrencyWidgets(currencyDataFromServer);

    updateButtonsVisibility();
    applyRemoteLocks();

    if (isLocked) {
        unlockModal.classList.add('active');
    }
}

// remote
function applyRemotePreset(preset) {
    if (!preset) return;
    if (!localStorage.getItem(BACKUP_KEY)) {
        const backup = {};
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k === BACKUP_KEY) continue;
            backup[k] = localStorage.getItem(k);
        }
        try { localStorage.setItem(BACKUP_KEY, JSON.stringify(backup)); } catch (e) {}
    }
    const fields = [
        'theme', 'themeMode', 'lightThemeStart', 'lightThemeEnd',
        'bgMode', 'widgetData', 'bgImage', 'customImages',
        'animationSpeed', 'snapEnabled', 'widgetCounter', 'pinCode',
        'disableSystemContextMenu', 'hideButtons', 'language', 'customQuote'
    ];
    fields.forEach(f => localStorage.removeItem(f));
    const str = (v) => (v === null || v === undefined) ? '' : String(v);
    const bool = (v) => v ? 'true' : 'false';
    localStorage.setItem('theme', str(preset.theme) || 'light');
    localStorage.setItem('themeMode', str(preset.themeMode) || 'static');
    localStorage.setItem('lightThemeStart', str(preset.lightThemeStart) || '09:00');
    localStorage.setItem('lightThemeEnd', str(preset.lightThemeEnd) || '21:00');
    localStorage.setItem('bgMode', str(preset.bgMode) || 'theme');
    if (preset.widgetData) localStorage.setItem('widgetData', JSON.stringify(preset.widgetData));
    if (preset.bgImage) localStorage.setItem('bgImage', preset.bgImage);
    if (preset.customImages) localStorage.setItem('customImages', JSON.stringify(preset.customImages));
    localStorage.setItem('animationSpeed', str(preset.animationSpeed ?? 1));
    localStorage.setItem('snapEnabled', bool(preset.snapEnabled !== false));
    localStorage.setItem('widgetCounter', str(preset.widgetCounter || 0));
    localStorage.setItem('pinCode', str(preset.pinCode));
    localStorage.setItem('disableSystemContextMenu', bool(preset.disableSystemContextMenu !== false));
    localStorage.setItem('hideButtons', bool(preset.hideButtons));
    localStorage.setItem('language', str(preset.language) || 'ru');
    localStorage.setItem('customQuote', str(preset.customQuote));
    reinitFromStorage();
}

function applyRemoteLocks() {
    if (!remoteControlEnabled || !remoteConfig.enabled) return;
    if (remoteConfig.forceHideSettings) {
        editFab.style.display = 'none';
        settingsFab.style.display = 'none';
        addWidgetFab.style.display = 'none';
        editFab.classList.add('hidden');
        settingsFab.classList.add('hidden');
        addWidgetFab.classList.add('hidden');
        bgModal.classList.remove('active');
        editMode = false;
        document.querySelectorAll('.widget').forEach(w => {
            w.style.pointerEvents = 'none';
            w.classList.remove('edit-mode');
        });
    }
    if (remoteConfig.forceTheme) {
        if (themeToggleBtn) {
            themeToggleBtn.disabled = true;
            themeToggleBtn.style.opacity = '0.5';
            themeToggleBtn.style.cursor = 'not-allowed';
        }
        document.querySelectorAll('.theme-mode-btn').forEach(b => {
            b.disabled = true;
            b.style.opacity = '0.5';
            b.style.cursor = 'not-allowed';
        });
    }
}

// language
function applyLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    const setText = (id, key) => {
        const el = document.getElementById(id);
        if (el) el.textContent = t(key);
    };
    const setPlaceholder = (id, key) => {
        const el = document.getElementById(id);
        if (el) el.placeholder = t(key);
    };
    setText('multiSelectTitle', 'multiSelectTitle');
    setText('multiSelectText', 'multiSelectText');
    setText('rawEditCancelBtn', 'rawEditCancel');
    setText('rawEditSaveBtn', 'rawEditApply');
    setText('settingsTitle', 'settingsTitle');
    setText('languageTitle', 'languageTitle');
    setText('themeTitle', 'themeTitle');
    setText('themeBtnText', 'themeBtnText');
    setText('themeModeTitle', 'themeModeTitle');
    setText('themeModeStatic', 'themeModeStatic');
    setText('themeModeSchedule', 'themeModeSchedule');
    setText('themeModeServer', 'themeModeServer');
    setText('lightThemeTimeLabel', 'lightThemeTimeLabel');
    setText('toLabel', 'toLabel');
    setText('bgModeTitle', 'bgModeTitle');
    setText('bgModeTheme', 'bgModeTheme');
    setText('bgModeImage', 'bgModeImage');
    setText('securityTitle', 'securityTitle');
    setText('setPinBtnText', 'setPinBtnText');
    setText('hideButtonsText', 'hideButtonsText');
    setText('remoteControlTitle', 'remoteControlTitle');
    setText('remoteControlText', 'remoteControlText');
    setText('contextMenuTitle', 'contextMenuTitle');
    setText('contextMenuText', 'contextMenuText');
    setText('animationsTitle', 'animationsTitle');
    setText('multiplierText', 'multiplierText');
    setText('animationHint', 'animationHint');
    setText('alignmentTitle', 'alignmentTitle');
    setText('enableSnapText', 'enableSnapText');
    setText('presetsTitle', 'presetsTitle');
    setText('presetCenter', 'presetCenter');
    setText('presetLeft', 'presetLeft');
    setText('presetRight', 'presetRight');
    setText('presetCorners', 'presetCorners');
    setText('uploadImageTitle', 'uploadImageTitle');
    setText('dropZoneText', 'dropZoneText');
    setText('randomImageTitle', 'randomImageTitle');
    setText('randomImageText', 'randomImageText');
    setText('staticPhotosTitle', 'staticPhotosTitle');
    setText('removeBgText', 'removeBgText');
    setText('dataTitle', 'dataTitle');
    setText('exportText', 'exportText');
    setText('importText', 'importText');
    setText('resetText', 'resetText');
    setText('addWidgetTitle', 'addWidgetTitle');
    setText('editQuoteTitle', 'editQuoteTitle');
    setText('customCodeTitle', 'customCodeTitle');
    setText('setPinTitle', 'setPinTitle');
    setText('enterPasswordTitle', 'enterPasswordTitle');
    setText('enterUrlTitle', 'enterUrlTitle');
    setText('setSizeTitle', 'setSizeTitle');
    setText('customValueTitle', 'customValueTitle');
    setText('rawEditTitle', 'rawEditTitle');
    setText('rawEditHint', 'rawEditHint');
    setText('rawModeJson', 'rawModeJson');
    setText('rawModeHtml', 'rawModeHtml');
    setPlaceholder('customKeyInput', 'customKeyPlaceholder');
    setPlaceholder('customValueInput', 'customValuePlaceholder');
    document.getElementById('langRu').classList.toggle('active', lang === 'ru');
    document.getElementById('langEn').classList.toggle('active', lang === 'en');
    updateBgModeStatus();
    renderWidgetGrid();
    updateThemeModeButtons();
    updateBgModeButtons();
    renderLocationsList();
    if (weatherDataFromServer) updateWeatherWidgets(weatherDataFromServer);
    if (cryptoDataFromServer) updateCryptoWidgets(cryptoDataFromServer);
    if (currencyDataFromServer) updateCurrencyWidgets(currencyDataFromServer);
    updateTimeAndDate();
    updateQuote();
    updateConnectionWidgets(wsConnected);
}

function updateThemeModeButtons() {
    themeModeButtons.forEach(function(btn) {
        btn.classList.toggle('active', btn.dataset.themeMode === themeMode);
    });
    if (themeMode === 'schedule') {
        themeScheduleSettings.style.display = 'block';
        themeStaticSettings.style.display = 'none';
    } else if (themeMode === 'static') {
        themeScheduleSettings.style.display = 'none';
        themeStaticSettings.style.display = 'block';
    } else {
        themeScheduleSettings.style.display = 'none';
        themeStaticSettings.style.display = 'none';
    }
}

function updateBgModeButtons() {
    bgModeButtons.forEach(function(btn) {
        btn.classList.toggle('active', btn.dataset.bgMode === bgMode);
    });
    if (bgMode === 'theme') {
        themeSettingsBlock.style.display = 'block';
        imageSettingsBlock.style.display = 'none';
    } else {
        themeSettingsBlock.style.display = 'none';
        imageSettingsBlock.style.display = 'block';
    }
}

// keep this as an alias so existing calls don't break
function updateBgModeStatus() {
    updateBgModeButtons();
}

function setAnimationSpeed(speed) {
    animationSpeed = Math.max(0, Math.min(10, speed));
    localStorage.setItem('animationSpeed', animationSpeed);
    document.documentElement.style.setProperty('--animation-speed', animationSpeed);
    animationSlider.value = animationSpeed;
    animationNumber.value = animationSpeed;
}

function applyTheme(theme) {
    if (theme === 'dark') {
        body.classList.add('dark-theme');
        body.classList.remove('light-theme', 'light-gradient');
        body.classList.add('dark-gradient');
    } else {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme', 'light-gradient');
        body.classList.remove('dark-gradient');
    }
    currentTheme = theme;
    localStorage.setItem('theme', theme);
    const icon = themeToggleBtn.querySelector('i');
    if (icon) icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    updateWidgetStylesFromData();
    renderAllWidgets();
    updateBgModeStatus();
}

function applyBgMode(mode) {
    bgMode = mode;
    localStorage.setItem('bgMode', mode);
    if (mode === 'theme') {
        bgImageLayer.classList.remove('active');
        bgImageLayer.style.backgroundImage = '';
        bgOverlay.classList.remove('active');
        body.classList.remove('dark-gradient', 'light-gradient');
        if (currentTheme === 'dark') body.classList.add('dark-gradient');
        else body.classList.add('light-gradient');
    } else {
        body.classList.remove('dark-gradient', 'light-gradient');
        const savedBg = localStorage.getItem('bgImage');
        if (savedBg) {
            if (savedBg.startsWith('url(') || savedBg.startsWith('linear-gradient') || savedBg.startsWith('radial-gradient')) {
                bgImageLayer.style.backgroundImage = savedBg;
            } else {
                bgImageLayer.style.backgroundImage = 'url(' + savedBg + ')';
            }
            bgImageLayer.style.backgroundSize = 'cover';
            bgImageLayer.classList.add('active');
            bgOverlay.classList.add('active');
        } else {
            bgImageLayer.classList.remove('active');
            bgImageLayer.style.backgroundImage = '';
            bgOverlay.classList.remove('active');
        }
    }
    updateBgModeButtons();
}

// timezones
function widgetDate(widgetKey) {
    const offset = getWidgetTimezoneOffset(widgetKey);
    const now = new Date();
    if (offset === 0) return now;
    const utc = new Date(now.getTime() + now.getTimezoneOffset() * 60000);
    utc.setHours(utc.getHours() + offset);
    return utc;
}

function getWidgetTimezoneOffset(widgetKey) {
    if (widgetData[widgetKey] && widgetData[widgetKey].timezone !== undefined) {
        return parseInt(widgetData[widgetKey].timezone) || 0;
    }
    return 0;
}

function shouldBeLightTheme() {
    if (themeMode === 'server' && serverTheme) return serverTheme === 'light';
    if (themeMode === 'schedule') {
        const now = new Date();
        const currentMinutes = now.getHours() * 60 + now.getMinutes();
        const [startH, startM] = lightThemeStartTime.split(':').map(Number);
        const [endH, endM] = lightThemeEndTime.split(':').map(Number);
        const startMinutes = startH * 60 + startM;
        const endMinutes = endH * 60 + endM;
        if (startMinutes <= endMinutes) {
            return currentMinutes >= startMinutes && currentMinutes < endMinutes;
        }
        return currentMinutes >= startMinutes || currentMinutes < endMinutes;
    }
    return currentTheme === 'light';
}

function checkThemeSchedule() {
    if (themeMode === 'schedule' || themeMode === 'server') {
        const shouldBeLight = shouldBeLightTheme();
        const targetTheme = shouldBeLight ? 'light' : 'dark';
        if (targetTheme !== currentTheme) applyTheme(targetTheme);
    }
}

// widget styles
const CONTROLLED_STYLE_PROPS = [
    'left', 'top', 'right', 'bottom', 'transform',
    'fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'textDecoration',
    'color', 'backgroundColor', 'width', 'height'
];

function updateWidgetStylesFromData() {
    document.querySelectorAll('.widget').forEach(function(w) {
        const key = w.dataset.widget;
        const saved = widgetData[key] || {};
        CONTROLLED_STYLE_PROPS.forEach(prop => { w.style[prop] = ''; });
        if (saved.left) w.style.left = saved.left;
        if (saved.top) w.style.top = saved.top;
        if (saved.bottom) w.style.bottom = saved.bottom;
        if (saved.right) w.style.right = saved.right;
        if (saved.transform) w.style.transform = saved.transform;
        if (saved.fontFamily) w.style.fontFamily = saved.fontFamily;
        if (saved.fontSize) w.style.fontSize = saved.fontSize;
        if (saved.fontWeight) w.style.fontWeight = saved.fontWeight;
        if (saved.fontStyle) w.style.fontStyle = saved.fontStyle;
        if (saved.textDecoration) w.style.textDecoration = saved.textDecoration;
        if (saved.colorLight && currentTheme === 'light') w.style.color = saved.colorLight;
        if (saved.colorDark && currentTheme === 'dark') w.style.color = saved.colorDark;
        if (saved.backgroundColor) w.style.backgroundColor = saved.backgroundColor;
        if (saved.width) w.style.width = saved.width;
        if (saved.height) w.style.height = saved.height;
    });
}

function saveWidgetData(key, data) {
    if (!historySuspended) pushHistory();
    if (!widgetData[key]) widgetData[key] = {};

    Object.assign(widgetData[key], data);
    localStorage.setItem('widgetData', JSON.stringify(widgetData));
    updateWidgetStylesFromData();
    renderAllWidgets();
}

function resetWidgetPosition(key) {
    pushHistory();
    const def = defaultPositions[key];
    const w = document.querySelector('[data-widget="' + key + '"]');
    if (w && def) {
        w.style.left = def.left || 'auto';
        w.style.top = def.top || 'auto';
        w.style.bottom = def.bottom || 'auto';
        w.style.right = def.right || 'auto';
        w.style.transform = def.transform || 'none';
    }
    if (widgetData[key] && def) {
        widgetData[key].left = def.left || 'auto';
        widgetData[key].top = def.top || 'auto';
        widgetData[key].bottom = def.bottom || 'auto';
        widgetData[key].right = def.right || 'auto';
        widgetData[key].transform = def.transform || 'none';
    }
    localStorage.setItem('widgetData', JSON.stringify(widgetData));
}

function resetWidgetStyles(key) {
    pushHistory();
    const w = document.querySelector('[data-widget="' + key + '"]');
    if (w) {
        w.style.fontFamily = '';
        w.style.fontSize = '';
        w.style.fontWeight = '';
        w.style.fontStyle = '';
        w.style.textDecoration = '';
        w.style.color = '';
        w.style.backgroundColor = '';
    }
    if (widgetData[key]) {
        delete widgetData[key].fontFamily;
        delete widgetData[key].fontSize;
        delete widgetData[key].fontWeight;
        delete widgetData[key].fontStyle;
        delete widgetData[key].textDecoration;
        delete widgetData[key].colorLight;
        delete widgetData[key].colorDark;
        delete widgetData[key].backgroundColor;
        
        if (widgetData[key].htmlTemplate) {
            let tpl = widgetData[key].htmlTemplate;
            tpl = tpl.replace(/style="[^"]*"/g, '');
            widgetData[key].htmlTemplate = tpl;
        }
    }
    localStorage.setItem('widgetData', JSON.stringify(widgetData));
    updateWidgetStylesFromData();
    renderAllWidgets();
}

// ===== UNDO / REDO =====
const historyStack = { undo: [], redo: [] };
const HISTORY_LIMIT = 50;
let historySuspended = false;

function snapshotState() {
    return JSON.stringify(widgetData);
}

function restoreState(snapshot) {
    widgetData = JSON.parse(snapshot);
    localStorage.setItem('widgetData', JSON.stringify(widgetData));
    historySuspended = true;
    removeDynamicWidgets();
    restoreDynamicWidgets();
    updateWidgetStylesFromData();
    renderAllWidgets();
    historySuspended = false;
}

function pushHistory() {
    if (!editMode || historySuspended) return;
    const current = snapshotState();
    if (historyStack.undo.length && historyStack.undo[historyStack.undo.length - 1] === current) return;
    historyStack.undo.push(current);
    if (historyStack.undo.length > HISTORY_LIMIT) historyStack.undo.shift();
    historyStack.redo = [];
}

function undo() {
    if (!editMode || historyStack.undo.length === 0) return;
    const current = snapshotState();
    const prev = historyStack.undo.pop();
    historyStack.redo.push(current);
    restoreState(prev);
}

function redo() {
    if (!editMode || historyStack.redo.length === 0) return;
    const current = snapshotState();
    const next = historyStack.redo.pop();
    historyStack.undo.push(current);
    restoreState(next);
}

document.addEventListener('keydown', function(e) {
    if (!editMode) return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) return;
    const ctrl = e.ctrlKey || e.metaKey;
    if (!ctrl) return;
    const key = e.key.toLowerCase();
    if (key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
    } else if (key === 'y' || (key === 'z' && e.shiftKey)) {
        e.preventDefault();
        redo();
    }
});

function cloneWidget(key) {
    pushHistory();
    const original = document.querySelector('[data-widget="' + key + '"]');
    if (!original) return;
    widgetCounter++;
    const newKey = key + '-clone-' + widgetCounter;
    const clone = original.cloneNode(true);
    clone.id = newKey + '-widget';
    clone.dataset.widget = newKey;
    const rect = original.getBoundingClientRect();
    clone.style.left = (rect.left + 30) + 'px';
    clone.style.top = (rect.top + 30) + 'px';
    clone.style.right = 'auto';
    clone.style.bottom = 'auto';
    clone.style.transform = 'none';
    clone.style.pointerEvents = editMode ? 'auto' : 'none';
    if (editMode) clone.classList.add('edit-mode');
    document.body.appendChild(clone);
    if (widgetData[key]) {
        widgetData[newKey] = Object.assign({}, widgetData[key]);
        widgetData[newKey].left = clone.style.left;
        widgetData[newKey].top = clone.style.top;
        widgetData[newKey].bottom = 'auto';
        widgetData[newKey].right = 'auto';
        widgetData[newKey].transform = 'none';
    } else {
        widgetData[newKey] = { left: clone.style.left, top: clone.style.top, bottom: 'auto', right: 'auto', transform: 'none' };
    }
    localStorage.setItem('widgetData', JSON.stringify(widgetData));
    localStorage.setItem('widgetCounter', widgetCounter);
    updateWidgetStylesFromData();
    initializeWidgetFunctionality(clone, newKey);
    contextMenu.classList.remove('active');
}

function deleteWidget(key) {
    pushHistory();
    const widget = document.querySelector('[data-widget="' + key + '"]');
    if (widget) widget.remove();
    if (widgetData[key]) delete widgetData[key];
    localStorage.setItem('widgetData', JSON.stringify(widgetData));
    contextMenu.classList.remove('active');
}

// alignment guides
function findAlignmentGuides(draggedWidget) {
    if (!snapEnabled) return { vertical: [], horizontal: [] };
    const draggedRect = draggedWidget.getBoundingClientRect();
    const isGroupDrag = multiSelectEnabled && selectedWidgets.size > 1 && selectedWidgets.has(draggedWidget);
    const selector = isGroupDrag
        ? '.widget:not(.dragging):not(.selected)'
        : '.widget:not(.dragging)';
    const widgets = document.querySelectorAll(selector);
    const threshold = isGroupDrag ? 6 : 15;
    let guides = { vertical: [], horizontal: [] };
    widgets.forEach(function(w) {
        const rect = w.getBoundingClientRect();
        const dL = draggedRect.left, dCX = draggedRect.left + draggedRect.width / 2, dR = draggedRect.right;
        const oL = rect.left, oCX = rect.left + rect.width / 2, oR = rect.right;
        if (Math.abs(dL - oL) < threshold) guides.vertical.push({ x: oL, type: 'left' });
        if (Math.abs(dCX - oCX) < threshold) guides.vertical.push({ x: oCX, type: 'center' });
        if (Math.abs(dR - oR) < threshold) guides.vertical.push({ x: oR, type: 'right' });
        const dT = draggedRect.top, dCY = draggedRect.top + draggedRect.height / 2, dB = draggedRect.bottom;
        const oT = rect.top, oCY = rect.top + rect.height / 2, oB = rect.bottom;
        if (Math.abs(dT - oT) < threshold) guides.horizontal.push({ y: oT, type: 'top' });
        if (Math.abs(dCY - oCY) < threshold) guides.horizontal.push({ y: oCY, type: 'center' });
        if (Math.abs(dB - oB) < threshold) guides.horizontal.push({ y: oB, type: 'bottom' });
    });
    guides.vertical = guides.vertical.filter((g, i, arr) =>
        arr.findIndex(item => Math.abs(item.x - g.x) < 2) === i
    ).sort((a, b) => Math.abs(a.x - draggedRect.left) - Math.abs(b.x - draggedRect.left));
    guides.horizontal = guides.horizontal.filter((g, i, arr) =>
        arr.findIndex(item => Math.abs(item.y - g.y) < 2) === i
    ).sort((a, b) => Math.abs(a.y - draggedRect.top) - Math.abs(b.y - draggedRect.top));
    return guides;
}

function showGuides(guides) {
    guideVertical.classList.remove('active');
    guideHorizontal.classList.remove('active');
    if (guides.vertical.length > 0) {
        guideVertical.style.left = guides.vertical[0].x + 'px';
        guideVertical.classList.add('active');
    }
    if (guides.horizontal.length > 0) {
        guideHorizontal.style.top = guides.horizontal[0].y + 'px';
        guideHorizontal.classList.add('active');
    }
}

function hideGuides() {
    guideVertical.classList.remove('active');
    guideHorizontal.classList.remove('active');
}

function snapToGuides(draggedWidget, guides) {
    if (!snapEnabled) return;
    const draggedRect = draggedWidget.getBoundingClientRect();
    if (guides.vertical.length > 0) {
        const g = guides.vertical[0];
        let newLeft;
        if (g.type === 'left') newLeft = g.x;
        else if (g.type === 'center') newLeft = g.x - draggedRect.width / 2;
        else if (g.type === 'right') newLeft = g.x - draggedRect.width;
        if (newLeft !== undefined) {
            draggedWidget.style.left = newLeft + 'px';
            draggedWidget.style.right = 'auto';
            draggedWidget.style.transform = 'none';
        }
    }
    if (guides.horizontal.length > 0) {
        const g = guides.horizontal[0];
        let newTop;
        if (g.type === 'top') newTop = g.y;
        else if (g.type === 'center') newTop = g.y - draggedRect.height / 2;
        else if (g.type === 'bottom') newTop = g.y - draggedRect.height;
        if (newTop !== undefined) {
            draggedWidget.style.top = newTop + 'px';
            draggedWidget.style.bottom = 'auto';
            draggedWidget.style.transform = 'none';
        }
    }
    const key = draggedWidget.dataset.widget;
    if (widgetData[key]) {
        widgetData[key].left = draggedWidget.style.left;
        widgetData[key].top = draggedWidget.style.top;
        widgetData[key].bottom = draggedWidget.style.bottom;
        widgetData[key].right = draggedWidget.style.right;
        widgetData[key].transform = draggedWidget.style.transform;
    }
}

// html template engine
function escapeHtml(s) {
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function buildFormatStyle(attrs) {
    const map = {
        font: 'font-family',
        size: 'font-size',
        weight: 'font-weight',
        style: 'font-style',
        decoration: 'text-decoration',
        color: 'color'
    };
    const parts = [];
    Object.keys(attrs).forEach(function(k) {
        if (map[k] && attrs[k]) {
            parts.push(map[k] + ':' + attrs[k]);
        }
    });
    return parts.join(';');
}

function parseFormatTagAttrs(attrString) {
    const attrs = {};
    const re = /(\w+)\s*=\s*"([^"]*)"/g;
    let m;
    while ((m = re.exec(attrString)) !== null) {
        attrs[m[1]] = m[2];
    }
    return attrs;
}

// replace <format ...>...</format> with <span style="...">...</span>
function convertFormatTags(html) {
    return html.replace(/<format\b([^>]*)>([\s\S]*?)<\/format>/g, function(match, attrString, inner) {
        const attrs = parseFormatTagAttrs(attrString);
        const style = buildFormatStyle(attrs);
        if (style) {
            return '<span style="' + escapeHtml(style) + '">' + inner + '</span>';
        }
        return '<span>' + inner + '</span>';
    });
}

function getPlaceholderValues(key) {
    const now = widgetDate(key);
    const locale = currentLanguage === 'ru' ? 'ru-RU' : 'en-US';
    const weekday = now.toLocaleDateString(locale, { weekday: 'long' });
    const day = now.toLocaleDateString(locale, { day: 'numeric' });
    const month = now.toLocaleDateString(locale, { month: 'long' });
    const year = now.toLocaleDateString(locale, { year: 'numeric' });
    const hh = now.getHours();
    const mm = now.getMinutes().toString().padStart(2, '0');
    const ss = now.getSeconds().toString().padStart(2, '0');
    let timeStr;
    if (widgetData[key] && widgetData[key].format24) {
        timeStr = hh.toString().padStart(2, '0') + ':' + mm + ':' + ss;
    } else {
        const ampm = hh >= 12 ? 'PM' : 'AM';
        const h12 = hh % 12 || 12;
        timeStr = h12 + ':' + mm + ':' + ss + ' ' + ampm;
    }
    const dateStr = formatDate(now, widgetData[key] && widgetData[key].format ? widgetData[key].format : 'DD.MM.YYYY');
    
    let temp = '', city = '', description = '', weatherIcon = 'fa-cloud';
    let feelsLike = '', humidity = '', pressure = '', wind = '';

    if (weatherDataFromServer && Object.keys(weatherDataFromServer).length > 0) {
        const settings = widgetData[key] || {};
        const wLoc = settings.location || '';
        let wd = weatherDataFromServer;
        
        if (wLoc && weatherDataFromServer[wLoc]) wd = weatherDataFromServer[wLoc];
        else if (Object.keys(weatherDataFromServer).length > 0) wd = weatherDataFromServer[Object.keys(weatherDataFromServer)[0]];
        
        if (wd) {
            const units = settings.units || 'metric';
            const dataUnits = wd.units || 'metric';
            let tv = wd.temperature;
            if (units !== dataUnits) {
                if (units === 'imperial') tv = (tv * 9 / 5) + 32;
                else tv = (tv - 32) * 5 / 9;
            }
            
            const showTemp = settings.showTemperature !== false;
            const showCity = settings.showCity !== false;
            const showDesc = settings.showDescription !== false;
            const showIcon = settings.showIcon !== false;
            const showFeels = settings.showFeelsLike === true;
            const showHum = settings.showHumidity === true;
            const showPress = settings.showPressure === true;
            const showWind = settings.showWind === true;
            
            const translateDesc = settings.translateDescription !== false;
            const translateCity = settings.translateCity !== false;

            temp = showTemp ? Math.round(tv) + (units === 'metric' ? '°C' : '°F') : '';
            city = showCity ? (wd.city || '') : '';
            description = showDesc ? (wd.description || '') : '';
            weatherIcon = showIcon ? mapWeatherIcon(wd.icon) : '';
            
            if (showFeels) {
                let f = wd.feels_like;
                if (units !== dataUnits) f = units === 'imperial' ? (f * 9 / 5) + 32 : (f - 32) * 5 / 9;
                feelsLike = Math.round(f) + (units === 'metric' ? '°C' : '°F');
            }
            if (showHum) humidity = (wd.humidity || 0) + '%';
            if (showPress) pressure = (wd.pressure || 0) + ' ' + t('weatherHpa');
            if (showWind) {
                const ws = wd.wind_speed || 0;
                const wUnit = dataUnits === 'metric' ? t('weatherWindMetric') : t('weatherWindImperial');
                wind = ws.toFixed(1) + ' ' + wUnit;
            }

            if (city && translateCity && currentLanguage === 'ru') city = translateWeatherCity(city);
            if (description && translateDesc && currentLanguage === 'ru') description = translateWeatherDescription(description);
        }
    }

    const quote = localStorage.getItem('customQuote') || t('customQuote');
    let btc = '', eth = '';
    if (cryptoDataFromServer) {
        if (cryptoDataFromServer.bitcoin && cryptoDataFromServer.bitcoin.usd !== undefined) btc = '$' + cryptoDataFromServer.bitcoin.usd.toFixed(2);
        if (cryptoDataFromServer.ethereum && cryptoDataFromServer.ethereum.usd !== undefined) eth = '$' + cryptoDataFromServer.ethereum.usd.toFixed(2);
    }
    let usd = '', eur = '';
    if (currencyDataFromServer && currencyDataFromServer.currencies) {
        if (currencyDataFromServer.currencies.USD) usd = currencyDataFromServer.currencies.USD.value.toFixed(4) + ' ₽';
        if (currencyDataFromServer.currencies.EUR) eur = currencyDataFromServer.currencies.EUR.value.toFixed(4) + ' ₽';
    }

    return {
        time: timeStr, date: dateStr, weekday: weekday, day: day, month: month, year: year,
        temp: temp, city: city, description: description, icon: weatherIcon,
        feelsLike: feelsLike, humidity: humidity, pressure: pressure, wind: wind,
        quote: quote, btc: btc, eth: eth, usd: usd, eur: eur
    };
}

function applyPlaceholders(html, values) {
    let out = html;
    Object.keys(values).forEach(function(k) {
        const re = new RegExp('\\$' + k + '\\b', 'g');
        out = out.replace(re, values[k]);
    });
    return out;
}

function renderHtmlTemplate(widget, key, template) {
    const withFormat = convertFormatTags(template);
    const values = getPlaceholderValues(key);
    let replaced = applyPlaceholders(withFormat, values);

    replaced = replaced.replace(/^(\s*<div)\s+style="[^"]*"/i, '$1');

    widget.innerHTML = replaced;
    widget.style.whiteSpace = 'normal';
    widget.style.lineHeight = '1.4';
    widget.style.textAlign = 'left';
    widget.style.display = 'inline-block';

    const data = widgetData[key] || {};
    const setStyle = (prop, val) => {
        if (val) widget.style.setProperty(prop, val, 'important');
        else widget.style.removeProperty(prop);
    };

    setStyle('font-family', data.fontFamily);
    setStyle('font-size', data.fontSize);
    setStyle('font-weight', data.fontWeight);
    setStyle('font-style', data.fontStyle);
    setStyle('text-decoration', data.textDecoration);

    if (currentTheme === 'dark') setStyle('color', data.colorDark);
    else setStyle('color', data.colorLight);

    if (data.backgroundColor) {
        setStyle('background-color', data.backgroundColor);
        setStyle('padding', '4px 8px');
        setStyle('border-radius', '8px');
    } else {
        setStyle('background-color', '');
        setStyle('padding', '');
        setStyle('border-radius', '');
    }
}

// time / date
function updateTimeAndDate() {
    document.querySelectorAll('[data-widget^="clock-"], [data-widget="time"]').forEach(function(w) {
        const key = w.dataset.widget;
        if (widgetData[key] && widgetData[key].htmlTemplate) {
            renderHtmlTemplate(w, key, widgetData[key].htmlTemplate);
            return;
        }
        const now = widgetDate(key);
        let wh = now.getHours();
        const wm = now.getMinutes().toString().padStart(2, '0');
        const ws = now.getSeconds().toString().padStart(2, '0');
        if (!widgetData[key] || !widgetData[key].format24) {
            const ampm = wh >= 12 ? 'PM' : 'AM';
            wh = wh % 12 || 12;
            w.textContent = wh + ':' + wm + ':' + ws + ' ' + ampm;
        } else {
            w.textContent = wh.toString().padStart(2, '0') + ':' + wm + ':' + ws;
        }
    });
    document.querySelectorAll('[data-widget^="calendar-"], [data-widget="date"]').forEach(function(w) {
        const key = w.dataset.widget;
        if (widgetData[key] && widgetData[key].htmlTemplate) {
            renderHtmlTemplate(w, key, widgetData[key].htmlTemplate);
            return;
        }
        const now = widgetDate(key);
        const format = widgetData[key] && widgetData[key].format ? widgetData[key].format : 'DD.MM.YYYY';
        w.textContent = formatDate(now, format);
    });
}

function formatDate(date, format) {
    const locale = currentLanguage === 'ru' ? 'ru-RU' : 'en-US';
    const opts = {
        'MM/DD/YY':   { month: '2-digit', day: '2-digit', year: '2-digit' },
        'DD.MM.YYYY': { day: '2-digit', month: '2-digit', year: 'numeric' },
        'long':       { day: 'numeric', month: 'long', year: 'numeric' },
        'full':       { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }
    }[format] || { day: '2-digit', month: '2-digit', year: 'numeric' };
    return date.toLocaleDateString(locale, opts);
}

// weather
function mapWeatherIcon(code) {
    if (!code) return 'fa-cloud';
    if (code.startsWith('01')) return 'fa-sun';
    if (code.startsWith('02')) return 'fa-cloud-sun';
    if (code.startsWith('03') || code.startsWith('04')) return 'fa-cloud';
    if (code.startsWith('09') || code.startsWith('10')) return 'fa-cloud-rain';
    if (code.startsWith('11')) return 'fa-bolt';
    if (code.startsWith('13')) return 'fa-snowflake';
    if (code.startsWith('50')) return 'fa-smog';
    return 'fa-cloud';
}

function convertTemp(temp, fromUnits, toUnits) {
    if (fromUnits === toUnits) return temp;
    if (toUnits === 'imperial') return (temp * 9 / 5) + 32;
    return (temp - 32) * 5 / 9;
}

function renderWeatherWidget(widget, key, weatherData) {
    if (widgetData[key] && widgetData[key].htmlTemplate) {
        renderHtmlTemplate(widget, key, widgetData[key].htmlTemplate);
        return;
    }
    if (!weatherData || Object.keys(weatherData).length === 0) {
        widget.textContent = t('noData');
        return;
    }
    const settings = widgetData[key] || {};
    const location = settings.location || '';
    const units = settings.units || 'metric';
    const showCity = settings.showCity !== undefined ? settings.showCity : true;
    const showDescription = settings.showDescription !== undefined ? settings.showDescription : true;
    const showTemperature = settings.showTemperature !== undefined ? settings.showTemperature : true;
    const showFeelsLike = settings.showFeelsLike !== undefined ? settings.showFeelsLike : false;
    const showHumidity = settings.showHumidity !== undefined ? settings.showHumidity : false;
    const showPressure = settings.showPressure !== undefined ? settings.showPressure : false;
    const showWind = settings.showWind !== undefined ? settings.showWind : false;
    const showIcon = settings.showIcon !== undefined ? settings.showIcon : true;
    const translateDesc = settings.translateDescription !== undefined ? settings.translateDescription : true;
    const translateCity = settings.translateCity !== undefined ? settings.translateCity : true;
    const format = settings.format || 'compact';
    let targetData = weatherData;
    if (location && weatherData[location]) targetData = weatherData[location];
    else if (!location && Object.keys(weatherData).length > 0) targetData = weatherData[Object.keys(weatherData)[0]];
    else if (location && !weatherData[location]) {
        const keys = Object.keys(weatherData);
        if (keys.length > 0) targetData = weatherData[keys[0]];
    }
    if (!targetData) { widget.textContent = t('noData'); return; }
    const dataUnits = targetData.units || 'metric';
    const temp = convertTemp(targetData.temperature, dataUnits, units);
    const symbol = units === 'metric' ? '°C' : '°F';
    let cityName = targetData.city || '';
    if (translateCity && currentLanguage === 'ru') cityName = translateWeatherCity(cityName);
    let description = targetData.description || '';
    if (translateDesc && currentLanguage === 'ru') description = translateWeatherDescription(description);
    let html = '';
    let parts = [];
    if (format === 'compact') {
        if (showIcon) parts.push('<i class="fas ' + mapWeatherIcon(targetData.icon) + '"></i>');
        if (showTemperature) parts.push(Math.round(temp) + symbol);
        if (showDescription && description) parts.push(description);
        if (showCity && cityName) parts.push(cityName);
        html = parts.join(' ');
    } else if (format === 'full') {
        if (showCity && cityName) parts.push('<div style="font-weight:600;font-size:1.1em;">' + cityName + '</div>');
        let tempLine = '';
        if (showTemperature) tempLine += Math.round(temp) + symbol;
        if (showFeelsLike) {
            const f = convertTemp(targetData.feels_like, dataUnits, units);
            tempLine += ' (' + t('weatherFeelsLike') + ' ' + Math.round(f) + symbol + ')';
        }
        if (tempLine) parts.push('<div>' + tempLine + '</div>');
        if (showDescription && description) parts.push('<div>' + description + '</div>');
        if (showIcon) parts.push('<i class="fas ' + mapWeatherIcon(targetData.icon) + '" style="font-size:1.2rem;"></i>');
        html = parts.join('');
    } else {
        let lines = [];
        if (showIcon) lines.push('<i class="fas ' + mapWeatherIcon(targetData.icon) + '" style="font-size:1.5rem;"></i>');
        if (showCity && cityName) lines.push('<span style="font-weight:600;">' + cityName + '</span>');
        if (showTemperature) lines.push(Math.round(temp) + symbol);
        if (showFeelsLike) {
            const f = convertTemp(targetData.feels_like, dataUnits, units);
            lines.push(t('weatherFeelsLike') + ' ' + Math.round(f) + symbol);
        }
        if (showDescription && description) lines.push(description);
        if (showHumidity) lines.push(t('weatherHumidity') + ' ' + targetData.humidity + '%');
        if (showPressure) lines.push(t('weatherPressure') + ' ' + targetData.pressure + ' ' + t('weatherHpa'));
        if (showWind) {
            const ws = targetData.wind_speed;
            const wUnit = dataUnits === 'metric' ? t('weatherWindMetric') : t('weatherWindImperial');
            lines.push(t('weatherWind') + ' ' + (ws || 0).toFixed(1) + ' ' + wUnit);
        }
        html = lines.join(' ');
    }
    widget.innerHTML = html;
    widget.style.whiteSpace = format === 'compact' ? 'nowrap' : 'normal';
    widget.style.lineHeight = '1.4';
    widget.style.textAlign = 'left';
    widget.style.display = 'inline-block';
}

function updateWeatherWidgets(weathersData) {
    document.querySelectorAll('[data-widget^="weather-"], [data-widget="weather"]').forEach(function(w) {
        renderWeatherWidget(w, w.dataset.widget, weathersData);
    });
}

// quote / connection / crypto / currency
function updateQuote() {
    const savedQuote = localStorage.getItem('customQuote') || t('customQuote');
    document.querySelectorAll('[data-widget^="quote-"], [data-widget="quote"]').forEach(function(w) {
        const key = w.dataset.widget;
        if (widgetData[key] && widgetData[key].htmlTemplate) {
            renderHtmlTemplate(w, key, widgetData[key].htmlTemplate);
            return;
        }
        const customText = widgetData[key] && widgetData[key].customText;
        w.textContent = customText ? '"' + customText + '"' : '"' + savedQuote + '"';
    });
}

function updateConnectionWidgets(connected) {
    const statusText = connected ? t('connected') : t('disconnected');
    const statusColor = connected ? '#4CAF50' : '#f44336';
    const statusIcon = connected ? 'fa-plug' : 'fa-plug-circle-xmark';
    document.querySelectorAll('[data-widget^="connection-status-"], [data-widget="connection-status"]').forEach(function(w) {
        const key = w.dataset.widget;
        if (widgetData[key] && widgetData[key].htmlTemplate) {
            renderHtmlTemplate(w, key, widgetData[key].htmlTemplate);
            return;
        }
        w.innerHTML = '<i class="fas ' + statusIcon + '" style="color: ' + statusColor + '; margin-right: 8px;"></i> ' + statusText;
    });
}

function updateCryptoWidgets(cryptoData) {
    if (!cryptoData) return;
    const keys = Object.keys(cryptoData);
    if (keys.length === 0) {
        document.querySelectorAll('[data-widget^="crypto-"], [data-widget="crypto"]').forEach(w => w.textContent = t('noData'));
        return;
    }
    let html = '';
    keys.forEach(function(currency, index) {
        const price = cryptoData[currency] && cryptoData[currency].usd;
        if (price !== undefined) {
            if (index > 0) html += '<br>';
            html += '<span style="font-weight: bold;">' + getShortCryptoName(currency) + ':</span> $' + price.toFixed(2);
        }
    });
    document.querySelectorAll('[data-widget^="crypto-"], [data-widget="crypto"]').forEach(function(w) {
        const key = w.dataset.widget;
        if (widgetData[key] && widgetData[key].htmlTemplate) {
            renderHtmlTemplate(w, key, widgetData[key].htmlTemplate);
            return;
        }
        w.innerHTML = html;
        w.style.whiteSpace = 'nowrap';
        w.style.lineHeight = '1.4';
        w.style.textAlign = 'left';
        w.style.display = 'inline-block';
        w.style.letterSpacing = '0.5px';
    });
}

function updateCurrencyWidgets(currencyData) {
    if (!currencyData || !currencyData.currencies) {
        document.querySelectorAll('[data-widget^="currency-"], [data-widget="currency"]').forEach(w => w.textContent = t('noData'));
        return;
    }
    const currencies = currencyData.currencies;
    const codes = Object.keys(currencies);
    if (codes.length === 0) {
        document.querySelectorAll('[data-widget^="currency-"], [data-widget="currency"]').forEach(w => w.textContent = t('noData'));
        return;
    }
    let html = '';
    codes.forEach(function(code, index) {
        const info = currencies[code];
        if (index > 0) html += '<br>';
        if (info.nominal > 1) {
            html += '<span style="font-weight: bold;">' + code + ':</span> ' + info.value.toFixed(4) + ' ₽ (' + t('currencyPerNominal') + ' ' + info.nominal + ')';
        } else {
            html += '<span style="font-weight: bold;">' + code + ':</span> ' + info.value.toFixed(4) + ' ₽';
        }
    });
    document.querySelectorAll('[data-widget^="currency-"], [data-widget="currency"]').forEach(function(w) {
        const key = w.dataset.widget;
        if (widgetData[key] && widgetData[key].htmlTemplate) {
            renderHtmlTemplate(w, key, widgetData[key].htmlTemplate);
            return;
        }
        w.innerHTML = html;
        w.style.whiteSpace = 'nowrap';
        w.style.lineHeight = '1.4';
        w.style.textAlign = 'left';
        w.style.display = 'inline-block';
        w.style.letterSpacing = '0.5px';
    });
}

function getShortCryptoName(fullName) {
    const names = {
        'bitcoin': 'BTC', 'ethereum': 'ETH', 'tether': 'USDT', 'binancecoin': 'BNB',
        'ripple': 'XRP', 'cardano': 'ADA', 'solana': 'SOL', 'dogecoin': 'DOGE',
        'polkadot': 'DOT', 'polygon': 'MATIC'
    };
    return names[fullName] || fullName.toUpperCase();
}

// locations (display only)
function renderLocationsList() {
    const list = document.getElementById('locationsList');
    if (!list) return;
    list.innerHTML = '';
    if (!locationsData || locationsData.length === 0) {
        list.innerHTML = '<div class="no-locations">' + t('noLocations') + '</div>';
        return;
    }
    locationsData.forEach(function(loc) {
        const item = document.createElement('div');
        item.className = 'location-item';
        const info = document.createElement('div');
        info.className = 'location-info';
        const lat = parseFloat(loc.lat);
        const lon = parseFloat(loc.lon);
        info.innerHTML =
            '<span class="location-name">' + loc.name + '</span>' +
            '<span class="location-city">' + loc.city + '</span>' +
            '<span class="location-coords">' +
                (isNaN(lat) ? '?' : lat.toFixed(4)) + ', ' +
                (isNaN(lon) ? '?' : lon.toFixed(4)) +
            '</span>' +
            '<span class="location-units">' + (loc.units || 'metric') + '</span>' +
            '<span class="location-refresh">' + (loc.refresh_rate || 60) + 's</span>';
        item.appendChild(info);
        list.appendChild(item);
    });
}

// weather widget settings in context menu
function createWeatherWidgetSettings(key) {
    const container = document.createElement('div');
    container.className = 'context-menu-item';
    container.style.cssText = 'padding:8px 12px;width:100%;display:block;';
    const locationLabel = document.createElement('div');
    locationLabel.style.cssText = 'display:flex;align-items:center;gap:8px;margin-bottom:8px;';
    locationLabel.innerHTML = '<i class="fas fa-map-marker-alt" style="width:16px;"></i> <span style="font-size:0.85rem;">' + t('weatherLocation') + '</span>';
    container.appendChild(locationLabel);
    const locationSelect = document.createElement('select');
    locationSelect.className = 'weather-location-select';
    const currentLocation = widgetData[key] && widgetData[key].location ? widgetData[key].location : '';
    locationsData.forEach(function(loc) {
        const option = document.createElement('option');
        option.value = loc.name;
        option.textContent = loc.city + ' (' + loc.name + ')';
        if (loc.name === currentLocation) option.selected = true;
        locationSelect.appendChild(option);
    });
    if (locationsData.length === 0) {
        const option = document.createElement('option');
        option.value = '';
        option.textContent = t('noLocations');
        locationSelect.appendChild(option);
    }
    locationSelect.onchange = function() {
        if (!widgetData[key]) widgetData[key] = {};
        widgetData[key].location = this.value;
        localStorage.setItem('widgetData', JSON.stringify(widgetData));
        if (weatherDataFromServer) updateWeatherWidgets(weatherDataFromServer);
    };
    container.appendChild(locationSelect);
    const unitsLabel = document.createElement('div');
    unitsLabel.style.cssText = 'display:flex;align-items:center;gap:8px;margin-top:4px;margin-bottom:4px;';
    unitsLabel.innerHTML = '<i class="fas fa-thermometer-half" style="width:16px;"></i> <span style="font-size:0.85rem;">' + t('toggleUnits') + '</span>';
    container.appendChild(unitsLabel);
    const unitsRow = document.createElement('div');
    unitsRow.style.cssText = 'display:flex;gap:8px;margin-bottom:8px;';
    const uMetric = document.createElement('button');
    uMetric.className = 'weather-units-btn';
    uMetric.textContent = '°C';
    uMetric.style.cssText = 'padding:4px 16px;border-radius:6px;border:1px solid rgba(128,128,128,0.3);background:rgba(255,255,255,0.05);color:inherit;cursor:pointer;';
    const uImp = document.createElement('button');
    uImp.className = 'weather-units-btn';
    uImp.textContent = '°F';
    uImp.style.cssText = uMetric.style.cssText;
    function paintUnits() {
        const cur = (widgetData[key] && widgetData[key].units) || 'metric';
        [uMetric, uImp].forEach(b => {
            b.style.background = 'rgba(255,255,255,0.05)';
            b.style.borderColor = 'rgba(128,128,128,0.3)';
            b.style.color = 'inherit';
        });
        (cur === 'metric' ? uMetric : uImp).style.cssText += ';background:#e67e22;border-color:#e67e22;color:white;';
    }
    uMetric.onclick = function() {
        if (!widgetData[key]) widgetData[key] = {};
        widgetData[key].units = 'metric';
        localStorage.setItem('widgetData', JSON.stringify(widgetData));
        paintUnits();
        if (weatherDataFromServer) updateWeatherWidgets(weatherDataFromServer);
    };
    uImp.onclick = function() {
        if (!widgetData[key]) widgetData[key] = {};
        widgetData[key].units = 'imperial';
        localStorage.setItem('widgetData', JSON.stringify(widgetData));
        paintUnits();
        if (weatherDataFromServer) updateWeatherWidgets(weatherDataFromServer);
    };
    paintUnits();
    unitsRow.appendChild(uMetric);
    unitsRow.appendChild(uImp);
    container.appendChild(unitsRow);
    const formatLabel = document.createElement('div');
    formatLabel.style.cssText = 'display:flex;align-items:center;gap:8px;margin-top:4px;margin-bottom:4px;';
    formatLabel.innerHTML = '<i class="fas fa-layer-group" style="width:16px;"></i> <span style="font-size:0.85rem;">' + t('weatherFormat') + '</span>';
    container.appendChild(formatLabel);
    const formatSelect = document.createElement('select');
    formatSelect.className = 'weather-format-select';
    const currentFormat = widgetData[key] && widgetData[key].format ? widgetData[key].format : 'compact';
    [{ value: 'compact', label: t('weatherFormatCompact') },
     { value: 'full', label: t('weatherFormatFull') },
     { value: 'detailed', label: t('weatherFormatDetailed') }].forEach(function(fmt) {
        const option = document.createElement('option');
        option.value = fmt.value;
        option.textContent = fmt.label;
        if (fmt.value === currentFormat) option.selected = true;
        formatSelect.appendChild(option);
    });
    formatSelect.onchange = function() {
        if (!widgetData[key]) widgetData[key] = {};
        widgetData[key].format = this.value;
        localStorage.setItem('widgetData', JSON.stringify(widgetData));
        if (weatherDataFromServer) updateWeatherWidgets(weatherDataFromServer);
    };
    container.appendChild(formatSelect);
    const showGroup = document.createElement('div');
    showGroup.style.cssText = 'margin:4px 0;padding:6px 8px;background:rgba(255,255,255,0.04);border-radius:8px;';
    const showTitle = document.createElement('div');
    showTitle.style.cssText = 'font-size:0.75rem;opacity:0.6;margin-bottom:4px;text-transform:uppercase;letter-spacing:0.5px;';
    showTitle.innerHTML = '<i class="fas fa-eye"></i> ' + t('weatherShow');
    showGroup.appendChild(showTitle);
    const showOptions = [
        { key: 'showIcon', label: t('weatherShowIcon'), icon: 'fa-image', default: true },
        { key: 'showCity', label: t('weatherShowCity'), icon: 'fa-city', default: true },
        { key: 'showDescription', label: t('weatherShowDescription'), icon: 'fa-cloud', default: true },
        { key: 'showTemperature', label: t('weatherShowTemperature'), icon: 'fa-thermometer-half', default: true },
        { key: 'showFeelsLike', label: t('weatherShowFeelsLike'), icon: 'fa-temperature-high', default: false },
        { key: 'showHumidity', label: t('weatherShowHumidity'), icon: 'fa-droplet', default: false },
        { key: 'showPressure', label: t('weatherShowPressure'), icon: 'fa-gauge-high', default: false },
        { key: 'showWind', label: t('weatherShowWind'), icon: 'fa-wind', default: false }
    ];
    function makeToggleRow(opt) {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:4px 2px;border-radius:4px;cursor:pointer;';
        row.onmouseover = function() { this.style.background = 'rgba(255,255,255,0.05)'; };
        row.onmouseout = function() { this.style.background = 'transparent'; };
        const label = document.createElement('div');
        label.style.cssText = 'display:flex;align-items:center;gap:8px;font-size:0.85rem;flex:1;';
        label.innerHTML = '<i class="fas ' + opt.icon + '" style="width:16px;font-size:0.8rem;"></i> ' + opt.label;
        const toggle = document.createElement('div');
        toggle.style.cssText = 'width:36px;height:20px;background:rgba(255,255,255,0.2);border-radius:10px;position:relative;cursor:pointer;flex-shrink:0;transition:background 0.3s;';
        const dot = document.createElement('div');
        dot.style.cssText = 'width:16px;height:16px;background:white;border-radius:50%;position:absolute;top:2px;left:2px;transition:transform 0.3s;box-shadow:0 1px 3px rgba(0,0,0,0.3);';
        toggle.appendChild(dot);
        function paint() {
            const v = widgetData[key] && widgetData[key][opt.key] !== undefined ? widgetData[key][opt.key] : opt.default;
            if (v) {
                toggle.style.background = '#e67e22';
                dot.style.transform = 'translateX(16px)';
            } else {
                toggle.style.background = 'rgba(255,255,255,0.2)';
                dot.style.transform = 'translateX(2px)';
            }
        }
        paint();
        toggle.onclick = function(e) {
            e.stopPropagation();
            if (!widgetData[key]) widgetData[key] = {};
            const cur = widgetData[key][opt.key] !== undefined ? widgetData[key][opt.key] : opt.default;
            widgetData[key][opt.key] = !cur;
            localStorage.setItem('widgetData', JSON.stringify(widgetData));
            paint();
            if (weatherDataFromServer) updateWeatherWidgets(weatherDataFromServer);
        };
        row.appendChild(label);
        row.appendChild(toggle);
        return row;
    }
    showOptions.forEach(opt => showGroup.appendChild(makeToggleRow(opt)));
    container.appendChild(showGroup);
    const translateGroup = document.createElement('div');
    translateGroup.style.cssText = 'margin:4px 0;padding:6px 8px;background:rgba(255,255,255,0.04);border-radius:8px;';
    const translateTitle = document.createElement('div');
    translateTitle.style.cssText = 'font-size:0.75rem;opacity:0.6;margin-bottom:4px;text-transform:uppercase;letter-spacing:0.5px;';
    translateTitle.innerHTML = '<i class="fas fa-language"></i> ' + t('weatherTranslate');
    translateGroup.appendChild(translateTitle);
    [
        { key: 'translateDescription', label: t('weatherTranslateDescription'), icon: 'fa-comment', default: true },
        { key: 'translateCity', label: t('weatherTranslateCity'), icon: 'fa-city', default: true }
    ].forEach(opt => translateGroup.appendChild(makeToggleRow(opt)));
    container.appendChild(translateGroup);
    return container;
}

// websocket
function logWS(type, data) {
    try {
        console.log('[ws] recv', type, data === undefined ? '' : data);
    } catch (e) {
        console.log('[ws] recv', type, '(unloggable)');
    }
}

function deepGet(obj, path) {
    if (!obj) return undefined;
    const keys = Array.isArray(path) ? path : String(path).split('.');
    let cur = obj;
    for (let i = 0; i < keys.length; i++) {
        if (cur == null) return undefined;
        cur = cur[keys[i]];
    }
    return cur;
}

function deepFind(obj, candidates) {
    if (obj == null) return undefined;
    for (let i = 0; i < candidates.length; i++) {
        const v = deepGet(obj, candidates[i]);
        if (v !== undefined && v !== null) return v;
    }
    return undefined;
}

function normalizeCrypto(data) {
    const src = parseMaybeJSON(data);
    if (!src) return null;
    const out = {};
    if (src.BTC || src.ETH || src.bitcoin || src.ethereum) {
        Object.keys(src).forEach(function(k) {
            const upper = k.toUpperCase();
            const item = src[k];
            if (!item || typeof item !== 'object') return;
            const usd = item.usd !== undefined ? item.usd
                      : item.usdt !== undefined ? item.usdt
                      : item.USDT !== undefined ? item.USDT
                      : item.price !== undefined ? item.price
                      : undefined;
            out[upper === 'BITCOIN' ? 'BTC' : upper === 'ETHEREUM' ? 'ETH' : upper] = { usd: usd };
        });
    } else {
        ['BTC', 'ETH'].forEach(function(code) {
            const v = deepGet(src, code);
            if (v && typeof v === 'object') {
                const usd = v.usd !== undefined ? v.usd : v.usdt;
                if (usd !== undefined) out[code] = { usd: usd };
            } else if (typeof v === 'number') {
                out[code] = { usd: v };
            }
        });
    }
    return out;
}

function normalizeCurrency(data) {
    const src = parseMaybeJSON(data);
    if (!src) return null;
    const currencies = src.currencies || src.rates || src.currencies_rates || src;
    if (!currencies || typeof currencies !== 'object') return null;
    const out = { currencies: {} };
    out.date = src.date || src.timestamp || null;
    out.timestamp = src.timestamp || src.date || null;
    Object.keys(currencies).forEach(function(code) {
        const item = currencies[code];
        if (!item || typeof item !== 'object') {
            if (typeof item === 'number') {
                out.currencies[code] = { char_code: code, nominal: 1, value: item, name: code };
            }
            return;
        }
        const value = item.value !== undefined ? item.value
                    : item.rate !== undefined ? item.rate
                    : item.rub !== undefined ? item.rub
                    : undefined;
        if (value === undefined) return;
        out.currencies[code] = Object.assign({}, item, {
            char_code: item.char_code || code,
            nominal: item.nominal !== undefined ? item.nominal : 1,
            value: value
        });
    });
    return out;
}

function normalizeWeathers(data) {
    const src = parseMaybeJSON(data);
    if (!src) return null;
    if (src.weathers) return normalizeWeathers(src.weathers);
    const out = {};
    const keys = Object.keys(src);
    if (keys.length === 0) return out;
    if (typeof src.temperature === 'number' || typeof src.temp === 'number') {
        const loc = src.location || 'default';
        out[loc] = Object.assign({}, src, {
            location: loc,
            temperature: src.temperature !== undefined ? src.temperature : src.temp,
            feels_like: src.feels_like !== undefined ? src.feels_like : src.temperature
        });
        return out;
    }
    keys.forEach(function(k) {
        const item = src[k];
        if (!item || typeof item !== 'object') return;
        if (item.temperature === undefined && item.temp !== undefined) item.temperature = item.temp;
        if (item.feels_like === undefined && item.feelsLike !== undefined) item.feels_like = item.feelsLike;
        out[k] = item;
    });
    return out;
}

function handleWSMessage(message) {
    message = parseMaybeJSON(message);
    if (!message) return;
    logWS(message.type, message.data);
    switch (message.type) {
        case 'initial_data': {
            let initialData = parseMaybeJSON(message.data);
            if (!initialData) return;
            if (initialData.remote) {
                remoteConfig.enabled = !!initialData.remote.enabled;
                remoteConfig.forceHideSettings = remoteControlEnabled && !!initialData.remote.force_hide_settings;
                remoteConfig.forceTheme = remoteControlEnabled && !!initialData.remote.force_theme;
                remoteConfig.preset = remoteControlEnabled ? (initialData.remote.preset || null) : null;
            }
            if (initialData.weathers) {
                weatherDataFromServer = normalizeWeathers(initialData.weathers);
                updateWeatherWidgets(weatherDataFromServer);
            }
            if (initialData.crypto) {
                cryptoDataFromServer = normalizeCrypto(initialData.crypto);
                updateCryptoWidgets(cryptoDataFromServer);
            }
            if (initialData.currency) {
                currencyDataFromServer = normalizeCurrency(initialData.currency);
                updateCurrencyWidgets(currencyDataFromServer);
            }
            if (initialData.connection) {
                wsConnected = initialData.connection.status === 'connected';
                updateConnectionWidgets(wsConnected);
            }
            if (initialData.locations) {
                locationsData = initialData.locations.locations || initialData.locations.list || [];
                renderLocationsList();
            }
            if (initialData.theme) {
                if (typeof initialData.theme === 'string') serverTheme = initialData.theme;
                else if (initialData.theme.theme) serverTheme = initialData.theme.theme;
                else if (initialData.theme.mode === 'auto') serverTheme = currentTheme;
                if (themeMode === 'server' && serverTheme) applyTheme(serverTheme);
            }
            if (remoteConfig.preset && remoteControlEnabled) {
                applyRemotePreset(remoteConfig.preset);
                return;
            }
            applyRemoteLocks();
            break;
        }
        case 'weathers':
            weatherDataFromServer = normalizeWeathers(message.data);
            if (weatherDataFromServer) updateWeatherWidgets(weatherDataFromServer);
            break;
        case 'crypto':
            cryptoDataFromServer = normalizeCrypto(message.data);
            updateCryptoWidgets(cryptoDataFromServer);
            break;
        case 'currency':
            currencyDataFromServer = normalizeCurrency(message.data);
            updateCurrencyWidgets(currencyDataFromServer);
            break;
        case 'connection': {
            const cd = parseMaybeJSON(message.data);
            if (cd) {
                wsConnected = cd.status === 'connected';
                updateConnectionWidgets(wsConnected);
            }
            break;
        }
        case 'theme': {
            let td = parseMaybeJSON(message.data);
            if (typeof td === 'string') serverTheme = td;
            else if (td && td.theme) serverTheme = td.theme;
            else if (td && td.mode === 'auto') serverTheme = currentTheme;
            if (themeMode === 'server' && serverTheme) applyTheme(serverTheme);
            break;
        }
        case 'locations': {
            const ld = parseMaybeJSON(message.data);
            if (ld) {
                locationsData = ld.locations || [];
                renderLocationsList();
            }
            break;
        }
        case 'remote_preset': {
            if (!remoteControlEnabled) break;
            const rp = parseMaybeJSON(message.data);
            if (rp && rp.preset) applyRemotePreset(rp.preset);
            break;
        }
        case 'pong':
            break;
        default:
            console.log('Unknown message type:', message.type);
    }
}

function sendWSMessage(message) {
    if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(message));
    } else {
        wsQueue.push(message);
    }
}

// widget functionality init
function initializeWidgetFunctionality(widget, key) {
    if (key.startsWith('clock-') || key === 'time') {
        updateTimeAndDate();
    } else if (key.startsWith('calendar-') || key === 'date') {
        updateTimeAndDate();
    } else if (key.startsWith('weather-') || key === 'weather') {
        updateWeatherWidgets(weatherDataFromServer);
    } else if (key.startsWith('quote-') || key === 'quote') {
        updateQuote();
    } else if (key.startsWith('crypto-') || key === 'crypto') {
        if (cryptoDataFromServer) updateCryptoWidgets(cryptoDataFromServer);
    } else if (key.startsWith('currency-') || key === 'currency') {
        if (currencyDataFromServer) updateCurrencyWidgets(currencyDataFromServer);
    } else if (key.startsWith('connection-status-') || key === 'connection-status') {
        updateConnectionWidgets(wsConnected);
    } else if (key.startsWith('custom-value-')) {
        if (widgetData[key] && widgetData[key].htmlTemplate) {
            renderHtmlTemplate(widget, key, widgetData[key].htmlTemplate);
            return;
        }
        const ck = widgetData[key] && widgetData[key].customKey ? widgetData[key].customKey : t('defaultKey');
        const cv = widgetData[key] && widgetData[key].customValue ? widgetData[key].customValue : t('defaultValue');
        widget.textContent = ck + ': ' + cv;
    } else if (key.startsWith('iframe-site-')) {
        widget.innerHTML = '';
        const iframe = document.createElement('iframe');
        iframe.className = 'custom-widget-iframe';
        iframe.src = safeUrl(widgetData[key] && widgetData[key].url ? widgetData[key].url : 'about:blank');
        widget.appendChild(iframe);
        widget.style.width = widgetData[key] && widgetData[key].width ? widgetData[key].width : '300px';
        widget.style.height = widgetData[key] && widgetData[key].height ? widgetData[key].height : '200px';
        if (editMode) {
            widget.style.pointerEvents = 'auto';
            widget.style.position = 'relative';
            if (!widget.querySelector('.edit-overlay')) {
                const overlay = document.createElement('div');
                overlay.className = 'edit-overlay';
                overlay.style.cssText = 'position:absolute;inset:0;z-index:2;background:transparent;';
                widget.appendChild(overlay);
            }
        } else {
            widget.style.pointerEvents = 'auto';
            widget.querySelectorAll('.edit-overlay').forEach(el => el.remove());
        }
    } else if (key.startsWith('custom-code-')) {
        widget.textContent = '';
        widget.innerHTML = '';
        if (widgetData[key] && widgetData[key].code) {
            try {
                const func = new Function('widget', 'widgetData', widgetData[key].code);
                func(widget, widgetData[key]);
            } catch (e) {
                widget.textContent = 'Code error';
            }
        }
    }
}

// render all widgets (used after theme/language/data changes)
function renderAllWidgets() {
    updateTimeAndDate();
    updateQuote();
    updateConnectionWidgets(wsConnected);
    if (weatherDataFromServer) updateWeatherWidgets(weatherDataFromServer);
    if (cryptoDataFromServer) updateCryptoWidgets(cryptoDataFromServer);
    if (currencyDataFromServer) updateCurrencyWidgets(currencyDataFromServer);

    document.querySelectorAll('.widget').forEach(function(w) {
        const key = w.dataset.widget;
        if (widgetData[key] && widgetData[key].htmlTemplate) {
            renderHtmlTemplate(w, key, widgetData[key].htmlTemplate);
        }
    });

    document.querySelectorAll('[data-widget^="custom-value-"]').forEach(function(w) {
        const key = w.dataset.widget;
        initializeWidgetFunctionality(w, key);
    });
}

function clearSelection() {
    selectedWidgets.forEach(function(w) { w.classList.remove('selected'); });
    selectedWidgets.clear();
    if (selectionBox) { selectionBox.remove(); selectionBox = null; }
}

function toggleSelected(widget) {
    if (selectedWidgets.has(widget)) {
        widget.classList.remove('selected');
        selectedWidgets.delete(widget);
    } else {
        widget.classList.add('selected');
        selectedWidgets.add(widget);
    }
}

function deleteSelected() {
    if (selectedWidgets.size === 0) return;
    pushHistory();
    selectedWidgets.forEach(function(w) {
        const key = w.dataset.widget;
        if (key) delete widgetData[key];
        w.remove();
    });
    selectedWidgets.clear();
    localStorage.setItem('widgetData', JSON.stringify(widgetData));
    hideGuides();
    contextMenu.classList.remove('active');
}

function moveSelected(dx, dy) {
    if (selectedWidgets.size === 0) return;
    selectedWidgets.forEach(function(w) {
        const left = parseFloat(w.style.left) || w.getBoundingClientRect().left;
        const top = parseFloat(w.style.top) || w.getBoundingClientRect().top;
        w.style.left = (left + dx) + 'px';
        w.style.top = (top + dy) + 'px';
        w.style.right = 'auto';
        w.style.bottom = 'auto';
        w.style.transform = 'none';
        const key = w.dataset.widget;
        if (key) {
            if (!widgetData[key]) widgetData[key] = {};
            widgetData[key].left = w.style.left;
            widgetData[key].top = w.style.top;
            widgetData[key].right = 'auto';
            widgetData[key].bottom = 'auto';
            widgetData[key].transform = 'none';
        }
    });
    localStorage.setItem('widgetData', JSON.stringify(widgetData));
}

// drag & drop
let dragTarget = null, dragOffsetX = 0, dragOffsetY = 0, isDragging = false;
let raf = null;
let selectedWidgets = new Set();
let selectionBox = null;
let selectionStart = null;
let isBoxSelecting = false;

function endDrag() {
    if (!dragTarget) return;
    localStorage.setItem('widgetData', JSON.stringify(widgetData));
    hideGuides();
    dragTarget.classList.remove('dragging');
    dragTarget = null;
    isDragging = false;
    if (raf) { cancelAnimationFrame(raf); raf = null; }
    if (multiSelectEnabled) clearSelection();
}

function showMultiContextMenu(x, y) {
    const menu = contextMenu;
    menu.innerHTML = '';

    const title = document.createElement('div');
    title.style.cssText = 'padding:8px 12px;font-weight:bold;';
    title.textContent = t('multiSelectCount') + selectedWidgets.size;
    menu.appendChild(title);

    const d1 = document.createElement('div');
    d1.className = 'context-menu-divider';
    menu.appendChild(d1);

    const del = document.createElement('div');
    del.className = 'context-menu-item';
    del.innerHTML = '<i class="fas fa-trash" style="color:#e74c3c;"></i> ' + t('delete');
    del.onclick = function() { deleteSelected(); menu.classList.remove('active'); };
    menu.appendChild(del);

    const clr = document.createElement('div');
    clr.className = 'context-menu-item';
    clr.innerHTML = '<i class="fas fa-times"></i> ' + t('clearSelection');
    clr.onclick = function() { clearSelection(); menu.classList.remove('active'); };
    menu.appendChild(clr);

    menu.classList.add('active');
    const r = menu.getBoundingClientRect();
    menu.style.left = Math.max(10, Math.min(x, window.innerWidth - r.width - 10)) + 'px';
    menu.style.top = Math.max(10, Math.min(y, window.innerHeight - r.height - 10)) + 'px';
}

document.addEventListener('pointerdown', function(e) {
    if (!editMode || (remoteConfig.forceHideSettings && remoteControlEnabled)) return;

    const target = e.target;
    const tag = (target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable) return;
    if (target.closest('.modal-overlay, .input-modal, .context-menu, .fab, #bgModal, #addWidgetModal')) return;

    const widget = target.closest('.widget');

    if (e.button === 0 && !widget && multiSelectEnabled) {
        isBoxSelecting = true;
        selectionStart = { x: e.clientX, y: e.clientY };
        clearSelection();
        selectionBox = document.createElement('div');
        selectionBox.className = 'selection-box';
        document.body.appendChild(selectionBox);
        e.preventDefault();
        return;
    }

    if (!widget) return;

    if (e.button === 0) {
        if (multiSelectEnabled) {
            if (e.shiftKey) {
                toggleSelected(widget);
                e.preventDefault();
                return;
            }
            if (selectedWidgets.size > 0 && !selectedWidgets.has(widget)) {
                clearSelection();
            }
            if (!selectedWidgets.has(widget)) {
                widget.classList.add('selected');
                selectedWidgets.add(widget);
            }
        }
        pushHistory();
        e.preventDefault();
        dragTarget = widget;
        isDragging = false;
        dragTarget.classList.add('dragging');
        const rect = widget.getBoundingClientRect();
        dragOffsetX = e.clientX - rect.left;
        dragOffsetY = e.clientY - rect.top;
        widget.setPointerCapture(e.pointerId);
    } else if (e.button === 2) {
        e.preventDefault();
        if (selectedWidgets.size > 1 && selectedWidgets.has(widget)) {
            showMultiContextMenu(e.clientX, e.clientY);
        } else {
            showContextMenu(e.clientX, e.clientY, widget);
        }
    }
});

document.addEventListener('pointermove', function(e) {
    if (isBoxSelecting && selectionBox && selectionStart) {
        const x = Math.min(e.clientX, selectionStart.x);
        const y = Math.min(e.clientY, selectionStart.y);
        const w = Math.abs(e.clientX - selectionStart.x);
        const h = Math.abs(e.clientY - selectionStart.y);
        selectionBox.style.left = x + 'px';
        selectionBox.style.top = y + 'px';
        selectionBox.style.width = w + 'px';
        selectionBox.style.height = h + 'px';
        return;
    }

    if (!dragTarget) return;
    if (raf) return;
    const dx = e.clientX - dragOffsetX, dy = e.clientY - dragOffsetY;
    raf = requestAnimationFrame(function() {
        raf = null;
        if (!dragTarget) return;
        if (Math.abs(dx - parseFloat(dragTarget.style.left || 0)) > 3 || Math.abs(dy - parseFloat(dragTarget.style.top || 0)) > 3) isDragging = true;
        if (!isDragging) return;

        const groupDrag = multiSelectEnabled && selectedWidgets.size > 1 && selectedWidgets.has(dragTarget);

        const prevLeft = parseFloat(dragTarget.style.left) || 0;
        const prevTop = parseFloat(dragTarget.style.top) || 0;

        dragTarget.style.left = dx + 'px';
        dragTarget.style.top = dy + 'px';
        dragTarget.style.bottom = 'auto';
        dragTarget.style.right = 'auto';
        dragTarget.style.transform = 'none';

        let snappedLeft = dx;
        let snappedTop = dy;

        if (snapEnabled) {
            const guides = findAlignmentGuides(dragTarget);
            showGuides(guides);
            if (guides.vertical.length || guides.horizontal.length) {
                snapToGuides(dragTarget, guides);
                snappedLeft = parseFloat(dragTarget.style.left) || dx;
                snappedTop = parseFloat(dragTarget.style.top) || dy;
            }
        }

        if (groupDrag) {
            const actualDx = snappedLeft - prevLeft;
            const actualDy = snappedTop - prevTop;
            selectedWidgets.forEach(function(w) {
                if (w === dragTarget) return;
                const l = parseFloat(w.style.left) || 0;
                const t = parseFloat(w.style.top) || 0;
                w.style.left = (l + actualDx) + 'px';
                w.style.top = (t + actualDy) + 'px';
                w.style.right = 'auto';
                w.style.bottom = 'auto';
                w.style.transform = 'none';
                const k = w.dataset.widget;
                if (k) {
                    if (!widgetData[k]) widgetData[k] = {};
                    widgetData[k].left = w.style.left;
                    widgetData[k].top = w.style.top;
                    widgetData[k].right = 'auto';
                    widgetData[k].bottom = 'auto';
                    widgetData[k].transform = 'none';
                }
            });
        }

        const key = dragTarget.dataset.widget;
        if (!widgetData[key]) widgetData[key] = {};
        widgetData[key].left = dragTarget.style.left;
        widgetData[key].top = dragTarget.style.top;
        widgetData[key].bottom = 'auto';
        widgetData[key].right = 'auto';
        widgetData[key].transform = 'none';
    });
});

document.addEventListener('pointerup', function(e) {
    if (isBoxSelecting && selectionBox) {
        const boxRect = selectionBox.getBoundingClientRect();
        document.querySelectorAll('.widget').forEach(function(w) {
            const r = w.getBoundingClientRect();
            const intersect = !(r.right < boxRect.left || r.left > boxRect.right || r.bottom < boxRect.top || r.top > boxRect.bottom);
            if (intersect) {
                w.classList.add('selected');
                selectedWidgets.add(w);
            }
        });
        selectionBox.remove();
        selectionBox = null;
        selectionStart = null;
        isBoxSelecting = false;
        return;
    }
    endDrag();
});

document.addEventListener('pointercancel', function() {
    if (selectionBox) { selectionBox.remove(); selectionBox = null; }
    selectionStart = null;
    isBoxSelecting = false;
    endDrag();
});

// context menu
function showContextMenu(x, y, widget) {
    activeWidgetForMenu = widget.dataset.widget;
    buildContextMenu(x, y, widget);
}

function buildContextMenu(x, y, widget) {
    const key = widget.dataset.widget;
    const menu = contextMenu;
    menu.innerHTML = '';

    const title = document.createElement('div');
    title.style.cssText = 'padding:8px 12px;font-weight:bold;';
    title.textContent = key.toUpperCase();
    menu.appendChild(title);

    const d1 = document.createElement('div');
    d1.className = 'context-menu-divider';
    menu.appendChild(d1);

    const resetPos = document.createElement('div');
    resetPos.className = 'context-menu-item';
    resetPos.innerHTML = '<i class="fas fa-undo-alt"></i> ' + t('resetPosition');
    resetPos.onclick = function() { resetWidgetPosition(key); };
    menu.appendChild(resetPos);

    const resetSty = document.createElement('div');
    resetSty.className = 'context-menu-item';
    resetSty.innerHTML = '<i class="fas fa-font"></i> ' + t('resetStyles');
    resetSty.onclick = function() { resetWidgetStyles(key); };
    menu.appendChild(resetSty);

    const resetBg = document.createElement('div');
    resetBg.className = 'context-menu-item';
    resetBg.style.cssText = 'display:flex !important;align-items:center;gap:10px;padding:10px 16px;cursor:pointer;color:#fff;font-size:0.95rem;background:transparent;';
    resetBg.innerHTML = '<i class="fas fa-fill-drip" style="width:20px;text-align:center;"></i> ' + t('resetBg');
    resetBg.onclick = function() {
        if (!widgetData[key]) widgetData[key] = {};
        delete widgetData[key].backgroundColor;
        if (widgetData[key].htmlTemplate) {
            let tpl = widgetData[key].htmlTemplate;
            tpl = tpl.replace(/(<[a-z0-9]+[^>]*?)\s*style="([^"]*)"/gi, function(match, tag, style) {
                const cleaned = style
                    .split(';')
                    .filter(s => s.trim() && !/^\s*(background|background-color|padding|border-radius)\s*:/i.test(s))
                    .join(';');
                return cleaned ? tag + ' style="' + cleaned + '"' : tag;
            });
            widgetData[key].htmlTemplate = tpl;
        }
        localStorage.setItem('widgetData', JSON.stringify(widgetData));
        if (typeof updateWidgetStylesFromData === 'function') updateWidgetStylesFromData();
        if (typeof renderAllWidgets === 'function') renderAllWidgets();
        menu.classList.remove('active');
    };
    menu.appendChild(resetBg);

    const d2 = document.createElement('div');
    d2.className = 'context-menu-divider';
    menu.appendChild(d2);

    if (key === 'time' || key.startsWith('clock-')) {
        const it = document.createElement('div');
        it.className = 'context-menu-item';
        it.innerHTML = '<i class="fas fa-clock"></i> ' + t('toggleFormat');
        it.onclick = function() {
            if (!widgetData[key]) widgetData[key] = {};
            widgetData[key].format24 = !widgetData[key].format24;
            localStorage.setItem('widgetData', JSON.stringify(widgetData));
            updateTimeAndDate();
        };
        menu.appendChild(it);
    } else if (key === 'date' || key.startsWith('calendar-')) {
        const it = document.createElement('div');
        it.className = 'context-menu-item';
        it.innerHTML = '<i class="fas fa-calendar"></i> ' + t('changeDateFormat');
        it.onclick = function() {
            const formats = ['DD.MM.YYYY', 'MM/DD/YY', 'long', 'full'];
            if (!widgetData[key]) widgetData[key] = {};
            const cur = widgetData[key].format || 'DD.MM.YYYY';
            const idx = formats.indexOf(cur);
            widgetData[key].format = formats[(idx + 1) % formats.length];
            localStorage.setItem('widgetData', JSON.stringify(widgetData));
            updateTimeAndDate();
        };
        menu.appendChild(it);
    } else if (key === 'weather' || key.startsWith('weather-')) {
        menu.appendChild(createWeatherWidgetSettings(key));
    } else if (key === 'quote' || key.startsWith('quote-')) {
        const it = document.createElement('div');
        it.className = 'context-menu-item';
        it.innerHTML = '<i class="fas fa-quote-right"></i> ' + t('editQuote');
        it.onclick = function() {
            quoteInput.value = widgetData[key] && widgetData[key].customText ? widgetData[key].customText : '';
            quoteModal.dataset.widgetKey = key;
            quoteModal.classList.add('active');
        };
        menu.appendChild(it);
    } else if (key.startsWith('custom-code')) {
        const it = document.createElement('div');
        it.className = 'context-menu-item';
        it.innerHTML = '<i class="fas fa-code"></i> ' + t('editCode');
        it.onclick = function() {
            codeInput.value = widgetData[key] && widgetData[key].code ? widgetData[key].code : '';
            codeModal.dataset.widgetKey = key;
            codeModal.classList.add('active');
        };
        menu.appendChild(it);
    } else if (key.startsWith('iframe')) {
        const eu = document.createElement('div');
        eu.className = 'context-menu-item';
        eu.innerHTML = '<i class="fas fa-link"></i> ' + t('editUrl');
        eu.onclick = function() {
            currentUrlWidget = key;
            urlInput.value = widgetData[key] && widgetData[key].url ? widgetData[key].url : 'about:blank';
            urlModal.classList.add('active');
        };
        menu.appendChild(eu);
        const cs = document.createElement('div');
        cs.className = 'context-menu-item';
        cs.innerHTML = '<i class="fas fa-expand"></i> ' + t('changeSize');
        cs.onclick = function() {
            currentSizeWidget = key;
            widthInput.value = parseInt(widgetData[key] && widgetData[key].width ? widgetData[key].width : 300);
            heightInput.value = parseInt(widgetData[key] && widgetData[key].height ? widgetData[key].height : 200);
            sizeModal.classList.add('active');
        };
        menu.appendChild(cs);
    } else if (key.startsWith('custom-value')) {
        const it = document.createElement('div');
        it.className = 'context-menu-item';
        it.innerHTML = '<i class="fas fa-edit"></i> ' + t('editCustomValue');
        it.onclick = function() {
            customKeyInput.value = widgetData[key] && widgetData[key].customKey ? widgetData[key].customKey : '';
            customValueInput.value = widgetData[key] && widgetData[key].customValue ? widgetData[key].customValue : '';
            customValueModal.dataset.widgetKey = key;
            customValueModal.classList.add('active');
        };
        menu.appendChild(it);
    }

    if (key === 'time' || key.startsWith('clock-') || key === 'date' || key.startsWith('calendar-')) {
        const dt = document.createElement('div');
        dt.className = 'context-menu-divider';
        menu.appendChild(dt);
        const tc = document.createElement('div');
        tc.className = 'context-menu-item';
        tc.innerHTML = '<i class="fas fa-globe"></i> ' + t('timezoneForWidget') + ': <span style="font-size:0.8rem;">' + t('timezoneHint') + '</span>';
        const ti = document.createElement('input');
        ti.type = 'number';
        ti.min = '-12'; ti.max = '12';
        ti.value = widgetData[key] && widgetData[key].timezone !== undefined ? widgetData[key].timezone : 0;
        ti.style.cssText = 'width:70px;margin-left:10px;';
        ti.onchange = function(ev) {
            ev.stopPropagation();
            if (!widgetData[key]) widgetData[key] = {};
            widgetData[key].timezone = parseInt(ev.target.value) || 0;
            localStorage.setItem('widgetData', JSON.stringify(widgetData));
            updateTimeAndDate();
        };
        tc.appendChild(ti);
        menu.appendChild(tc);
    }

    const d3 = document.createElement('div');
    d3.className = 'context-menu-divider';
    menu.appendChild(d3);
    menu.appendChild(createFontSelector(key));
    menu.appendChild(createSizeInput(key));
    menu.appendChild(createWeightSelector(key));
    menu.appendChild(createStyleToggles(key));
    menu.appendChild(createColorPickers(key));

    const d4 = document.createElement('div');
    d4.className = 'context-menu-divider';
    menu.appendChild(d4);

    const rawEdit = document.createElement('div');
    rawEdit.className = 'context-menu-item';
    rawEdit.innerHTML = '<i class="fas fa-code"></i> ' + t('rawEditTitle');
    rawEdit.onclick = function() { openRawEditor(key); };
    menu.appendChild(rawEdit);

    const cl = document.createElement('div');
    cl.className = 'context-menu-item';
    cl.innerHTML = '<i class="fas fa-clone"></i> ' + t('clone');
    cl.onclick = function() { cloneWidget(key); };
    menu.appendChild(cl);

    const dl = document.createElement('div');
    dl.className = 'context-menu-item';
    dl.innerHTML = '<i class="fas fa-trash" style="color:#e74c3c;"></i> ' + t('delete');
    dl.onclick = function() { deleteWidget(key); };
    menu.appendChild(dl);

    menu.classList.add('active');
    const menuRect = menu.getBoundingClientRect();
    const widgetRect = widget.getBoundingClientRect();
    let menuX = x, menuY = y;

    if (menuX + menuRect.width > window.innerWidth - 10) menuX = window.innerWidth - menuRect.width - 10;
    if (menuX < 10) menuX = 10;

    const overlaps = (menuX < widgetRect.right && menuX + menuRect.width > widgetRect.left &&
                      menuY < widgetRect.bottom && menuY + menuRect.height > widgetRect.top);
    if (overlaps) {
        const pos = [];
        if (widgetRect.right + menuRect.width + 10 < window.innerWidth)
            pos.push({ x: widgetRect.right + 10, y: y, d: Math.abs(widgetRect.right + 10 - x) });
        if (widgetRect.left - menuRect.width - 10 > 0)
            pos.push({ x: widgetRect.left - menuRect.width - 10, y: y, d: Math.abs(widgetRect.left - menuRect.width - 10 - x) });
        if (widgetRect.bottom + menuRect.height + 10 < window.innerHeight)
            pos.push({ x: x, y: widgetRect.bottom + 10, d: Math.abs(widgetRect.bottom + 10 - y) });
        if (widgetRect.top - menuRect.height - 10 > 0)
            pos.push({ x: x, y: widgetRect.top - menuRect.height - 10, d: Math.abs(widgetRect.top - menuRect.height - 10 - y) });
        if (pos.length) {
            pos.sort((a, b) => a.d - b.d);
            menuX = pos[0].x; menuY = pos[0].y;
        }
    }

    if (menuRect.height > window.innerHeight - 20) {
        menuY = 10;
    } else {
        menuY = Math.max(10, Math.min(menuY, window.innerHeight - menuRect.height - 10));
    }
    menuX = Math.max(10, Math.min(menuX, window.innerWidth - menuRect.width - 10));
    menu.style.left = menuX + 'px';
    menu.style.top = menuY + 'px';
}

// context menu building blocks
function createFontSelector(key) {
    const c = document.createElement('div');
    c.className = 'context-menu-item';
    c.innerHTML = '<i class="fas fa-font"></i> ' + t('font') + ': ';
    const nav = document.createElement('div');
    nav.className = 'font-navigation';
    const prev = document.createElement('button');
    prev.className = 'font-nav-btn';
    prev.innerHTML = '<i class="fas fa-chevron-left"></i>';
    const name = document.createElement('span');
    name.className = 'font-name';
    const cur = widgetData[key] && widgetData[key].fontFamily ? widgetData[key].fontFamily : 'Inter';
    name.textContent = cur;
    let idx = fontsList.indexOf(cur);
    if (idx === -1) idx = 0;
    const next = document.createElement('button');
    next.className = 'font-nav-btn';
    next.innerHTML = '<i class="fas fa-chevron-right"></i>';
    prev.onclick = function(e) { e.stopPropagation(); idx = (idx - 1 + fontsList.length) % fontsList.length; name.textContent = fontsList[idx]; saveWidgetData(key, { fontFamily: fontsList[idx] }); };
    next.onclick = function(e) { e.stopPropagation(); idx = (idx + 1) % fontsList.length; name.textContent = fontsList[idx]; saveWidgetData(key, { fontFamily: fontsList[idx] }); };
    nav.appendChild(prev); nav.appendChild(name); nav.appendChild(next);
    c.appendChild(nav);
    return c;
}

function createSizeInput(key) {
    const c = document.createElement('div');
    c.className = 'context-menu-item';
    c.innerHTML = '<i class="fas fa-text-height"></i> ' + t('size') + ': ';
    const slider = document.createElement('input');
    slider.type = 'range'; slider.min = '12'; slider.max = '120';
    const cur = parseFloat(widgetData[key] && widgetData[key].fontSize ? widgetData[key].fontSize : 24);
    slider.value = cur; slider.style.width = '80px';
    const num = document.createElement('input');
    num.type = 'number'; num.min = '12'; num.max = '200'; num.value = cur; num.style.width = '60px';
    slider.oninput = function(e) { num.value = e.target.value; saveWidgetData(key, { fontSize: e.target.value + 'px' }); };
    num.onchange = function(e) { slider.value = e.target.value; saveWidgetData(key, { fontSize: e.target.value + 'px' }); };
    c.appendChild(slider); c.appendChild(num); c.append('px');
    return c;
}

function createWeightSelector(key) {
    const c = document.createElement('div');
    c.className = 'context-menu-item';
    c.innerHTML = '<i class="fas fa-bold"></i> ' + t('weight') + ': ';
    const slider = document.createElement('input');
    slider.type = 'range'; slider.min = '100'; slider.max = '900'; slider.step = '100';
    const cur = widgetData[key] && widgetData[key].fontWeight ? widgetData[key].fontWeight : '400';
    slider.value = cur; slider.style.width = '80px';
    const num = document.createElement('input');
    num.type = 'number'; num.min = '100'; num.max = '900'; num.step = '100'; num.value = cur; num.style.width = '60px';
    slider.oninput = function(e) { num.value = e.target.value; saveWidgetData(key, { fontWeight: e.target.value }); };
    num.onchange = function(e) { slider.value = e.target.value; saveWidgetData(key, { fontWeight: e.target.value }); };
    c.appendChild(slider); c.appendChild(num);
    return c;
}

function createStyleToggles(key) {
    const c = document.createElement('div');
    c.className = 'context-menu-item';
    c.style.gap = '5px';
    c.innerHTML = '<i class="fas fa-italic"></i> ' + t('styles') + ': ';
    const styles = [
        { icon: 'fa-italic', prop: 'fontStyle', val: 'italic' },
        { icon: 'fa-bold', prop: 'fontWeight', val: 'bold' },
        { icon: 'fa-underline', prop: 'textDecoration', val: 'underline' },
        { icon: 'fa-strikethrough', prop: 'textDecoration', val: 'line-through' }
    ];
    styles.forEach(function(st) {
        const btn = document.createElement('button');
        btn.className = 'style-toggle';
        btn.innerHTML = '<i class="fas ' + st.icon + '"></i>';
        if (st.prop === 'fontStyle' && widgetData[key] && widgetData[key].fontStyle === 'italic') btn.classList.add('active');
        if (st.prop === 'fontWeight' && widgetData[key] && widgetData[key].fontWeight === 'bold') btn.classList.add('active');
        if (st.prop === 'textDecoration' && widgetData[key] && widgetData[key].textDecoration === st.val) btn.classList.add('active');
        btn.onclick = function(e) {
            e.stopPropagation();
            if (st.prop === 'fontStyle') {
                const v = widgetData[key] && widgetData[key].fontStyle === 'italic' ? 'normal' : 'italic';
                saveWidgetData(key, { fontStyle: v }); btn.classList.toggle('active');
            } else if (st.prop === 'fontWeight') {
                const v = widgetData[key] && widgetData[key].fontWeight === 'bold' ? '400' : 'bold';
                saveWidgetData(key, { fontWeight: v }); btn.classList.toggle('active');
            } else {
                const v = widgetData[key] && widgetData[key].textDecoration === st.val ? 'none' : st.val;
                saveWidgetData(key, { textDecoration: v }); btn.classList.toggle('active');
            }
        };
        c.appendChild(btn);
    });
    return c;
}

function createColorPickers(key) {
    const c = document.createElement('div');
    c.style.padding = '8px 12px';
    const l = document.createElement('div');
    l.textContent = t('colors');
    l.style.fontSize = '0.85rem';
    c.appendChild(l);
    const row = document.createElement('div');
    row.className = 'color-picker-row';
    const il = document.createElement('input');
    il.type = 'color';
    il.value = widgetData[key] && widgetData[key].colorLight ? widgetData[key].colorLight : '#2c2c2c';
    il.onchange = function(e) { saveWidgetData(key, { colorLight: e.target.value }); };
    const id = document.createElement('input');
    id.type = 'color';
    id.value = widgetData[key] && widgetData[key].colorDark ? widgetData[key].colorDark : '#f5f5f7';
    id.onchange = function(e) { saveWidgetData(key, { colorDark: e.target.value }); };
    row.appendChild(il); row.appendChild(id);
    c.appendChild(row);
    const bg = document.createElement('div');
    bg.className = 'color-picker-row';
    bg.style.marginTop = '6px';
    bg.innerHTML = '<span style="font-size:0.85rem;">' + t('bgColor') + ':</span>';
    const bgc = document.createElement('input');
    bgc.type = 'color';
    bgc.value = widgetData[key] && widgetData[key].backgroundColor ? widgetData[key].backgroundColor : '#ffffff';
    bgc.onchange = function(e) { saveWidgetData(key, { backgroundColor: e.target.value }); };
    bg.appendChild(bgc);
    c.appendChild(bg);
    return c;
}

// raw editor
let rawEditWidgetKey = null;
let rawEditMode = 'json';

function openRawEditor(key) {
    rawEditWidgetKey = key;
    rawEditTitle.textContent = t('rawEditTitle') + ' — ' + key;
    rawEditHint.textContent = t('rawEditHint');
    rawEditError.textContent = '';
    
    const hasHtml = widgetData[key] && widgetData[key].htmlTemplate;
    
    if (hasHtml) {
        setRawEditMode('html');
        rawEditInput.value = hasHtml;
    } else {
        setRawEditMode('json');
        const data = widgetData[key] ? widgetData[key] : {};
        const clone = Object.assign({}, data);
        delete clone.htmlTemplate;
        rawEditInput.value = JSON.stringify(clone, null, 2);
    }
    rawEditModal.classList.add('active');
}

function closeRawEditor() {
    rawEditModal.classList.remove('active');
    rawEditWidgetKey = null;
    rawEditError.textContent = '';
}

function setRawEditMode(mode) {
    rawEditMode = mode;
    rawModeButtons.forEach(function(btn) {
        btn.classList.toggle('active', btn.dataset.rawMode === mode);
    });
    
    if (mode === 'html') {
        rawEditPlaceholders.style.display = 'block';
        let tpl = (rawEditWidgetKey && widgetData[rawEditWidgetKey] && widgetData[rawEditWidgetKey].htmlTemplate) || '';
        
        if (!tpl && rawEditWidgetKey) {
            const key = rawEditWidgetKey;
            const w = document.querySelector('[data-widget="' + key + '"]');
            const data = widgetData[key] || {};
            
            let styleStr = '';
            const p = ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'textDecoration', 'color', 'backgroundColor'];
            
            p.forEach(prop => {
                let val = '';
                if (prop === 'color') {
                    val = currentTheme === 'dark' ? data.colorDark : data.colorLight;
                } else {
                    val = data[prop];
                }
                
                if (!val && w) {
                    const computed = window.getComputedStyle(w);
                    if (prop === 'fontFamily') val = computed.fontFamily.replace(/"/g, "'");
                    else if (prop === 'fontSize') val = computed.fontSize;
                    else if (prop === 'fontWeight') val = computed.fontWeight;
                    else if (prop === 'fontStyle') val = computed.fontStyle;
                    else if (prop === 'color') val = computed.color;
                    else if (prop === 'backgroundColor') val = computed.backgroundColor;
                }
                
                if (val && val !== 'normal' && val !== 'rgba(0, 0, 0, 0)' && val !== 'auto' && val !== 'none') {
                    const cssProp = prop.replace(/([A-Z])/g, "-$1").toLowerCase();
                    styleStr += cssProp + ': ' + val + '; ';
                }
            });

            const styleAttr = styleStr.trim() ? `style="${styleStr.trim()}"` : '';

            if (key.startsWith('weather') || key === 'weather') {
                const format = data.format || 'compact';
                
                if (format === 'compact') {
                    tpl = `<div ${styleAttr}><i class="fas $icon"></i> $temp $description $city</div>`;
                } else if (format === 'full') {
                    tpl = `<div ${styleAttr}>
  <div style="font-weight:600;font-size:1.1em;">$city</div>
  <div>$temp</div>
  <div>$description</div>
  <i class="fas $icon" style="font-size:1.2rem;"></i>
</div>`;
                } else {
                    tpl = `<div ${styleAttr}>
  <i class="fas $icon" style="font-size:1.5rem;"></i>
  <span style="font-weight:600;">$city</span>
  $temp
  $description
</div>`;
                }
            } 
            else if (key.startsWith('clock') || key === 'time') {
                tpl = `<div ${styleAttr}>$time</div>`;
            }
            else if (key.startsWith('calendar') || key === 'date') {
                tpl = `<div ${styleAttr}>$date</div>`;
            }
            else if (key.startsWith('quote') || key === 'quote') {
                tpl = `<div ${styleAttr}>"$quote"</div>`;
            }
            else if (key.startsWith('crypto') || key === 'crypto') {
                tpl = `<div ${styleAttr}>
  <span style="font-weight:bold;">BTC:</span> $btc<br>
  <span style="font-weight:bold;">ETH:</span> $eth
</div>`;
            }
            else if (key.startsWith('currency') || key === 'currency') {
                tpl = `<div ${styleAttr}>
  <span style="font-weight:bold;">USD:</span> $usd<br>
  <span style="font-weight:bold;">EUR:</span> $eur
</div>`;
            }
            else if (w) {
                const clone = w.cloneNode(true);
                clone.querySelectorAll('.edit-overlay').forEach(el => el.remove());
                clone.classList.remove('edit-mode', 'dragging');
                let inner = clone.innerHTML.replace(/></g, '>\n<');
                
                if (w.getAttribute('style')) {
                     tpl = `<div style="${w.getAttribute('style')}">\n${inner}\n</div>`;
                } else {
                     tpl = inner;
                }
            }
        }
        
        rawEditInput.value = tpl;
    } else {
        rawEditPlaceholders.style.display = 'none';
        if (rawEditWidgetKey) {
            const data = widgetData[rawEditWidgetKey] ? widgetData[rawEditWidgetKey] : {};
            const clone = Object.assign({}, data);
            delete clone.htmlTemplate;
            rawEditInput.value = JSON.stringify(clone, null, 2);
        }
    }
    rawEditError.textContent = '';
}

rawModeButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
        setRawEditMode(btn.dataset.rawMode);
    });
});

// paste handler: try parse JSON, else treat as HTML
rawEditInput.addEventListener('paste', function(e) {
    setTimeout(function() {
        const val = rawEditInput.value.trim();
        if (!val) return;
        if (rawEditMode === 'json') {
            try {
                const parsed = JSON.parse(val);
                rawEditInput.value = JSON.stringify(parsed, null, 2);
                rawEditError.textContent = '';
            } catch (err) {
                // Not JSON - looks like HTML, switch mode
                if (val.indexOf('<') !== -1) {
                    setRawEditMode('html');
                    rawEditInput.value = val;
                    rawEditError.textContent = '';
                } else {
                    rawEditError.textContent = t('rawEditInvalidJson') + ': ' + err.message;
                }
            }
        } else {
            // HTML mode: if pasted JSON, switch to JSON mode
            try {
                const parsed = JSON.parse(val);
                if (typeof parsed === 'object' && parsed !== null) {
                    rawEditWidgetKey && (widgetData[rawEditWidgetKey] = Object.assign({}, widgetData[rawEditWidgetKey] || {}, parsed));
                    setRawEditMode('json');
                    rawEditError.textContent = '';
                }
            } catch (err) {
                // keep as HTML
            }
        }
    }, 0);
});

rawEditCancelBtn.addEventListener('click', closeRawEditor);
rawEditModal.addEventListener('click', (e) => { if (e.target === rawEditModal) closeRawEditor(); });

rawEditSaveBtn.addEventListener('click', function() {
    if (!rawEditWidgetKey) return;
    const key = rawEditWidgetKey;
    if (rawEditMode === 'json') {
        let parsed;
        try {
            parsed = JSON.parse(rawEditInput.value || '{}');
        } catch (e) {
            rawEditError.textContent = t('rawEditInvalidJson') + ': ' + e.message;
            return;
        }
        const htmlTpl = widgetData[key] && widgetData[key].htmlTemplate ? widgetData[key].htmlTemplate : undefined;
        widgetData[key] = parsed;
        if (htmlTpl) widgetData[key].htmlTemplate = htmlTpl;
    } else {
        // HTML mode
        if (!widgetData[key]) widgetData[key] = {};
        widgetData[key].htmlTemplate = rawEditInput.value;
    }
    localStorage.setItem('widgetData', JSON.stringify(widgetData));
    updateWidgetStylesFromData();
    const w = document.querySelector('[data-widget="' + key + '"]');
    if (w) initializeWidgetFunctionality(w, key);
    renderAllWidgets();
    closeRawEditor();
});

// modals open/close
function openAddWidgetModal() {
    if (remoteConfig.forceHideSettings && remoteControlEnabled) return;
    renderWidgetGrid();
    addWidgetModal.classList.add('active');
}
function closeAddWidgetModalFunc() { addWidgetModal.classList.remove('active'); }

function renderWidgetGrid() {
    widgetGrid.innerHTML = '';
    const keyMap = {
        'clock': 'clock', 'calendar': 'calendar', 'weather': 'weather',
        'quote': 'quote', 'crypto': 'crypto', 'currency': 'currency',
        'custom-code': 'customCode', 'iframe-site': 'iframeSite',
        'connection-status': 'connectionStatus', 'custom-value': 'customValue'
    };
    widgetTypes.forEach(function(wt) {
        const opt = document.createElement('div');
        opt.className = 'widget-option';
        const name = t('widgetNames')[keyMap[wt.type]] || wt.name;
        opt.innerHTML = '<i class="fas ' + wt.icon + '"></i>' + name;
        opt.onclick = function() {
            if (wt.type === 'custom-value') openCustomValueModal();
            else addNewWidget(wt);
            closeAddWidgetModalFunc();
        };
        widgetGrid.appendChild(opt);
    });
}

function openCustomValueModal() {
    customKeyInput.value = '';
    customValueInput.value = '';
    customValueModal.dataset.widgetKey = '';
    customValueModal.classList.add('active');
}

function addNewWidget(widgetType) {
    widgetCounter++;
    const key = widgetType.type + '-' + widgetCounter;
    const widget = document.createElement('div');
    widget.className = 'widget';
    widget.id = key + '-widget';
    widget.dataset.widget = key;
    widget.textContent = widgetType.content;
    widget.style.left = '50%';
    widget.style.top = '50%';
    widget.style.transform = 'translate(-50%,-50%)';
    widget.style.fontSize = widgetType.defaultSize;
    widget.style.pointerEvents = editMode ? 'auto' : 'none';
    if (editMode) widget.classList.add('edit-mode');
    document.body.appendChild(widget);
    widgetData[key] = {
        left: '50%', top: '50%', transform: 'translate(-50%,-50%)',
        bottom: 'auto', right: 'auto',
        fontSize: widgetType.defaultSize, width: 'auto', height: 'auto'
    };
    if (widgetType.type === 'weather') {
        if (locationsData.length > 0) widgetData[key].location = locationsData[0].name;
        widgetData[key].units = 'metric';
        widgetData[key].format = 'compact';
        widgetData[key].showCity = true;
        widgetData[key].showDescription = true;
        widgetData[key].showTemperature = true;
        widgetData[key].showFeelsLike = false;
        widgetData[key].showHumidity = false;
        widgetData[key].showPressure = false;
        widgetData[key].showWind = false;
        widgetData[key].showIcon = true;
        widgetData[key].translateDescription = true;
        widgetData[key].translateCity = true;
    }
    if (widgetType.type === 'custom-code') widgetData[key].code = '';
    if (widgetType.type === 'iframe-site') {
        widgetData[key].url = 'about:blank';
        widgetData[key].width = '300px';
        widgetData[key].height = '200px';
    }
    if (widgetType.type === 'custom-value') {
        widgetData[key].customKey = t('defaultKey');
        widgetData[key].customValue = t('defaultValue');
        widget.textContent = t('defaultKey') + ': ' + t('defaultValue');
    }
    if (widgetType.type === 'connection-status') {
        widget.textContent = t('defaultConnectionStatus');
        updateConnectionWidgets(wsConnected);
    }
    localStorage.setItem('widgetData', JSON.stringify(widgetData));
    localStorage.setItem('widgetCounter', widgetCounter);
    initializeWidgetFunctionality(widget, key);
    updateWidgetStylesFromData();
    return widget;
}

function restoreDynamicWidgets() {
    const saved = JSON.parse(localStorage.getItem('widgetData')) || {};
    Object.keys(saved).forEach(function(key) {
        if (['time', 'date', 'weather', 'quote', 'crypto', 'connection-status', 'currency'].includes(key)) return;
        if (document.querySelector('[data-widget="' + key + '"]')) return;
        const data = saved[key];
        const widget = document.createElement('div');
        widget.className = 'widget';
        widget.id = key + '-widget';
        widget.dataset.widget = key;
        if (data.left) widget.style.left = data.left;
        if (data.top) widget.style.top = data.top;
        if (data.bottom) widget.style.bottom = data.bottom;
        if (data.right) widget.style.right = data.right;
        if (data.transform) widget.style.transform = data.transform;
        if (data.fontSize) widget.style.fontSize = data.fontSize;
        if (data.fontFamily) widget.style.fontFamily = data.fontFamily;
        if (data.fontWeight) widget.style.fontWeight = data.fontWeight;
        if (data.fontStyle) widget.style.fontStyle = data.fontStyle;
        if (data.textDecoration) widget.style.textDecoration = data.textDecoration;
        if (data.colorLight) widget.style.color = data.colorLight;
        if (data.colorDark) widget.style.color = data.colorDark;
        if (data.backgroundColor) widget.style.backgroundColor = data.backgroundColor;
        if (data.width) widget.style.width = data.width;
        if (data.height) widget.style.height = data.height;
        widget.style.pointerEvents = editMode ? 'auto' : 'none';
        document.body.appendChild(widget);
        initializeWidgetFunctionality(widget, key);
        if (editMode) widget.classList.add('edit-mode');
    });
}

function applyPreset(preset) {
    const widgets = document.querySelectorAll('.widget');
    const presets = {
        center: {
            time:    { left: '50%', top: '12%',  transform: 'translateX(-50%)', bottom: 'auto', right: 'auto' },
            date:    { left: '50%', top: '27%',  transform: 'translateX(-50%)', bottom: 'auto', right: 'auto' },
            weather: { left: '50%', top: '38%',  transform: 'translateX(-50%)', bottom: 'auto', right: 'auto' },
            quote:   { left: '50%', bottom: '12%', transform: 'translateX(-50%)', top: 'auto', right: 'auto' },
            crypto:  { left: '50%', top: '15%',  transform: 'translateX(-50%)', bottom: 'auto', right: 'auto' },
            currency:{ left: '50%', top: '55%',  transform: 'translateX(-50%)', bottom: 'auto', right: 'auto' },
            'connection-status': { left: '20px', bottom: '20px', top: 'auto', right: 'auto', transform: 'none' }
        },
        left: {
            time:    { left: '5%', top: '10%',  transform: 'none', bottom: 'auto', right: 'auto' },
            date:    { left: '5%', top: '25%',  transform: 'none', bottom: 'auto', right: 'auto' },
            weather: { left: '5%', top: '35%',  transform: 'none', bottom: 'auto', right: 'auto' },
            quote:   { left: '5%', bottom: '10%', transform: 'none', top: 'auto', right: 'auto' },
            crypto:  { left: '5%', top: '55%',  transform: 'none', bottom: 'auto', right: 'auto' },
            currency:{ left: '5%', top: '70%',  transform: 'none', bottom: 'auto', right: 'auto' },
            'connection-status': { left: '20px', bottom: '20px', top: 'auto', right: 'auto', transform: 'none' }
        },
        right: {
            time:    { right: '5%', top: '10%', transform: 'none', bottom: 'auto', left: 'auto' },
            date:    { right: '5%', top: '25%', transform: 'none', bottom: 'auto', left: 'auto' },
            weather: { right: '5%', top: '35%', transform: 'none', bottom: 'auto', left: 'auto' },
            quote:   { right: '5%', bottom: '10%', transform: 'none', top: 'auto', left: 'auto' },
            crypto:  { right: '5%', top: '55%', transform: 'none', bottom: 'auto', left: 'auto' },
            currency:{ right: '5%', top: '70%', transform: 'none', bottom: 'auto', left: 'auto' },
            'connection-status': { right: '20px', bottom: '20px', top: 'auto', left: 'auto', transform: 'none' }
        },
        corners: {
            time:    { left: '5%', top: '5%',  transform: 'none', bottom: 'auto', right: 'auto' },
            date:    { right: '5%', top: '5%', transform: 'none', bottom: 'auto', left: 'auto' },
            weather: { left: '5%', bottom: '5%', transform: 'none', top: 'auto', right: 'auto' },
            quote:   { right: '5%', bottom: '5%', transform: 'none', top: 'auto', left: 'auto' },
            crypto:  { left: '50%', top: '50%', transform: 'translate(-50%,-50%)', bottom: 'auto', right: 'auto' },
            currency:{ right: '5%', top: '50%', transform: 'none', bottom: 'auto', left: 'auto' },
            'connection-status': { left: '20px', bottom: '20px', top: 'auto', right: 'auto', transform: 'none' }
        }
    };

    const selected = presets[preset];
    if (!selected) return;
    pushHistory();

    function getWidgetType(k) {
        if (k === 'time' || k.startsWith('clock-')) return 'time';
        if (k === 'date' || k.startsWith('calendar-')) return 'date';
        if (k === 'weather' || k.startsWith('weather-')) return 'weather';
        if (k === 'quote' || k.startsWith('quote-')) return 'quote';
        if (k === 'crypto' || k.startsWith('crypto-')) return 'crypto';
        if (k === 'currency' || k.startsWith('currency-')) return 'currency';
        if (k === 'connection-status' || k.startsWith('connection-status-')) return 'connection-status';
        return null;
    }

    widgets.forEach(function(w) {
        const k = w.dataset.widget;
        const type = getWidgetType(k);
        if (!type) return;
        const pos = selected[type];
        if (!pos) return;

        ['left', 'right', 'top', 'bottom', 'transform'].forEach(prop => {
            w.style[prop] = 'auto';
        });
        Object.keys(pos).forEach(function(prop) {
            w.style[prop] = pos[prop];
        });

        if (!widgetData[k]) widgetData[k] = {};
        Object.assign(widgetData[k], pos);
        if (pos.left)   widgetData[k].right = 'auto';
        if (pos.right)  widgetData[k].left = 'auto';
        if (pos.top)    widgetData[k].bottom = 'auto';
        if (pos.bottom) widgetData[k].top = 'auto';
    });

    localStorage.setItem('widgetData', JSON.stringify(widgetData));
}

// background
function setBackgroundImage(url) {
    bgImageLayer.style.backgroundImage = 'url(' + url + ')';
    bgImageLayer.style.backgroundSize = 'cover';
    bgImageLayer.classList.add('active');
    bgOverlay.classList.add('active');
    localStorage.setItem('bgImage', url);
    if (bgMode !== 'image') applyBgMode('image');
}

function removeBackground() {
    bgImageLayer.classList.remove('active');
    bgImageLayer.style.backgroundImage = '';
    bgOverlay.classList.remove('active');
    localStorage.removeItem('bgImage');
    if (bgMode === 'theme') {
        body.classList.remove('dark-gradient', 'light-gradient');
        if (currentTheme === 'dark') body.classList.add('dark-gradient');
        else body.classList.add('light-gradient');
    }
}

function loadBackground() {
    const saved = localStorage.getItem('bgImage');
    if (saved && bgMode === 'image') {
        if (saved.startsWith('url(') || saved.startsWith('linear-gradient') || saved.startsWith('radial-gradient')) {
            bgImageLayer.style.backgroundImage = saved;
        } else {
            bgImageLayer.style.backgroundImage = 'url(' + saved + ')';
        }
        bgImageLayer.style.backgroundSize = 'cover';
        bgImageLayer.classList.add('active');
        bgOverlay.classList.add('active');
    }
}

// export / import
function exportSettings() {
    const settings = {
        theme: currentTheme,
        themeMode: themeMode,
        lightThemeStart: lightThemeStartTime,
        lightThemeEnd: lightThemeEndTime,
        bgMode: bgMode,
        widgetData: widgetData,
        bgImage: localStorage.getItem('bgImage'),
        customImages: JSON.parse(localStorage.getItem('customImages') || '{}'),
        animationSpeed: animationSpeed,
        snapEnabled: snapEnabled,
        multiSelectEnabled: multiSelectEnabled,
        widgetCounter: widgetCounter,
        disableSystemContextMenu: disableSystemContextMenu,
        hideButtons: hideButtons,
        remoteControlEnabled: remoteControlEnabled,
        language: currentLanguage,
        customQuote: localStorage.getItem('customQuote') || ''
    };
    const blob = new Blob([JSON.stringify(settings, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dashboard-settings.json';
    a.click();
    URL.revokeObjectURL(url);
}

function applyImportedSettings(s) {
    if (s.theme) applyTheme(s.theme);
    if (s.themeMode) { themeMode = s.themeMode; localStorage.setItem('themeMode', themeMode); updateThemeModeButtons(); }
    if (s.lightThemeStart) { lightThemeStartTime = s.lightThemeStart; localStorage.setItem('lightThemeStart', lightThemeStartTime); lightThemeStart.value = lightThemeStartTime; }
    if (s.lightThemeEnd) { lightThemeEndTime = s.lightThemeEnd; localStorage.setItem('lightThemeEnd', lightThemeEndTime); lightThemeEnd.value = lightThemeEndTime; }
    if (s.bgMode) applyBgMode(s.bgMode);
    if (s.widgetData) { widgetData = s.widgetData; localStorage.setItem('widgetData', JSON.stringify(widgetData)); }
    if (s.bgImage) setBackgroundImage(s.bgImage);
    if (s.customImages) { localStorage.setItem('customImages', JSON.stringify(s.customImages)); }
    if (s.animationSpeed !== undefined) setAnimationSpeed(s.animationSpeed);
    if (s.snapEnabled !== undefined) { snapEnabled = s.snapEnabled; localStorage.setItem('snapEnabled', snapEnabled); snapToggle.checked = snapEnabled; }
    if (s.multiSelectEnabled !== undefined) { multiSelectEnabled = s.multiSelectEnabled !== false; localStorage.setItem('multiSelectEnabled', multiSelectEnabled); multiSelectToggle.checked = multiSelectEnabled; }    if (s.widgetCounter) { widgetCounter = s.widgetCounter; localStorage.setItem('widgetCounter', widgetCounter); }
    if (s.disableSystemContextMenu !== undefined) { disableSystemContextMenu = s.disableSystemContextMenu; localStorage.setItem('disableSystemContextMenu', disableSystemContextMenu); disableContextMenuToggle.checked = disableSystemContextMenu; }
    if (s.hideButtons !== undefined) { hideButtons = s.hideButtons; localStorage.setItem('hideButtons', hideButtons); hideButtonsToggle.checked = hideButtons; }
    if (s.remoteControlEnabled !== undefined) { remoteControlEnabled = !!s.remoteControlEnabled; localStorage.setItem('remoteControlEnabled', remoteControlEnabled); remoteControlToggle.checked = remoteControlEnabled; }
    if (s.language) { currentLanguage = s.language; localStorage.setItem('language', currentLanguage); }
    if (s.customQuote) localStorage.setItem('customQuote', s.customQuote);
}

function importSettings(file) {
    const reader = new FileReader();
    reader.onload = async function(e) {
        try {
            const s = JSON.parse(e.target.result);
            applyImportedSettings(s);
            location.reload();
        } catch (err) {
            await showAlert(t('importError'), { type: 'danger', icon: 'fa-exclamation-triangle' });
        }
    };
    reader.readAsText(file);
}

async function resetAll() {
    const ok = await showConfirm(t('confirmReset'), { type: 'danger', title: t('resetTitle') });
    if (ok) {
        localStorage.clear();
        location.reload();
    }
}

// pin
async function hashPin(pin) {
    if (window.crypto && crypto.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(pin));
        return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 0;
    for (let i = 0; i < pin.length; i++) h = (h << 5) - h + pin.charCodeAt(i) | 0;
    return 'fb' + h.toString(16);
}

function openModal() {
    if (remoteConfig.forceHideSettings && remoteControlEnabled) return;
    if (isLocked) { unlockModal.classList.add('active'); return; }
    bgModal.classList.add('active');
}
function closeModal() { bgModal.classList.remove('active'); }

// static backgrounds (only custom, no picsum)
function renderStaticThumbs() {
    staticThumbs.innerHTML = '';
    const custom = JSON.parse(localStorage.getItem('customImages') || '{}');
    const ids = Object.keys(custom);
    if (ids.length === 0) {
        const empty = document.createElement('div');
        empty.style.cssText = 'opacity:0.5;font-size:0.85rem;padding:8px;';
        empty.textContent = t('noSavedBackgrounds');
        staticThumbs.appendChild(empty);
        return;
    }
    ids.forEach(function(id) {
        const wrap = document.createElement('div');
        wrap.style.position = 'relative';
        const th = document.createElement('div');
        th.className = 'bg-thumb';
        const val = custom[id];
        if (val.startsWith('url(') || val.startsWith('linear-gradient') || val.startsWith('radial-gradient')) {
            th.style.backgroundImage = val;
        } else {
            th.style.backgroundImage = 'url(' + val + ')';
        }
        th.onclick = function() {
            if (val.startsWith('linear-gradient') || val.startsWith('radial-gradient')) {
                bgImageLayer.style.backgroundImage = val;
                bgImageLayer.style.backgroundSize = 'cover';
                bgImageLayer.classList.add('active');
                bgOverlay.classList.add('active');
                localStorage.setItem('bgImage', val);
                if (bgMode !== 'image') applyBgMode('image');
            } else {
                setBackgroundImage(val);
            }
        };
        const del = document.createElement('button');
        del.className = 'bg-thumb-del';
        del.innerHTML = '×';
        del.onclick = function(e) {
            e.stopPropagation();
            delete custom[id];
            localStorage.setItem('customImages', JSON.stringify(custom));
            renderStaticThumbs();
        };
        wrap.appendChild(th);
        wrap.appendChild(del);
        staticThumbs.appendChild(wrap);
    });
}

async function handleImageUpload(file) {
    if (!file || !file.type.startsWith('image/')) return;
    if (file.size > 5 * 1024 * 1024) {
        await showAlert(t('fileTooLarge'), { type: 'warning', icon: 'fa-exclamation-triangle' });
        return;
    }
    const reader = new FileReader();
    reader.onload = async function(e) {
        const url = e.target.result;
        try {
            setBackgroundImage(url);
            const custom = JSON.parse(localStorage.getItem('customImages') || '{}');
            custom[Date.now()] = url;
            localStorage.setItem('customImages', JSON.stringify(custom));
            renderStaticThumbs();
            const keys = Object.keys(custom);
            if (keys.length > 20) {
                delete custom[keys[0]];
                localStorage.setItem('customImages', JSON.stringify(custom));
            }
        } catch (err) {
            await showAlert(t('imageSaveFailed'), { type: 'danger', icon: 'fa-exclamation-triangle' });
        }
    };
    reader.readAsDataURL(file);
}

// event listeners
document.getElementById('langRu').addEventListener('click', function() {
    if (remoteConfig.forceTheme && remoteControlEnabled) return;
    applyLanguage('ru');
});
document.getElementById('langEn').addEventListener('click', function() {
    if (remoteConfig.forceTheme && remoteControlEnabled) return;
    applyLanguage('en');
});

bgModeButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
        const mode = btn.dataset.bgMode;
        applyBgMode(mode);
    });
});

editFab.addEventListener('click', function() {
    if (remoteConfig.forceHideSettings && remoteControlEnabled) return;
    enableEditMode(!editMode);
});
settingsFab.addEventListener('click', function() {
    if (remoteConfig.forceHideSettings && remoteControlEnabled) return;
    openModal();
});
addWidgetFab.addEventListener('click', function() {
    if (remoteConfig.forceHideSettings && remoteControlEnabled) return;
    openAddWidgetModal();
});

closeModalBtn.addEventListener('click', closeModal);
bgModal.addEventListener('click', function(e) { if (e.target === bgModal) closeModal(); });
closeAddWidgetModal.addEventListener('click', closeAddWidgetModalFunc);
addWidgetModal.addEventListener('click', function(e) { if (e.target === addWidgetModal) closeAddWidgetModalFunc(); });

themeToggleBtn.addEventListener('click', function() {
    if (remoteConfig.forceTheme && remoteControlEnabled) return;
    applyTheme(currentTheme === 'light' ? 'dark' : 'light');
});
animationSlider.addEventListener('input', function(e) { setAnimationSpeed(parseFloat(e.target.value)); });
animationNumber.addEventListener('change', function(e) { setAnimationSpeed(parseFloat(e.target.value)); });
snapToggle.addEventListener('change', function(e) { snapEnabled = e.target.checked; localStorage.setItem('snapEnabled', snapEnabled); });
const multiSelectToggle = document.getElementById('multiSelectToggle');

multiSelectToggle.addEventListener('change', function(e) {
    multiSelectEnabled = e.target.checked;
    localStorage.setItem('multiSelectEnabled', multiSelectEnabled);
    if (!multiSelectEnabled) clearSelection();
});
disableContextMenuToggle.addEventListener('change', function(e) { disableSystemContextMenu = e.target.checked; localStorage.setItem('disableSystemContextMenu', disableSystemContextMenu); });
hideButtonsToggle.addEventListener('change', function(e) { hideButtons = e.target.checked; localStorage.setItem('hideButtons', hideButtons); updateButtonsVisibility(); });

remoteControlToggle.addEventListener('change', function(e) {
    remoteControlEnabled = e.target.checked;
    localStorage.setItem('remoteControlEnabled', remoteControlEnabled);
    if (!remoteControlEnabled) {
        remoteConfig.forceHideSettings = false;
        remoteConfig.forceTheme = false;
        remoteConfig.preset = null;
        updateButtonsVisibility();
        if (themeToggleBtn) {
            themeToggleBtn.disabled = false;
            themeToggleBtn.style.opacity = '';
            themeToggleBtn.style.cursor = '';
        }
        document.querySelectorAll('.theme-mode-btn').forEach(b => {
            b.disabled = false;
            b.style.opacity = '';
            b.style.cursor = '';
        });
    } else {
        applyRemoteLocks();
    }
});

themeModeButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
        if (remoteConfig.forceTheme && remoteControlEnabled) return;
        themeMode = btn.dataset.themeMode;
        localStorage.setItem('themeMode', themeMode);
        updateThemeModeButtons();
        if (themeMode === 'server' && serverTheme) applyTheme(serverTheme);
        else if (themeMode === 'schedule') checkThemeSchedule();
    });
});

function applyThemeSchedule() {
    if (remoteConfig.forceTheme && remoteControlEnabled) return;
    lightThemeStartTime = lightThemeStart.value;
    lightThemeEndTime = lightThemeEnd.value;
    localStorage.setItem('lightThemeStart', lightThemeStartTime);
    localStorage.setItem('lightThemeEnd', lightThemeEndTime);
    if (themeMode === 'schedule') checkThemeSchedule();
}

lightThemeStart.addEventListener('input', applyThemeSchedule);
lightThemeStart.addEventListener('change', applyThemeSchedule);
lightThemeEnd.addEventListener('input', applyThemeSchedule);
lightThemeEnd.addEventListener('change', applyThemeSchedule);

cancelQuoteBtn.addEventListener('click', function() { quoteModal.classList.remove('active'); });
saveQuoteBtn.addEventListener('click', function() {
    const text = quoteInput.value.trim();
    const key = quoteModal.dataset.widgetKey || 'quote';
    if (text) {
        widgetData[key] = widgetData[key] || {};
        widgetData[key].customText = text;
        localStorage.setItem('widgetData', JSON.stringify(widgetData));
        if (key === 'quote') localStorage.setItem('customQuote', text);
        updateQuote();
    }
    quoteModal.classList.remove('active');
});
quoteModal.addEventListener('click', function(e) { if (e.target === quoteModal) quoteModal.classList.remove('active'); });

randomImageBtn.addEventListener('click', function() {
    const h1 = Math.floor(Math.random() * 360);
    const h2 = (h1 + 40 + Math.floor(Math.random() * 120)) % 360;
    const angle = Math.floor(Math.random() * 360);
    const css = 'linear-gradient(' + angle + 'deg, hsl(' + h1 + ', 60%, 55%), hsl(' + h2 + ', 60%, 35%))';
    bgImageLayer.style.backgroundImage = css;
    bgImageLayer.style.backgroundSize = 'cover';
    bgImageLayer.classList.add('active');
    bgOverlay.classList.add('active');
    localStorage.setItem('bgImage', css);
    // also save to customImages so it appears in static backgrounds
    const custom = JSON.parse(localStorage.getItem('customImages') || '{}');
    custom[Date.now()] = css;
    localStorage.setItem('customImages', JSON.stringify(custom));
    renderStaticThumbs();
    if (bgMode !== 'image') applyBgMode('image');
});
removeBgBtn.addEventListener('click', removeBackground);
dropZone.addEventListener('click', function() { fileInput.click(); });
fileInput.addEventListener('change', function(e) { handleImageUpload(e.target.files[0]); fileInput.value = ''; });
dropZone.addEventListener('dragover', function(e) { e.preventDefault(); dropZone.classList.add('drag-over'); });
dropZone.addEventListener('dragleave', function() { dropZone.classList.remove('drag-over'); });
dropZone.addEventListener('drop', function(e) { e.preventDefault(); dropZone.classList.remove('drag-over'); handleImageUpload(e.dataTransfer.files[0]); });

exportBtn.addEventListener('click', exportSettings);
importBtn.addEventListener('click', function() { importFileInput.click(); });
importFileInput.addEventListener('change', function(e) { importSettings(e.target.files[0]); importFileInput.value = ''; });
resetBtn.addEventListener('click', resetAll);
document.querySelectorAll('.preset-btn').forEach(function(btn) {
    btn.addEventListener('click', function() { applyPreset(btn.dataset.preset); });
});
document.addEventListener('click', function(e) {
    if (!contextMenu.contains(e.target) && !e.target.closest('.context-menu-item')) contextMenu.classList.remove('active');
});
contextMenu.addEventListener('click', function(e) { e.stopPropagation(); });
document.addEventListener('contextmenu', function(e) {
    if (remoteConfig.forceHideSettings && remoteControlEnabled) { e.preventDefault(); return; }
    if (disableSystemContextMenu) e.preventDefault();
    if (editMode && e.target.closest('.widget')) e.preventDefault();
});

setPinBtn.addEventListener('click', function() { pinModal.classList.add('active'); });
cancelPinBtn.addEventListener('click', function() { pinModal.classList.remove('active'); });
savePinBtn.addEventListener('click', async function() {
    const pin = pinInput.value.trim();
    if (pin) {
        pinCode = await hashPin(pin);
        localStorage.setItem('pinCode', pinCode);
        isLocked = true;
        await showAlert(t('pinSet'), { type: 'success', icon: 'fa-check-circle' });
    }
    pinModal.classList.remove('active');
    pinInput.value = '';
});
cancelUnlockBtn.addEventListener('click', function() { unlockModal.classList.remove('active'); });
unlockBtn.addEventListener('click', async function() {
    const h = await hashPin(unlockInput.value);
    if (h === pinCode) {
        isLocked = false;
        unlockModal.classList.remove('active');
        unlockInput.value = '';
        openModal();
    } else {
        await showAlert(t('wrongPassword'), { type: 'danger', icon: 'fa-times-circle' });
    }
});

cancelCodeBtn.addEventListener('click', function() { codeModal.classList.remove('active'); });
saveCodeBtn.addEventListener('click', function() {
    const key = codeModal.dataset.widgetKey;
    const code = codeInput.value;
    if (key) {
        saveWidgetData(key, { code: code });
        const w = document.querySelector('[data-widget="' + key + '"]');
        if (w) {
            w.textContent = '';
            w.innerHTML = '';
            try {
                const func = new Function('widget', 'widgetData', code);
                func(w, widgetData[key]);
            } catch (e) {
                w.textContent = 'Code error';
            }
        }
    }
    codeModal.classList.remove('active');
});

cancelUrlBtn.addEventListener('click', function() { urlModal.classList.remove('active'); });
saveUrlBtn.addEventListener('click', function() {
    const url = urlInput.value.trim();
    if (currentUrlWidget && url) {
        saveWidgetData(currentUrlWidget, { url: url });
        const w = document.querySelector('[data-widget="' + currentUrlWidget + '"]');
        if (w) {
            w.innerHTML = '';
            const iframe = document.createElement('iframe');
            iframe.className = 'custom-widget-iframe';
            iframe.src = safeUrl(url);
            w.appendChild(iframe);
        }
        currentUrlWidget = null;
    }
    urlModal.classList.remove('active');
});

cancelSizeBtn.addEventListener('click', function() { sizeModal.classList.remove('active'); });
saveSizeBtn.addEventListener('click', function() {
    const width = widthInput.value;
    const height = heightInput.value;
    if (currentSizeWidget && width && height) {
        saveWidgetData(currentSizeWidget, { width: width + 'px', height: height + 'px' });
        const w = document.querySelector('[data-widget="' + currentSizeWidget + '"]');
        if (w) { w.style.width = width + 'px'; w.style.height = height + 'px'; }
        currentSizeWidget = null;
    }
    sizeModal.classList.remove('active');
});

cancelCustomValueBtn.addEventListener('click', function() { customValueModal.classList.remove('active'); });
saveCustomValueBtn.addEventListener('click', function() {
    const key = customValueModal.dataset.widgetKey;
    const ck = customKeyInput.value.trim();
    const cv = customValueInput.value.trim();
    if (ck && cv) {
        if (key) {
            saveWidgetData(key, { customKey: ck, customValue: cv });
            const w = document.querySelector('[data-widget="' + key + '"]');
            if (w) {
                if (widgetData[key].htmlTemplate) {
                    renderHtmlTemplate(w, key, widgetData[key].htmlTemplate);
                } else {
                    w.textContent = ck + ': ' + cv;
                }
            }
        } else {
            widgetCounter++;
            const newKey = 'custom-value-' + widgetCounter;
            const widget = document.createElement('div');
            widget.className = 'widget';
            widget.id = newKey + '-widget';
            widget.dataset.widget = newKey;
            widget.textContent = ck + ': ' + cv;
            widget.style.left = '50%';
            widget.style.top = '50%';
            widget.style.transform = 'translate(-50%,-50%)';
            widget.style.fontSize = '1.2rem';
            widget.style.pointerEvents = editMode ? 'auto' : 'none';
            if (editMode) widget.classList.add('edit-mode');
            document.body.appendChild(widget);
            widgetData[newKey] = {
                left: '50%', top: '50%', transform: 'translate(-50%,-50%)',
                bottom: 'auto', right: 'auto', fontSize: '1.2rem',
                customKey: ck, customValue: cv, width: 'auto', height: 'auto'
            };
            localStorage.setItem('widgetData', JSON.stringify(widgetData));
            localStorage.setItem('widgetCounter', widgetCounter);
        }
    }
    customValueModal.classList.remove('active');
    customKeyInput.value = '';
    customValueInput.value = '';
});

// keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active, .input-modal.active').forEach(m => {
            m.classList.remove('active');
        });
        contextMenu.classList.remove('active');
        if (alertResolve) closeAlert(false);
        return;
    }
    if (!editMode) return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) return;

    if ((e.key === 'Delete' || e.key === 'Backspace') && selectedWidgets.size > 0) {
        e.preventDefault();
        deleteSelected();
        return;
    }
    if (e.key === 'Escape' && selectedWidgets.size > 0) {
        clearSelection();
        return;
    }
    const step = e.shiftKey ? 10 : 1;
    if (e.key === 'ArrowLeft') { e.preventDefault(); moveSelected(-step, 0); return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); moveSelected(step, 0); return; }
    if (e.key === 'ArrowUp') { e.preventDefault(); moveSelected(0, -step); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); moveSelected(0, step); return; }

    const ctrl = e.ctrlKey || e.metaKey;
    if (!ctrl) return;
    const key = e.key.toLowerCase();
    if (key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
    } else if (key === 'y' || (key === 'z' && e.shiftKey)) {
        e.preventDefault();
        redo();
    }
});

// triple-click time + triple-click date
let timeClickCount = 0;
let dateClickCount = 0;
let combinedClickTimer = null;

document.addEventListener('click', function(e) {
    if (remoteConfig.forceHideSettings && remoteControlEnabled) return;
    if (!hideButtons) return;
    const widget = e.target.closest('.widget');
    if (!widget) return;
    if (widget.dataset.widget === 'time' || widget.dataset.widget.startsWith('clock-')) {
        timeClickCount++;
        clearTimeout(combinedClickTimer);
        combinedClickTimer = setTimeout(() => { timeClickCount = 0; dateClickCount = 0; }, 10000);
        checkCombinedClicks();
    }
    if (widget.dataset.widget === 'date' || widget.dataset.widget.startsWith('calendar-')) {
        dateClickCount++;
        clearTimeout(combinedClickTimer);
        combinedClickTimer = setTimeout(() => { timeClickCount = 0; dateClickCount = 0; }, 10000);
        checkCombinedClicks();
    }
}, true);

function checkCombinedClicks() {
    if (remoteConfig.forceHideSettings && remoteControlEnabled) return;
    if (timeClickCount >= 3 && dateClickCount >= 3) {
        hideButtons = false;
        localStorage.setItem('hideButtons', hideButtons);
        hideButtonsToggle.checked = hideButtons;
        updateButtonsVisibility();
        timeClickCount = 0;
        dateClickCount = 0;
        clearTimeout(combinedClickTimer);
        openModal();
    }
}

function updateButtonsVisibility() {
    if (remoteConfig.forceHideSettings && remoteControlEnabled) {
        editFab.style.display = 'none';
        settingsFab.style.display = 'none';
        addWidgetFab.style.display = 'none';
        return;
    }
    if (hideButtons) {
        editFab.style.display = 'none';
        settingsFab.style.display = 'none';
        addWidgetFab.style.display = 'none';
        editFab.classList.add('hidden');
        settingsFab.classList.add('hidden');
        addWidgetFab.classList.add('hidden');
        document.querySelectorAll('.widget').forEach(function(w) {
            if (w.dataset.widget === 'time' || w.dataset.widget === 'date' ||
                w.dataset.widget.startsWith('clock-') || w.dataset.widget.startsWith('calendar-') ||
                w.dataset.widget === 'connection-status' || w.dataset.widget.startsWith('connection-status-')) {
                w.style.pointerEvents = 'auto';
                w.style.cursor = 'default';
            }
        });
        let style = document.getElementById('hide-cursor-style');
        if (!style) {
            style = document.createElement('style');
            style.id = 'hide-cursor-style';
            document.head.appendChild(style);
        }
        style.textContent = '.widget{cursor:default !important;}.widget:hover{cursor:default !important;}';
    } else {
        editFab.style.display = 'flex';
        settingsFab.style.display = 'flex';
        addWidgetFab.style.display = editMode ? 'flex' : 'none';
        editFab.classList.remove('hidden');
        settingsFab.classList.remove('hidden');
        addWidgetFab.classList.remove('hidden');
        document.querySelectorAll('.widget').forEach(function(w) {
            const isIframe = w.dataset.widget.startsWith('iframe-site-');
            w.style.pointerEvents = editMode ? 'auto' : (isIframe ? 'auto' : 'none');
            w.style.cursor = editMode ? 'move' : 'default';
        });
        const style = document.getElementById('hide-cursor-style');
        if (style) style.remove();
    }
}

function enableEditMode(enable) {
    editMode = enable;
    if (!enable) { hideGuides(); contextMenu.classList.remove('active'); clearSelection(); }
    document.querySelectorAll('.widget').forEach(function(w) {
        const isIframe = w.dataset.widget.startsWith('iframe-site-');
        w.classList.toggle('edit-mode', editMode);
        w.style.pointerEvents = editMode ? 'auto' : (isIframe ? 'auto' : 'none');
        if (editMode && isIframe && !w.querySelector('.edit-overlay')) {
            const overlay = document.createElement('div');
            overlay.className = 'edit-overlay';
            overlay.style.cssText = 'position:absolute;inset:0;z-index:2;background:transparent;';
            w.appendChild(overlay);
        } else if (!editMode) {
            w.querySelectorAll('.edit-overlay').forEach(el => el.remove());
        }
    });
    addWidgetFab.style.display = editMode && !hideButtons ? 'flex' : 'none';
}

// websocket connect
function connectWebSocket() {
    if (location.hostname.endsWith('github.io')) return;
    // Don't create a new socket if one is already OPEN or CONNECTING
    if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) return;

    const protocol = window.location.protocol === 'https:' ? 'wss://' : 'ws://';
    const wsUrl = protocol + window.location.host + '/ws';

    function scheduleReconnect() {
        if (!wsReconnectTimer) {
            wsReconnectTimer = setTimeout(function() {
                wsReconnectTimer = null;
                connectWebSocket();
            }, 5000);
        }
    }

    try {
        ws = new WebSocket(wsUrl);
        ws.binaryType = 'arraybuffer';

        ws.onopen = function() {
            wsConnected = true;
            updateConnectionWidgets(true);
            if (wsReconnectTimer) { clearTimeout(wsReconnectTimer); wsReconnectTimer = null; }
            wsQueue.forEach(m => ws.send(JSON.stringify(m)));
            wsQueue = [];

            // Client-side JSON ping every 30s so the server sees activity
            if (ws._pingTimer) clearInterval(ws._pingTimer);
            ws._pingTimer = setInterval(function() {
                if (ws && ws.readyState === WebSocket.OPEN) {
                    ws.send(JSON.stringify({ type: 'ping' }));
                }
            }, 30000);
        };

        ws.onmessage = function(event) {
            let message = null;
            try {
                if (typeof event.data === 'string') message = JSON.parse(event.data);
                else if (event.data instanceof ArrayBuffer) message = JSON.parse(new TextDecoder().decode(event.data));
                else if (event.data instanceof Blob) {
                    const reader = new FileReader();
                    reader.onload = function() {
                        try { handleWSMessage(JSON.parse(reader.result)); } catch (e) { console.error(e); }
                    };
                    reader.readAsText(event.data);
                    return;
                }
                if (message) handleWSMessage(message);
            } catch (e) { console.error('WS parse error', e); }
        };

        ws.onclose = function() {
            if (ws && ws._pingTimer) { clearInterval(ws._pingTimer); ws._pingTimer = null; }
            wsConnected = false;
            updateConnectionWidgets(false);
            scheduleReconnect();
        };

        ws.onerror = function(err) {
            console.error('WS error', err);
            // Safety net: force-close so onclose fires and reconnect starts
            try {
                if (ws && ws.readyState !== WebSocket.CLOSED && ws.readyState !== WebSocket.CLOSING) {
                    ws.close();
                } else {
                    scheduleReconnect();
                }
            } catch (e) {
                scheduleReconnect();
            }
        };
    } catch (e) {
        console.error('WS create failed', e);
        scheduleReconnect();
    }
}

async function loadDefaultSettingsIfEmpty() {
    const hasWidgetData = localStorage.getItem('widgetData');
    const hasTheme = localStorage.getItem('theme');
    const hasAnyWidget = document.querySelector('.widget');
    
    if (!hasWidgetData && !hasTheme && !hasAnyWidget) {
        try {
            console.log(t('initLocalStorageEmpty'));
            const response = await fetch('settings.json');
            if (!response.ok) throw new Error('HTTP ' + response.status);
            const defaults = await response.json();
            
            applyImportedSettings(defaults);
            
            resetRuntimeState();
            console.log(t('initSettingsApplied'));
        } catch (err) {
            console.warn(t('initSettingsFailed'), err.message);
        }
    }
}

async function init() {
    await loadDefaultSettingsIfEmpty();
    setAnimationSpeed(animationSpeed);
    applyLanguage(currentLanguage);
    if (themeMode === 'server' && serverTheme) applyTheme(serverTheme);
    else applyTheme(currentTheme);
    applyBgMode(bgMode);
    lightThemeStart.value = lightThemeStartTime;
    lightThemeEnd.value = lightThemeEndTime;
    updateThemeModeButtons();
    updateBgModeButtons();
    restoreDynamicWidgets();
    updateTimeAndDate();
    updateQuote();
    renderStaticThumbs();
    loadBackground();
    snapToggle.checked = snapEnabled;
    multiSelectToggle.checked = multiSelectEnabled;
    disableContextMenuToggle.checked = disableSystemContextMenu;
    hideButtonsToggle.checked = hideButtons;
    remoteControlToggle.checked = remoteControlEnabled;
    updateButtonsVisibility();
    addWidgetFab.style.display = 'none';
    if (pinCode) isLocked = true;
    connectWebSocket();
    document.querySelectorAll('.widget').forEach(function(w) {
        const isIframe = w.dataset.widget.startsWith('iframe-site-');
        w.style.pointerEvents = editMode ? 'auto' : (isIframe ? 'auto' : 'none');
        w.style.cursor = editMode ? 'move' : 'default';
    });
    function clockTick() {
        updateTimeAndDate();
        const now = Date.now();
        const delay = 1000 - (now % 1000);
        setTimeout(clockTick, delay);
    }
    clockTick();
    setInterval(checkThemeSchedule, 60000);
    checkThemeSchedule();
}

init().catch(console.error);
