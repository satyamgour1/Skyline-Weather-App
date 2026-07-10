import { motion } from "framer-motion";
import { formatFullDate, round } from "../../utils/helpers";
import DayArc from "./DayArc";

export default function CurrentWeather({ data, units, daytime }) {
  const { name, sys, main, weather, dt, timezone } = data;
  const condition = weather[0];
  const unitLabel = units === "metric" ? "°C" : "°F";

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      className="glass rounded-3xl p-6 sm:p-8 shadow-glass grid md:grid-cols-2 gap-6 items-center"
    >
      <div>
        <p className="text-white/60 text-sm mb-1">{formatFullDate(new Date(dt * 1000))}</p>
        <h1 className="font-display font-semibold text-3xl sm:text-4xl tracking-tight">
          {name}{sys?.country ? `, ${sys.country}` : ""}
        </h1>

        <div className="flex items-end gap-4 mt-6">
          <img
            src={`https://openweathermap.org/img/wn/${condition.icon}@4x.png`}
            alt={condition.description}
            className="w-28 h-28 -ml-3 animate-float"
            width={112}
            height={112}
          />
          <div>
            <span className="font-display font-bold text-6xl sm:text-7xl leading-none tabular-nums">
              {round(main.temp)}°
            </span>
            <p className="text-white/70 mt-1 capitalize">{condition.description}</p>
          </div>
        </div>

        <p className="text-white/60 text-sm mt-4 font-data">
          Feels like {round(main.feels_like)}{unitLabel} · H {round(main.temp_max)}° / L{" "}
          {round(main.temp_min)}°
        </p>
      </div>

      <div className="glass-soft rounded-2xl p-5">
        <p className="text-white/60 text-xs uppercase tracking-wider mb-2 font-medium">
          Sun path
        </p>
        <DayArc
          sunrise={sys.sunrise}
          sunset={sys.sunset}
          currentUnix={dt}
          timezone={timezone}
          daytime={daytime}
        />
      </div>
    </motion.section>
  );
}
