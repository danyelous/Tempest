/* ============================================
   Tempest — Weather Dashboard App
   ============================================ */

// ──── i18n ────
const i18n = {
    en: {
        searchPlaceholder: 'Search city...',
        loading: 'Loading weather data...',
        hourlyForecast: 'Hourly Forecast',
        dailyForecast: '7-Day Forecast',
        weatherMaps: 'Weather Maps',
        radar: 'Radar',
        windMap: 'Wind',
        tempMap: 'Temperature',
        rainMap: 'Rain',
        humidity: 'Humidity',
        wind: 'Wind',
        precip: 'Precip.',
        feelsLike: 'Feels like',
        poweredBy: 'Powered by',
        developedBy: 'Developed by',
        now: 'Now',
        today: 'Today',
        mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun',
    },
    es: {
        searchPlaceholder: 'Buscar ciudad...',
        loading: 'Cargando datos del clima...',
        hourlyForecast: 'Pronóstico por Hora',
        dailyForecast: 'Pronóstico 7 Días',
        weatherMaps: 'Mapas Meteorológicos',
        radar: 'Radar',
        windMap: 'Viento',
        tempMap: 'Temperatura',
        rainMap: 'Lluvia',
        humidity: 'Humedad',
        wind: 'Viento',
        precip: 'Precip.',
        feelsLike: 'Sensación',
        poweredBy: 'Desarrollado con',
        developedBy: 'Desarrollado por',
        now: 'Ahora',
        today: 'Hoy',
        mon: 'Lun', tue: 'Mar', wed: 'Mié', thu: 'Jue', fri: 'Vie', sat: 'Sáb', sun: 'Dom',
    }
};

// ──── WMO Weather Codes ────
const wmoCodes = {
    0: { icon: '☀️', en: 'Clear sky', es: 'Cielo despejado' },
    1: { icon: '🌤️', en: 'Mainly clear', es: 'Mayormente despejado' },
    2: { icon: '⛅', en: 'Partly cloudy', es: 'Parcialmente nublado' },
    3: { icon: '☁️', en: 'Overcast', es: 'Nublado' },
    45: { icon: '🌫️', en: 'Foggy', es: 'Niebla' },
    48: { icon: '🌫️', en: 'Rime fog', es: 'Niebla helada' },
    51: { icon: '🌦️', en: 'Light drizzle', es: 'Llovizna ligera' },
    53: { icon: '🌦️', en: 'Moderate drizzle', es: 'Llovizna moderada' },
    55: { icon: '🌧️', en: 'Dense drizzle', es: 'Llovizna intensa' },
    56: { icon: '🌧️', en: 'Freezing drizzle', es: 'Llovizna helada' },
    57: { icon: '🌧️', en: 'Dense freezing drizzle', es: 'Llovizna helada intensa' },
    61: { icon: '🌧️', en: 'Slight rain', es: 'Lluvia ligera' },
    63: { icon: '🌧️', en: 'Moderate rain', es: 'Lluvia moderada' },
    65: { icon: '🌧️', en: 'Heavy rain', es: 'Lluvia intensa' },
    66: { icon: '🌨️', en: 'Freezing rain', es: 'Lluvia helada' },
    67: { icon: '🌨️', en: 'Heavy freezing rain', es: 'Lluvia helada intensa' },
    71: { icon: '❄️', en: 'Slight snow', es: 'Nevada ligera' },
    73: { icon: '❄️', en: 'Moderate snow', es: 'Nevada moderada' },
    75: { icon: '❄️', en: 'Heavy snow', es: 'Nevada intensa' },
    77: { icon: '🌨️', en: 'Snow grains', es: 'Granizo fino' },
    80: { icon: '🌦️', en: 'Slight showers', es: 'Chubascos ligeros' },
    81: { icon: '🌧️', en: 'Moderate showers', es: 'Chubascos moderados' },
    82: { icon: '⛈️', en: 'Violent showers', es: 'Chubascos fuertes' },
    85: { icon: '🌨️', en: 'Slight snow showers', es: 'Neviscas ligeras' },
    86: { icon: '🌨️', en: 'Heavy snow showers', es: 'Neviscas intensas' },
    95: { icon: '⛈️', en: 'Thunderstorm', es: 'Tormenta eléctrica' },
    96: { icon: '⛈️', en: 'Thunderstorm w/ hail', es: 'Tormenta con granizo' },
    99: { icon: '⛈️', en: 'Thunderstorm w/ heavy hail', es: 'Tormenta con granizo fuerte' },
};

function getWmo(code) {
    return wmoCodes[code] || { icon: '🌡️', en: 'Unknown', es: 'Desconocido' };
}

