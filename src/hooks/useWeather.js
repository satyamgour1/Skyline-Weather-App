import { useCallback, useEffect, useRef, useState } from "react";
import {
  getAirQuality,
  getCurrentWeatherByCity,
  getCurrentWeatherByCoords,
  getForecastByCity,
  getForecastByCoords,
} from "../services/weatherApi";

const AUTO_REFRESH_MS = 10 * 60 * 1000; // 10 minutes

export function useWeather(units) {
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Remember the last successful lookup so we can silently auto-refresh
  // and so a unit toggle can refetch the same place.
  const lastQuery = useRef(null);

  const load = useCallback(
    async (fetchCurrent, fetchForecast, query) => {
      setLoading(true);
      setError(null);
      try {
        const currentData = await fetchCurrent();
        const [forecastData, aqData] = await Promise.all([
          fetchForecast(),
          getAirQuality(currentData.coord.lat, currentData.coord.lon).catch(
            () => null
          ),
        ]);

        setCurrent(currentData);
        setForecast(forecastData);
        setAirQuality(aqData);
        lastQuery.current = query;
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const fetchByCity = useCallback(
    (city) =>
      load(
        () => getCurrentWeatherByCity(city, units),
        () => getForecastByCity(city, units),
        { type: "city", city }
      ),
    [load, units]
  );

  const fetchByCoords = useCallback(
    (lat, lon) =>
      load(
        () => getCurrentWeatherByCoords(lat, lon, units),
        () => getForecastByCoords(lat, lon, units),
        { type: "coords", lat, lon }
      ),
    [load, units]
  );

  const retry = useCallback(() => {
    const query = lastQuery.current;
    if (!query) return;
    if (query.type === "city") fetchByCity(query.city);
    else fetchByCoords(query.lat, query.lon);
  }, [fetchByCity, fetchByCoords]);

  // Refetch (in current units) whenever the unit toggle changes.
  useEffect(() => {
    if (lastQuery.current) retry();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [units]);

  // Silent auto-refresh every 10 minutes.
  useEffect(() => {
    const interval = setInterval(() => {
      if (lastQuery.current) retry();
    }, AUTO_REFRESH_MS);
    return () => clearInterval(interval);
  }, [retry]);

  return {
    current,
    forecast,
    airQuality,
    loading,
    error,
    fetchByCity,
    fetchByCoords,
    retry,
  };
}
