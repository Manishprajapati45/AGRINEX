# AgriFlow — Smart Farming & Irrigation App Template

A responsive, zero-dependency farming and irrigation dashboard template built with clean HTML, CSS, and vanilla JavaScript. Designed to work immediately as a desktop web dashboard or mobile app layout (with bottom tab navigation).

## Features Included

- **Overview Dashboard**: Soil moisture KPI, daily water usage vs budget chart (SVG), weather snapshot, active valve counter, upcoming schedules, and smart advisory banner.
- **Irrigation Control**: Manual Start/Stop valve controls with live countdown timers, moisture simulation, per-zone duration selector, adjustable target moisture thresholds, **Irrigate Low Zones**, and **Emergency Stop All**.
- **Watering Schedules**: Create, toggle, and delete automated schedules by zone, time, duration, and repeat days.
- **Crops & Fields**: Manage crop records with growth stages, soil types, moisture bands, planting/harvest dates, and health filters.
- **Weather & Alerts**: 7-day forecast strip and sensor threshold alerts with acknowledge/clear controls.
- **Farm Settings**: Switch units (`°C/°F`, `L/gal`, `ha/ac`), update farm profile & daily water budget, and persist everything in `localStorage`.

## Quick Start

Open `index.html` directly in your browser, or serve the folder locally:

```bash
cd agriflow-template
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Project Structure

- `index.html` — Responsive app shell, sidebar + mobile bottom navigation, modal & toast containers
- `styles.css` — Earthy agricultural theme, design tokens, cards, controls, responsive breakpoints
- `app.js` — Client-side state (`localStorage`), mock sensor simulation, SVG chart, and all views/modals

## Connecting Real Sensors & APIs

All demo data lives in `DEFAULT_STATE` inside `app.js`:

1. **Telemetry / Database**: Replace `loadState()` and `saveState()` with REST, Firebase Firestore, or Supabase calls.
2. **Valve Hardware**: Update `toggleZone()` to publish MQTT messages or call your ESP32 / LoRaWAN gateway webhook.
3. **Weather Data**: Populate `state.forecast` from OpenWeatherMap or Tomorrow.io to power real rain-skip rules.
