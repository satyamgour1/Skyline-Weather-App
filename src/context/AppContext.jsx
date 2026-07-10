import { createContext, useContext, useEffect } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { THEME_KEY, UNITS_KEY } from "../utils/constants";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [theme, setTheme] = useLocalStorage(THEME_KEY, "dark");
  const [units, setUnits] = useLocalStorage(UNITS_KEY, "metric");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const toggleUnits = () =>
    setUnits((prev) => (prev === "metric" ? "imperial" : "metric"));

  const value = { theme, toggleTheme, units, toggleUnits };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
}
export default AppProvider;