# Skyline — Weather Dashboard

A glassmorphic weather dashboard built with React, Vite, Tailwind CSS and
Framer Motion, backed by the OpenWeatherMap API. This is a **rebuilt,
production-shaped core** of the original vanilla-JS dashboard — not the
full 60-feature wishlist (see [Scope](#scope--what-was-left-out) below for
why, and how to extend it).

## Features

- **Current conditions** — temperature, feels-like, description, high/low
- **Day Arc** — a live sun-path visualization (sunrise → now → sunset), the
  app's signature element
- **Hourly forecast** — next 24 hours, scrollable, with rain probability
- **Temperature trend chart** — Recharts line chart of the next 24 hours
- **5-day forecast** — aggregated from 3-hour interval data
- **Air quality** — AQI plus PM2.5, PM10, CO, NO₂, SO₂, O₃
- **Today's tip** — a plain-language suggestion generated from current
  conditions (umbrella, layers, heat/wind warnings)
- **Search, geolocation, saved cities** — search any city, use your current
  location, pin favorites, and revisit recent searches (all in
  `localStorage`)
- **Dark / light theme** and **°C / °F** unit toggle, both persisted
- **Dynamic sky backgrounds** that shift with condition and day/night
- Loading skeletons, error states with retry, and a silent 10-minute
  auto-refresh

## Getting started

```bash
npm install
npm run dev
```

The app opens at `http://localhost:5173`.

### API key

A `.env` file is already included with the API key found in your original
`script.js`, moved out of source code and into an environment variable:

```
VITE_WEATHER_API_KEY=your_key_here
```

`.env` is gitignored — if you push this project to a repo, the key stays
out of it. Use `.env.example` as the template for teammates or a fresh
clone. Note that any `VITE_*` variable is bundled into the client-side
build and is visible to anyone who inspects the deployed app — that's true
of this architecture regardless of where the key lives, since all requests
are made directly from the browser to OpenWeatherMap. For a public
production deployment, the safer pattern is a small backend/proxy that
holds the key server-side; that's a larger architectural change than fit
in this rebuild.

### Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

The `dist/` folder is static and can be deployed to Vercel, Netlify,
Cloudflare Pages, or any static host. Set `VITE_WEATHER_API_KEY` in that
host's environment variable settings.

## Project structure

```
src/
  components/
    layout/     Header, SearchBar, Footer
    weather/    CurrentWeather, DayArc, HourlyForecast, TemperatureChart,
                DailyForecast, AirQuality, LifestyleTip
    common/     Loader, ErrorState, ThemeToggle, UnitToggle, CityChips,
                WeatherBackground
  context/      AppContext (theme + units, persisted)
  hooks/        useWeather, useGeolocation, useLocalStorage
  services/     weatherApi.js (axios instance, retry logic, error mapping)
  utils/        constants.js, helpers.js
```

## Scope — what was left out

The original feature list (60+ items including PWA/offline support, i18n,
voice search, an AI weather summary, live weather radar/maps, drag-and-drop
dashboard widgets, email/SMS alerts, user auth, and historical/climate
data) would be a multi-week, multi-service build — several of those need
paid API tiers (OpenWeatherMap's One Call 3.0 for alerts/UV, a maps
tile provider, an SMS/email provider, an LLM for summaries) or backend
infrastructure this static frontend doesn't have.

What's here is a complete, working core that covers the features people
actually use a weather app for every day. Reasonable next additions, in
rough order of effort:

1. **UV index & weather alerts** — swap to OpenWeatherMap's One Call 3.0
   endpoint (paid tier)
2. **PWA/offline** — add `vite-plugin-pwa` and a service worker for
   last-known-weather caching
3. **City autocomplete** — wire up OpenWeatherMap's Geocoding API in
   `SearchBar`
4. **Weather map layers** — embed OpenWeatherMap's tile layers (rain,
   clouds, wind) with Leaflet or MapLibre
5. **i18n** — `react-i18next` with the existing copy extracted into locale
   files

## Tech stack

React 18 · Vite 5 · Tailwind CSS 3 · Framer Motion · Recharts · Axios ·
React Icons
