import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { formatHour, round } from "../../utils/helpers";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-xl px-3 py-2 text-sm">
      <p className="text-white/60 text-xs mb-0.5">{label}</p>
      <p className="font-data font-semibold">{payload[0].value}°</p>
    </div>
  );
}

export default function TemperatureChart({ list, timezone }) {
  const data = list.slice(0, 8).map((item, i) => ({
    label: i === 0 ? "Now" : formatHour(item.dt, timezone),
    temp: round(item.main.temp),
  }));

  return (
    <section className="glass-soft rounded-2xl p-5">
      <h2 className="font-display font-semibold text-lg mb-2">Temperature trend</h2>
      <div className="h-52 -ml-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
            <XAxis
              dataKey="label"
              stroke="rgba(255,255,255,0.4)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="rgba(255,255,255,0.4)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              width={36}
              unit="°"
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="temp"
              stroke="#22D3EE"
              strokeWidth={2.5}
              dot={{ r: 3, fill: "#22D3EE", strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
