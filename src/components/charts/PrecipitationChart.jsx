import { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Brush
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="glass-card px-3 py-2 text-xs border-accent-indigo/30">
        <p className="text-slate-400 mb-1">{label}</p>
        <p className="font-semibold text-accent-indigo">{payload[0].value} mm</p>
      </div>
    );
  }
  return null;
};

const PrecipitationChart = ({ times, values }) => {
  const data = useMemo(() =>
    times.map((t, i) => ({
      time: t.slice(11, 16),
      precip: values[i] !== null && values[i] !== undefined ? Math.round(values[i] * 100) / 100 : 0,
    })),
    [times, values]
  );

  return (
    <div className="chart-container">
      <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2 mb-4">
        🌧️ <span>Precipitation</span>
      </h3>
      <div className="scroll-x">
        <div style={{ minWidth: '600px' }}>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="time" tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Brush dataKey="time" height={20} stroke="rgba(99,102,241,0.3)" fill="rgba(0,0,0,0.3)" travellerWidth={6} />
              <Bar dataKey="precip" fill="#6366f1" radius={[3, 3, 0, 0]} maxBarSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default PrecipitationChart;
