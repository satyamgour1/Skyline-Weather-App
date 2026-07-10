import { useAppContext } from "../../context/AppContext";

export default function UnitToggle() {
  const { units, toggleUnits } = useAppContext();
  const isMetric = units === "metric";

  return (
    <button
      onClick={toggleUnits}
      aria-label="Toggle temperature units"
      className="h-11 px-4 rounded-xl glass-soft flex items-center gap-1 font-data text-sm font-medium hover:bg-white/25 transition"
    >
      <span className={isMetric ? "text-white" : "text-white/45"}>°C</span>
      <span className="text-white/30">/</span>
      <span className={!isMetric ? "text-white" : "text-white/45"}>°F</span>
    </button>
  );
}