// Night icon variants
function getWeatherIcon(code, isDay) {
    const wmo = getWmo(code);
    if (!isDay && code <= 2) {
        return code === 0 ? '🌙' : code === 1 ? '🌙' : '☁️';
    }
    return wmo.icon;
}

// ──── State ────
let state = {
    lang: 'en',
    theme: 'dark',
    lat: -34.098,
    lon: -59.028,
    cityName: 'Zárate',
    weatherData: null,
};

// ──── Preferences (localStorage) ────
function loadPrefs() {
    try {
        const saved = localStorage.getItem('tempest_prefs');
        if (saved) {
            const p = JSON.parse(saved);
            if (p.lang) state.lang = p.lang;
            if (p.theme) state.theme = p.theme;
            if (p.lat != null) state.lat = p.lat;
            if (p.lon != null) state.lon = p.lon;
            if (p.cityName) state.cityName = p.cityName;
        }
    } catch(e) {}
}

function savePrefs() {
    try {
        localStorage.setItem('tempest_prefs', JSON.stringify({
            lang: state.lang,
            theme: state.theme,
            lat: state.lat,
            lon: state.lon,
            cityName: state.cityName,
        }));
    } catch(e) {}
}

// ──── i18n Rendering ────
function applyLang() {
    const t = i18n[state.lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) el.textContent = t[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key]) el.placeholder = t[key];
    });
    document.getElementById('langLabel').textContent = state.lang.toUpperCase();
    document.documentElement.lang = state.lang;
}

// ──── Theme ────
function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
}

// ──── Open-Meteo API ────
async function fetchWeather(lat, lon) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
        `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m` +
        `&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,wind_speed_10m,is_day` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset` +
        `&timezone=auto&forecast_days=7`;

    const res = await fetch(url);
    if (!res.ok) throw new Error('Weather API error');
    return res.json();
}

// ──── Geocoding ────
let searchTimeout;
const searchInput = document.getElementById('citySearch');
const searchResults = document.getElementById('searchResults');

searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    const q = searchInput.value.trim();
    if (q.length < 2) {
        searchResults.classList.remove('show');
        return;
    }
    searchTimeout = setTimeout(() => searchCity(q), 350);
});

searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        searchResults.classList.remove('show');
        searchInput.blur();
    }
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrapper')) {
        searchResults.classList.remove('show');
    }
});

async function searchCity(query) {
    try {
        const lang = state.lang === 'es' ? 'es' : 'en';
        const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=6&language=${lang}&format=json`);
        const data = await res.json();

        searchResults.innerHTML = '';
        if (!data.results || data.results.length === 0) {
            searchResults.classList.remove('show');
            return;
        }

        data.results.forEach(r => {
            const div = document.createElement('div');
            div.className = 'search-result-item';
            div.innerHTML = `${r.name} <small>${r.admin1 || ''}, ${r.country || ''}</small>`;
            div.addEventListener('click', () => {
                state.lat = r.latitude;
                state.lon = r.longitude;
                state.cityName = r.name;
                searchInput.value = '';
                searchResults.classList.remove('show');
                savePrefs();
                loadWeather();
            });
            searchResults.appendChild(div);
        });
        searchResults.classList.add('show');
    } catch(e) {
        console.error('Geocoding error:', e);
    }
}

// ──── Geolocation ────
document.getElementById('geoBtn').addEventListener('click', () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(async (pos) => {
        state.lat = pos.coords.latitude;
        state.lon = pos.coords.longitude;
        // Reverse geocode to get city name
        try {
            const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${state.lat.toFixed(2)},${state.lon.toFixed(2)}&count=1&format=json`);
            const data = await res.json();
            // Fallback: use reverse nominatim
            const nom = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${state.lat}&lon=${state.lon}&format=json&zoom=10`);
            const nomData = await nom.json();
            state.cityName = nomData.address?.city || nomData.address?.town || nomData.address?.village || nomData.name || 'My Location';
        } catch(e) {
            state.cityName = state.lang === 'es' ? 'Mi ubicación' : 'My Location';
        }
        savePrefs();
        loadWeather();
    }, () => {
        // Permission denied — do nothing
    });
});

// ──── Theme Toggle ────
document.getElementById('themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    savePrefs();
    updateWindyFrames(); // Rebuild windy iframes with new theme
});

// ──── Language Toggle ────
document.getElementById('langToggle').addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'es' : 'en';
    applyLang();
    savePrefs();
    renderWeather(); // Re-render text
});

