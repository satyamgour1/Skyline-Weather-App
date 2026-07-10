import { motion } from "framer-motion";
import { FiDroplet } from "react-icons/fi";
import { formatHour, round } from "../../utils/helpers";

export default function HourlyForecast({ list, timezone }) {
  const hourly = list.slice(0, 8);

  return (
    <section>
      <h2 className="font-display font-semibold text-lg mb-4">Next 24 hours</h2>
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1">
        {hourly.map((item, i) => (
          <motion.div
            key={item.dt}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.04 * i, duration: 0.35 }}
            className="glass-soft rounded-2xl p-4 min-w-[110px] shrink-0 text-center hover:bg-white/20 transition"
          >
            <p className="text-white/60 text-xs font-medium">
              {i === 0 ? "Now" : formatHour(item.dt, timezone)}
            </p>
            <img
              src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
              alt={item.weather[0].description}
              className="w-12 h-12 mx-auto"
              width={48}
              height={48}
            />
            <p className="font-data font-semibold text-lg">{round(item.main.temp)}°</p>
            <p className="flex items-center justify-center gap-1 text-aqua text-xs mt-1">
              <FiDroplet /> {round((item.pop || 0) * 100)}%
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
