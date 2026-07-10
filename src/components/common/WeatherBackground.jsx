import { useMemo } from "react";
import { motion } from "framer-motion";

/**
 * Purely decorative ambient layer: a few soft floating glows by day,
 * a scatter of stars by night. Ignores pointer events entirely.
 */
export default function WeatherBackground({ daytime }) {
  const stars = useMemo(
    () =>
      Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        top: Math.random() * 70,
        left: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 4,
      })),
    []
  );

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {daytime ? (
        <>
          <motion.div
            className="absolute w-72 h-72 rounded-full bg-white/10 blur-3xl"
            style={{ top: "8%", left: "70%" }}
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute w-96 h-96 rounded-full bg-cobalt/10 blur-3xl"
            style={{ bottom: "-10%", left: "5%" }}
            animate={{ y: [0, 24, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      ) : (
        stars.map((star) => (
          <motion.span
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: star.size,
              height: star.size,
            }}
            animate={{ opacity: [0.15, 0.9, 0.15] }}
            transition={{
              duration: 3 + star.delay,
              repeat: Infinity,
              ease: "easeInOut",
              delay: star.delay,
            }}
          />
        ))
      )}
    </div>
  );
}