// ──── Render Weather ────
function renderWeather() {
    const d = state.weatherData;
    if (!d) return;

    const t = i18n[state.lang];

    // Current
    document.getElementById('cityName').textContent = state.cityName;
    document.getElementById('currentTemp').textContent = Math.round(d.current.temperature_2m);

    const now = new Date();
    const dateOpts = { weekday: 'long', day: 'numeric', month: 'long' };
    document.getElementById('currentDate').textContent = now.toLocaleDateString(state.lang === 'es' ? 'es-AR' : 'en-US', dateOpts);

    const wmo = getWmo(d.current.weather_code);
    document.getElementById('weatherIcon').textContent = getWeatherIcon(d.current.weather_code, d.current.is_day);
    document.getElementById('weatherDesc').textContent = wmo[state.lang];

    document.getElementById('humidity').textContent = d.current.relative_humidity_2m + '%';
    document.getElementById('windSpeed').textContent = Math.round(d.current.wind_speed_10m) + ' km/h';
    document.getElementById('precipitation').textContent = d.current.precipitation + ' mm';
    document.getElementById('feelsLike').textContent = Math.round(d.current.apparent_temperature) + '°';

    // Hourly (next 24h)
    const hourlyContainer = document.getElementById('hourlyContainer');
    hourlyContainer.innerHTML = '';
    const currentHourIdx = d.hourly.time.findIndex(t => new Date(t) >= now) - 1;
    const startIdx = Math.max(0, currentHourIdx);

    for (let i = startIdx; i < startIdx + 25 && i < d.hourly.time.length; i++) {
        const time = new Date(d.hourly.time[i]);
        const isNow = i === startIdx;
        const card = document.createElement('div');
        card.className = `hourly-card${isNow ? ' now' : ''}`;

        const hour = isNow ? t.now : time.getHours().toString().padStart(2, '0') + ':00';
        const icon = getWeatherIcon(d.hourly.weather_code[i], d.hourly.is_day[i]);
        const temp = Math.round(d.hourly.temperature_2m[i]);
        const precip = d.hourly.precipitation_probability[i];

        card.innerHTML = `
            <div class="hourly-time">${hour}</div>
            <span class="hourly-icon">${icon}</span>
            <div class="hourly-temp">${temp}°</div>
            ${precip > 0 ? `<div class="hourly-precip">💧 ${precip}%</div>` : ''}
        `;
        hourlyContainer.appendChild(card);
    }

    // Daily
    const dailyContainer = document.getElementById('dailyContainer');
    dailyContainer.innerHTML = '';
    const dayNames = [t.sun, t.mon, t.tue, t.wed, t.thu, t.fri, t.sat];

    d.daily.time.forEach((dateStr, i) => {
        const date = new Date(dateStr + 'T12:00:00');
        const card = document.createElement('div');
        card.className = 'daily-card';

        const dayLabel = i === 0 ? t.today : dayNames[date.getDay()];
        const icon = getWmo(d.daily.weather_code[i]).icon;
        const max = Math.round(d.daily.temperature_2m_max[i]);
        const min = Math.round(d.daily.temperature_2m_min[i]);
        const precip = d.daily.precipitation_probability_max[i];

        card.innerHTML = `
            <div class="daily-day">${dayLabel}</div>
            <span class="daily-icon">${icon}</span>
            <div class="daily-temps">
                <span class="daily-max">${max}°</span>
                <span class="daily-min">${min}°</span>
            </div>
            ${precip > 0 ? `<div class="daily-precip">💧 ${precip}%</div>` : ''}
        `;
        dailyContainer.appendChild(card);
    });

    // Apply i18n labels
    applyLang();
}

// ──── Radar Map (RainViewer + Leaflet) ────
let radarMap = null;
let radarFrames = [];
let radarPosition = 0;
let radarAnimTimer = null;
let radarLayer = null;
let radarApiData = null;

function initRadarMap(lat, lon) {
    if (radarMap) {
        radarMap.setView([lat, lon], 7);
    } else {
        radarMap = L.map('radarMap', { maxZoom: 12, zoomControl: true }).setView([lat, lon], 7);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap'
        }).addTo(radarMap);

        // Fix Leaflet rendering in hidden container
        setTimeout(() => radarMap.invalidateSize(), 300);
    }
    loadRadarData();
}

async function loadRadarData() {
    try {
        const res = await fetch('https://api.rainviewer.com/public/weather-maps.json');
        radarApiData = await res.json();
        radarFrames = radarApiData.radar.past;
        radarPosition = radarFrames.length - 1;
        showRadarFrame(radarPosition);
    } catch(e) {
        console.error('RainViewer error:', e);
    }
}

