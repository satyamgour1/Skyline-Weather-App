import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAppContext } from "./context/AppContext";
import { useWeather } from "./hooks/useWeather";
import { useGeolocation } from "./hooks/useGeolocation";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { DEFAULT_CITY, MAX_RECENT_CITIES, RECENT_CITIES_KEY } from "./utils/constants";
import { resolveSkyKey } from "./utils/helpers";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import WeatherBackground from "./components/common/WeatherBackground";
import Loader from "./components/common/Loader";
import ErrorState from "./components/common/ErrorState";
import CityChips from "./components/common/CityChips";

import CurrentWeather from "./components/weather/CurrentWeather";
import DetailsGrid from "./components/weather/DetailsGrid";
import HourlyForecast from "./components/weather/HourlyForecast";
import TemperatureChart from "./components/weather/TemperatureChart";
import DailyForecast from "./components/weather/DailyForecast";
import AirQuality from "./components/weather/AirQuality";
import LifestyleTip from "./components/weather/LifestyleTip";

export default function App() {
  const { units } = useAppContext();
  const {
    current,
    forecast,
    airQuality,
    loading,
    error,
    fetchByCity,
    fetchByCoords,
    retry,
  } = useWeather(units);
  const { locate, locating } = useGeolocation();
  const [recentCities, setRecentCities] = useLocalStorage(RECENT_CITIES_KEY, []);

  useEffect(() => {
    fetchByCity(DEFAULT_CITY);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (current?.name) saveRecentCity(current.name);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.name]);

  function saveRecentCity(name) {
    setRecentCities((prev) => {
      const existing = prev.find((c) => c.name.toLowerCase() === name.toLowerCase());
      const rest = prev.filter((c) => c.name.toLowerCase() !== name.toLowerCase());
      const updated = [{ name, pinned: existing?.pinned || false }, ...rest];
      const pinned = updated.filter((c) => c.pinned);
      const unpinned = updated.filter((c) => !c.pinned).slice(0, MAX_RECENT_CITIES);
      return [...pinned, ...unpinned];
    });
  }

  function togglePin(name) {
    setRecentCities((prev) =>
      prev.map((c) => (c.name === name ? { ...c, pinned: !c.pinned } : c))
    );
  }

  function removeCity(name) {
    setRecentCities((prev) => prev.filter((c) => c.name !== name));
  }

  async function handleLocate() {
    try {
      const { lat, lon } = await locate();
      fetchByCoords(lat, lon);
    } catch {
      // useGeolocation already captured a user-facing message; the button
      // simply returns to its idle state here.
    }
  }

  const daytime = current ? current.weather[0].icon.endsWith("d") : true;
  const skyKey = current ? resolveSkyKey(current.weather[0].main, daytime) : "clear-day";

  return (
    <div data-sky={skyKey} className="min-h-screen text-white transition-colors duration-700">
      <div className="sky-veil" />
      <WeatherBackground daytime={daytime} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <Header onSearch={fetchByCity} onLocate={handleLocate} locating={locating} />

        <AnimatePresence mode="wait">
          {loading && (
            <motion.div key="loader" exit={{ opacity: 0 }}>
              <Loader />
            </motion.div>
          )}

          {!loading && error && (
            <motion.div key="error" exit={{ opacity: 0 }}>
              <ErrorState message={error} onRetry={retry} />
            </motion.div>
          )}

          {!loading && !error && current && forecast && (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              <CurrentWeather data={current} units={units} daytime={daytime} />

              <DetailsGrid data={current} units={units} />

              <HourlyForecast list={forecast.list} timezone={current.timezone} />

              <div className="grid lg:grid-cols-2 gap-6">
                <TemperatureChart list={forecast.list} timezone={current.timezone} />
                <AirQuality data={airQuality} />
              </div>

              <DailyForecast list={forecast.list} timezone={current.timezone} />

              <LifestyleTip current={current} forecastList={forecast.list} />

              <section>
                <h2 className="font-display font-semibold text-lg mb-4">Saved cities</h2>
                <CityChips
                  cities={recentCities}
                  onSelect={fetchByCity}
                  onTogglePin={togglePin}
                  onRemove={removeCity}
                />
              </section>
            </motion.div>
          )}
        </AnimatePresence>

        <Footer />
      </div>
    </div>
  );
}
