import { motion } from "framer-motion";
import { FiAlertTriangle, FiRefreshCw } from "react-icons/fi";

export default function ErrorState({ message, onRetry }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl p-10 flex flex-col items-center text-center gap-4"
      role="alert"
    >
      <FiAlertTriangle className="text-4xl text-solar" />
      <div>
        <h3 className="font-display font-semibold text-lg">We hit a snag</h3>
        <p className="text-white/70 mt-1 max-w-sm">{message}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 transition font-medium"
        >
          <FiRefreshCw /> Try again
        </button>
      )}
    </motion.div>
  );
}
