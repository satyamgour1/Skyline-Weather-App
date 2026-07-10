import { motion } from "framer-motion";
import { FiSunrise, FiSunset } from "react-icons/fi";
import { formatTime, sunProgress } from "../../utils/helpers";

const CX = 150;
const CY = 118;
const R = 100;

function pointAt(t) {
  const angle = Math.PI * t;
  return {
    x: CX - R * Math.cos(angle),
    y: CY - R * Math.sin(angle),
  };
}

/**
 * The Day Arc: the sun's actual path from sunrise to sunset, with the
 * current position marked. This is the app's signature element — it
 * turns the sunrise/sunset numbers into something you can read at a glance.
 */
export default function DayArc({ sunrise, sunset, currentUnix, timezone, daytime }) {
  const t = sunProgress(currentUnix, sunrise, sunset);
  const sunPos = pointAt(t);
  const arcPath = `M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`;

  return (
    <div className="relative">
      <svg viewBox="0 0 300 150" className="w-full h-auto" role="img"
        aria-label={`Sun path: rose at ${formatTime(sunrise, timezone)}, sets at ${formatTime(sunset, timezone)}`}
      >
        <line x1="10" y1={CY} x2="290" y2={CY} stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />

        <path
          d={arcPath}
          fill="none"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="2"
          strokeDasharray={daytime ? "0" : "4 6"}
        />

        {daytime && (
          <motion.path
            d={arcPath}
            fill="none"
            stroke="#FFB443"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="315"
            initial={{ strokeDashoffset: 315 }}
            animate={{ strokeDashoffset: 315 - 315 * t }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        )}

        {daytime && (
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.4 }}
          >
            <circle cx={sunPos.x} cy={sunPos.y} r="9" fill="#FFB443" />
            <circle cx={sunPos.x} cy={sunPos.y} r="15" fill="#FFB443" opacity="0.25" />
          </motion.g>
        )}
      </svg>

      <div className="flex items-center justify-between px-3 -mt-2 text-sm">
        <div className="flex items-center gap-1.5 text-white/70">
          <FiSunrise className="text-solar" />
          <span className="font-data">{formatTime(sunrise, timezone)}</span>
        </div>
        {!daytime && (
          <span className="text-white/50 text-xs uppercase tracking-wide">Night</span>
        )}
        <div className="flex items-center gap-1.5 text-white/70">
          <span className="font-data">{formatTime(sunset, timezone)}</span>
          <FiSunset className="text-dawn" />
        </div>
      </div>
    </div>
  );
}
