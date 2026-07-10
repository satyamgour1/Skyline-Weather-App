import axios from "axios";
import { API_KEY, BASE_URL } from "../utils/constants";

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

/**
 * Wrap a request-returning function with a small retry budget.
 * Retries on network errors / 5xx only — a 404 (city not found) fails fast.
 */
async function withRetry(requestFn, retries = 2) {
  let lastError;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await requestFn();
    } catch (error) {
      lastError = error;
      const status = error.response?.status;
      const retryable = !status || status >= 500;
      if (!retryable || attempt === retries) break;
      await new Promise((resolve) => setTimeout(resolve, 400 * (attempt + 1)));
    }
  }

  throw normalizeError(lastError);
}

function normalizeError(error) {
  if (!error.response) {
    return new Error("Network error — check your connection and try again.");
  }
  if (error.response.status === 404) {
    return new Error("We couldn't find that city. Check the spelling and try again.");
  }
  if (error.response.status === 401) {
    return new Error("Invalid or missing API key. Check your .env file.");
  }
  return new Error("Something went wrong fetching weather data. Please try again.");
}

function guardKey() {
  if (!API_KEY) {
    throw new Error(
      "Missing VITE_WEATHER_API_KEY — add your OpenWeatherMap key to a .env file."
    );
  }
}

export function getCurrentWeatherByCity(city, units = "metric") {
  guardKey();
  return withRetry(async () => {
    const { data } = await client.get("/weather", {
      params: { q: city, appid: API_KEY, units },
    });
    return data;
  });
}

export function getCurrentWeatherByCoords(lat, lon, units = "metric") {
  guardKey();
  return withRetry(async () => {
    const { data } = await client.get("/weather", {
      params: { lat, lon, appid: API_KEY, units },
    });
    return data;
  });
}

export function getForecastByCity(city, units = "metric") {
  guardKey();
  return withRetry(async () => {
    const { data } = await client.get("/forecast", {
      params: { q: city, appid: API_KEY, units },
    });
    return data;
  });
}

export function getForecastByCoords(lat, lon, units = "metric") {
  guardKey();
  return withRetry(async () => {
    const { data } = await client.get("/forecast", {
      params: { lat, lon, appid: API_KEY, units },
    });
    return data;
  });
}

export function getAirQuality(lat, lon) {
  guardKey();
  return withRetry(async () => {
    const { data } = await client.get("/air_pollution", {
      params: { lat, lon, appid: API_KEY },
    });
    return data;
  });
}
