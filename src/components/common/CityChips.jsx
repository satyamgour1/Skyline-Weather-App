import { motion } from "framer-motion";
import { FiStar, FiX } from "react-icons/fi";

export default function CityChips({ cities, onSelect, onTogglePin, onRemove }) {
  if (!cities.length) {
    return (
      <p className="text-white/50 text-sm">
        Cities you search will show up here for quick access.
      </p>
    );
  }

  const sorted = [...cities].sort((a, b) => Number(b.pinned) - Number(a.pinned));

  return (
    <div className="flex flex-wrap gap-3">
      {sorted.map((city) => (
        <motion.div
          key={city.name}
          layout
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="group flex items-center gap-2 pl-4 pr-2 py-2 rounded-full glass-soft hover:bg-white/20 transition"
        >
          <button
            onClick={() => onSelect(city.name)}
            className="font-medium text-sm"
          >
            {city.name}
          </button>
          <button
            onClick={() => onTogglePin(city.name)}
            aria-label={city.pinned ? "Unpin city" : "Pin city"}
            className={`p-1 rounded-full transition ${
              city.pinned ? "text-solar" : "text-white/40 hover:text-white/80"
            }`}
          >
            <FiStar className="text-sm" fill={city.pinned ? "currentColor" : "none"} />
          </button>
          <button
            onClick={() => onRemove(city.name)}
            aria-label="Remove city"
            className="p-1 rounded-full text-white/30 hover:text-white/80 transition opacity-0 group-hover:opacity-100"
          >
            <FiX className="text-sm" />
          </button>
        </motion.div>
      ))}
    </div>
  );
}
