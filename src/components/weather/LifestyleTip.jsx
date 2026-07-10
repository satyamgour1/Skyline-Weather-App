import { motion } from "framer-motion";
import { FiSunrise } from "react-icons/fi";
import { getLifestyleTip } from "../../utils/helpers";

export default function LifestyleTip({ current, forecastList }) {
  const nextPop = forecastList?.[0]?.pop ?? 0;

  const tip = getLifestyleTip({
    tempC: current.main.temp,
    pop: nextPop,
    windSpeedMs: current.wind.speed,
    conditionMain: current.weather[0].main,
  });

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-soft rounded-2xl p-5 flex items-start gap-4"
    >
      <div className="w-10 h-10 rounded-xl bg-solar/20 flex items-center justify-center shrink-0">
        <FiSunrise className="text-solar text-lg" />
      </div>
      <div>
        <p className="text-white/50 text-xs uppercase tracking-wide mb-1">Today's tip</p>
        <p className="font-medium">{tip}</p>
      </div>
    </motion.section>
  );
}
