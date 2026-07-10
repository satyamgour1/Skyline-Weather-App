import { FiMoon, FiSun } from "react-icons/fi";
import { useAppContext } from "../../context/AppContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useAppContext();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      className="w-11 h-11 rounded-xl glass-soft flex items-center justify-center hover:bg-white/25 transition"
    >
      {isDark ? <FiSun className="text-lg" /> : <FiMoon className="text-lg" />}
    </button>
  );
}
