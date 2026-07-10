import { motion } from "framer-motion";
import { FiDroplet } from "react-icons/fi";
import { aggregateDaily, formatWeekday, round } from "../../utils/helpers";

export default function DailyForecast({ list, timezone }) {
  const days = aggregateDaily(list, timezone);

  return (
    <section>
      <h2 className="font-display font-semibold text-lg mb-4">5-day forecast</h2>
      <div className="glass-soft rounded-2xl divide-y divide-white/10">
        {days.map((day, i) => (
          <motion.div
            key={day.date}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * i, duration: 0.35 }}
            className="flex items-center gap-4 px-5 py-4"
          >
            <span className="w-12 font-medium text-sm text-white/80">
              {i === 0 ? "Today" : formatWeekday(day.dt, timezone)}
            </span>

            <img
              src={`https://openweathermap.org/img/wn/${day.weather.icon}@2x.png`}
              alt={day.weather.description}
              className="w-10 h-10"
              width={40}
              height={40}
            />

            <span className="flex items-center gap-1 text-aqua text-xs w-12 shrink-0">
              <FiDroplet /> {round(day.pop * 100)}%
            </span>

            <span className="flex-1 text-white/60 text-sm capitalize hidden sm:block">
              {day.weather.description}
            </span>

            <span className="font-data text-sm text-white/50 w-10 text-right">
              {round(day.min)}°
            </span>
            <span className="font-data font-semibold w-10 text-right">
              {round(day.max)}°
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
