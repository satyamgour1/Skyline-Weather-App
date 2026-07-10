import { motion } from "framer-motion";
import {
  FiDroplet,
  FiWind,
  FiActivity,
  FiEye,
  FiCloud,
  FiThermometer,
} from "react-icons/fi";
import { degToCompass, round } from "../../utils/helpers";

export default function DetailsGrid({ data, units }) {
  const { main, wind, visibility, clouds } = data;
  const speedUnit = units === "metric" ? "m/s" : "mph";

  const items = [
    {
      icon: FiThermometer,
      label: "Feels like",
      value: `${round(main.feels_like)}°`,
    },
    { icon: FiDroplet, label: "Humidity", value: `${main.humidity}%` },
    {
      icon: FiWind,
      label: "Wind",
      value: `${round(wind.speed)} ${speedUnit}`,
      sub: wind.deg !== undefined ? degToCompass(wind.deg) : null,
    },
    { icon: FiActivity, label: "Pressure", value: `${main.pressure} hPa` },
    {
      icon: FiEye,
      label: "Visibility",
      value: `${(visibility / 1000).toFixed(1)} km`,
    },
    { icon: FiCloud, label: "Cloud cover", value: `${clouds.all}%` },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {items.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 * i, duration: 0.4 }}
          className="glass-soft rounded-2xl p-4 hover:bg-white/20 transition"
        >
          <item.icon className="text-aqua text-xl mb-3" />
          <p className="text-white/55 text-xs mb-1">{item.label}</p>
          <p className="font-data font-medium text-lg">{item.value}</p>
          {item.sub && <p className="text-white/40 text-xs mt-0.5">{item.sub}</p>}
        </motion.div>
      ))}
    </div>
  );
}
