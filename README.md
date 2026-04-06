# ⛅ Tempest — Weather Dashboard

# ITS A VIBE CODING PROJECT

A modern, glassmorphism-styled weather dashboard built with vanilla HTML, CSS, and JavaScript. No frameworks, no build tools, no API keys required.

**Live Demo:** [tempest.wd5.io](https://tempest.wd5.io)

![License](https://img.shields.io/badge/license-MIT-blue)

## Features

- **Real-time weather** — Current conditions, hourly (24h) and 7-day forecasts
- **Interactive maps** — Weather radar (animated), wind, temperature, and rain maps
- **City search** — Autocomplete-powered city lookup worldwide
- **Geolocation** — Auto-detect user location on first visit
- **Dark/Light themes** — iOS-style glassmorphism design with theme toggle
- **Bilingual** — English and Spanish (EN/ES) with one-click switching
- **Persistent preferences** — City, theme, and language saved to localStorage
- **Responsive** — Works on mobile, tablet, and desktop

## APIs Used

| Service | Purpose | Auth |
|---------|---------|------|
| [Open-Meteo](https://open-meteo.com) | Weather data & geocoding | None (free, open-source) |
| [RainViewer](https://www.rainviewer.com) | Animated weather radar tiles | None (free) |
| [Windy](https://www.windy.com) | Wind, temperature & rain map embeds | None (embed widget) |
| [OpenStreetMap](https://www.openstreetmap.org) | Base map tiles for radar | None |
| [Nominatim](https://nominatim.openstreetmap.org) | Reverse geocoding | None |

## Project Structure

```
tempest/
├── index.html    # Main HTML structure
├── styles.css    # Glassmorphism themes & responsive layout
├── app.js        # All application logic, API calls, i18n
└── README.md
```

## Quick Start

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/tempest.git
   cd tempest
   ```

2. Serve the files with any static web server:
   ```bash
   # Python
   python3 -m http.server 8080

   # Node.js
   npx serve .

   # PHP
   php -S localhost:8080
   ```

3. Open `http://localhost:8080` in your browser.

> **Note:** Opening `index.html` directly as a file (`file://`) won't work due to browser CORS restrictions on API calls. Use a local server.

## Configuration

No configuration needed. The app works out of the box with free, keyless APIs.

Default location (when geolocation is denied): **Zárate, Buenos Aires, Argentina**.

User preferences are stored in `localStorage` under the key `skycast_prefs` and include:
- Selected city (latitude, longitude, name)
- Theme (dark/light)
- Language (en/es)

## Tech Stack

- **Leaflet.js** — Interactive maps for radar overlay
- **Open-Meteo API** — Weather forecasts and city geocoding
- **RainViewer API** — Radar tile layers with animation
- **Windy Embed** — Wind/temp/rain map widgets
- **Vanilla JS** — No frameworks or build step
- **CSS Variables** — Theming with glassmorphism effects
- **Google Fonts (Outfit)** — Typography

## Browser Support

Modern browsers with ES6+ support: Chrome, Firefox, Safari, Edge.

## License

MIT License — free for personal and commercial use.

## Credits

Developed by [WD5 Web Solutions](https://www.wd5.com.ar/)

Weather data by [Open-Meteo](https://open-meteo.com) (CC BY 4.0) · Radar by [RainViewer](https://www.rainviewer.com) · Maps by [Windy](https://www.windy.com) & [OpenStreetMap](https://www.openstreetmap.org)