function showRadarFrame(pos) {
    if (!radarApiData || !radarFrames.length) return;
    radarPosition = ((pos % radarFrames.length) + radarFrames.length) % radarFrames.length;
    const frame = radarFrames[radarPosition];
    const tileSize = 256;
    const tileUrl = `${radarApiData.host}${frame.path}/${tileSize}/{z}/{x}/{y}/2/1_1.png`;

    if (radarLayer) radarMap.removeLayer(radarLayer);
    radarLayer = L.tileLayer(tileUrl, {
        tileSize: tileSize,
        opacity: 0.7,
        zIndex: 10
    }).addTo(radarMap);

    const ts = new Date(frame.time * 1000);
    document.getElementById('radarTimestamp').textContent = ts.toLocaleString(state.lang === 'es' ? 'es-AR' : 'en-US', {
        hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short'
    });
}

document.getElementById('radarPrev').addEventListener('click', () => {
    stopRadarAnim();
    showRadarFrame(radarPosition - 1);
});

document.getElementById('radarNext').addEventListener('click', () => {
    stopRadarAnim();
    showRadarFrame(radarPosition + 1);
});

document.getElementById('radarPlay').addEventListener('click', () => {
    if (radarAnimTimer) {
        stopRadarAnim();
    } else {
        document.getElementById('radarPlay').textContent = '⏸️';
        radarAnimTimer = setInterval(() => {
            showRadarFrame(radarPosition + 1);
        }, 500);
    }
});

function stopRadarAnim() {
    if (radarAnimTimer) {
        clearInterval(radarAnimTimer);
        radarAnimTimer = null;
        document.getElementById('radarPlay').textContent = '▶️';
    }
}

// ──── Windy iFrames ────
function updateWindyFrames() {
    const lat = state.lat.toFixed(3);
    const lon = state.lon.toFixed(3);

    document.getElementById('windyFrame').src =
        `https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=mm&metricTemp=°C&metricWind=km/h&zoom=7&overlay=wind&product=ecmwf&level=surface&lat=${lat}&lon=${lon}&message=true`;

    document.getElementById('tempFrame').src =
        `https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=mm&metricTemp=°C&metricWind=km/h&zoom=7&overlay=temp&product=ecmwf&level=surface&lat=${lat}&lon=${lon}&message=true`;

    document.getElementById('rainFrame').src =
        `https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=mm&metricTemp=°C&metricWind=km/h&zoom=7&overlay=rain&product=ecmwf&level=surface&lat=${lat}&lon=${lon}&message=true`;
}

// ──── Map Tabs ────
document.querySelectorAll('.map-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.map-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.map-view').forEach(v => v.classList.remove('active'));
        tab.classList.add('active');

        const mapId = tab.getAttribute('data-map') + 'Map';
        document.getElementById(mapId).classList.add('active');

        // Show/hide radar controls
        document.getElementById('radarControls').style.display =
            tab.getAttribute('data-map') === 'radar' ? 'flex' : 'none';

        // Fix Leaflet size when shown
        if (tab.getAttribute('data-map') === 'radar' && radarMap) {
            setTimeout(() => radarMap.invalidateSize(), 100);
        }
    });
});

// ──── Main Load ────
async function loadWeather() {
    document.getElementById('loadingState').style.display = 'flex';
    document.getElementById('weatherContent').style.display = 'none';

    try {
        state.weatherData = await fetchWeather(state.lat, state.lon);
        renderWeather();
        initRadarMap(state.lat, state.lon);
        updateWindyFrames();

        document.getElementById('loadingState').style.display = 'none';
        document.getElementById('weatherContent').style.display = 'block';

        // Fix leaflet after display
        setTimeout(() => {
            if (radarMap) radarMap.invalidateSize();
        }, 400);
    } catch(e) {
        console.error('Error loading weather:', e);
        document.getElementById('loadingState').querySelector('p').textContent =
            state.lang === 'es' ? 'Error al cargar datos. Intente de nuevo.' : 'Error loading data. Please try again.';
    }
}

// ──── Init ────
loadPrefs();
applyTheme();
applyLang();

// Try geolocation on first visit (if no saved prefs)
if (!localStorage.getItem('tempest_prefs') && navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (pos) => {
        state.lat = pos.coords.latitude;
        state.lon = pos.coords.longitude;
        try {
            const nom = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${state.lat}&lon=${state.lon}&format=json&zoom=10`);
            const nomData = await nom.json();
            state.cityName = nomData.address?.city || nomData.address?.town || nomData.address?.village || 'My Location';
        } catch(e) {}
        savePrefs();
        loadWeather();
    }, () => {
        // Permission denied, use default
        loadWeather();
    }, { timeout: 5000 });
} else {
    loadWeather();
}
