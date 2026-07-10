import { motion } from "framer-motion";
import { FiCloudLightning } from "react-icons/fi";
import SearchBar from "./SearchBar";
import ThemeToggle from "../common/ThemeToggle";
import UnitToggle from "../common/UnitToggle";

export default function Header({ onSearch, onLocate, locating }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-wrap items-center justify-between gap-4 mb-8"
    >
      <div className="flex items-center gap-2.5">
        <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
          <FiCloudLightning className="text-xl text-solar" />
        </div>
        <span className="font-display font-semibold text-xl tracking-tight">
          Skyline
        </span>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto">
        <SearchBar onSearch={onSearch} onLocate={onLocate} locating={locating} />
        <UnitToggle />
        <ThemeToggle />
      </div>
    </motion.header>
  );
}
