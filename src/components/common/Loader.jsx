export default function Loader() {
  return (
    <div className="space-y-6" aria-busy="true" aria-live="polite">
      <div className="glass rounded-3xl p-8 h-64 skeleton" />
      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="glass-soft rounded-2xl h-36 w-28 shrink-0 skeleton" />
        ))}
      </div>
      <div className="glass-soft rounded-2xl h-56 skeleton" />
      <span className="sr-only">Loading weather data…</span>
    </div>
  );
}
