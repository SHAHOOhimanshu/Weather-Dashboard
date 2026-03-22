import { useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Brush, Legend
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="glass-card px-3 py-2 text-xs border-white/20">
        <p className="text-slate-400 mb-1">{label}</p>
        {payload.map((p) => (
          <p key={p.dataKey} style={{ color: p.color }} className="font-semibold">
            {p.name}: {p.value ?? '--'} µg/m³
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const AirQualityChart = ({ times, pm10, pm25 }) => {
  const data = useMemo(() =>
    times.map((t, i) => ({
      time: t.slice(11, 16),
      PM10: pm10[i] !== null && pm10[i] !== undefined ? Math.round(pm10[i] * 10) / 10 : null,
      'PM2.5': pm25[i] !== null && pm25[i] !== undefined ? Math.round(pm25[i] * 10) / 10 : null,
    })),
    [times, pm10, pm25]
  );

  return (
    <div className="chart-container">
      <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2 mb-4">
        🌫️ <span>PM10 & PM2.5</span>
      </h3>
      <div className="scroll-x">
        <div style={{ minWidth: '600px' }}>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="time" tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }}
                formatter={(v) => <span style={{ color: '#94a3b8' }}>{v}</span>}
              />
              <Brush dataKey="time" height={20} stroke="rgba(139,92,246,0.3)" fill="rgba(0,0,0,0.3)" travellerWidth={6} />
              <Line type="monotone" dataKey="PM10" stroke="#8b5cf6" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
              <Line type="monotone" dataKey="PM2.5" stroke="#f43f5e" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AirQualityChart;
