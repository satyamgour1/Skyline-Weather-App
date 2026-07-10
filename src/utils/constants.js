export const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export const BASE_URL = "https://api.openweathermap.org/data/2.5";
export const DEFAULT_CITY = "New Delhi";

export const RECENT_CITIES_KEY = "skyline:recentCities";
export const THEME_KEY = "skyline:theme";
export const UNITS_KEY = "skyline:units";

export const MAX_RECENT_CITIES = 8;

// AQI scale per OpenWeather's Air Pollution API (1-5)
export const AQI_LABELS = {
  1: { label: "Good", color: "#4ADE80" },
  2: { label: "Fair", color: "#A3E635" },
  3: { label: "Moderate", color: "#FACC15" },
  4: { label: "Poor", color: "#FB923C" },
  5: { label: "Very Poor", color: "#F87171" },
};
console.log("Weather API Key:", API_KEY);
// Maps OpenWeather's "main" condition to one of our background families
export const SKY_FAMILY = {
  Clear: "clear",
  Clouds: "clouds",
  Rain: "rain",
  Drizzle: "rain",
  Thunderstorm: "thunderstorm",
  Snow: "snow",
  Mist: "mist",
  Fog: "mist",
  Haze: "mist",
  Smoke: "mist",
  Dust: "mist",
  Sand: "mist",
};
