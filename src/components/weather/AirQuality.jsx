import { motion } from "framer-motion";
import { AQI_LABELS } from "../../utils/constants";

const POLLUTANTS = [
  { key: "pm2_5", label: "PM2.5", unit: "µg/m³" },
  { key: "pm10", label: "PM10", unit: "µg/m³" },
  { key: "co", label: "CO", unit: "µg/m³" },
  { key: "no2", label: "NO₂", unit: "µg/m³" },
  { key: "so2", label: "SO₂", unit: "µg/m³" },
  { key: "o3", label: "O₃", unit: "µg/m³" },
];

export default function AirQuality({ data }) {
  if (!data?.list?.length) return null;

  const { main, components } = data.list[0];
  const aqi = main.aqi;
  const { label, color } = AQI_LABELS[aqi] || AQI_LABELS[3];

  return (
    <section className="glass-soft rounded-2xl p-5">
      <h2 className="font-display font-semibold text-lg mb-4">Air quality</h2>

      <div className="flex items-center gap-4 mb-5">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center font-display font-bold text-lg shrink-0"
          style={{ backgroundColor: `${color}33`, color }}
        >
          {aqi}
        </div>
        <div>
          <p className="font-medium" style={{ color }}>{label}</p>
          <p className="text-white/50 text-xs">Based on local sensor readings</p>
        </div>
      </div>

      <div className="flex h-2 rounded-full overflow-hidden mb-6">
        {[1, 2, 3, 4, 5].map((level) => (
          <div
            key={level}
            className="flex-1 mx-px rounded-full"
            style={{
              backgroundColor: AQI_LABELS[level].color,
              opacity: level === aqi ? 1 : 0.25,
            }}
          />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3">
        {POLLUTANTS.map((p, i) => (
          <motion.div
            key={p.key}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.04 * i }}
            className="text-center"
          >
            <p className="text-white/50 text-xs">{p.label}</p>
            <p className="font-data text-sm font-medium mt-0.5">
              {components[p.key]?.toFixed(1) ?? "—"}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
