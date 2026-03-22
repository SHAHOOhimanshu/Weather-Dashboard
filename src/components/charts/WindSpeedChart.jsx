import { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Brush
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="glass-card px-3 py-2 text-xs border-accent-amber/30">
        <p className="text-slate-400 mb-1">{label}</p>
        <p className="font-semibold text-accent-amber">{payload[0].value} km/h</p>
      </div>
    );
  }
  return null;
};

const WindSpeedChart = ({ times, values }) => {
  const data = useMemo(() =>
    times.map((t, i) => ({
      time: t.slice(11, 16),
      wind: values[i] !== null && values[i] !== undefined ? Math.round(values[i] * 10) / 10 : null,
    })),
    [times, values]
  );

  return (
    <div className="chart-container">
      <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2 mb-4">
        💨 <span>Wind Speed (10m)</span>
      </h3>
      <div className="scroll-x">
        <div style={{ minWidth: '600px' }}>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="windGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="time" tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Brush dataKey="time" height={20} stroke="rgba(245,158,11,0.3)" fill="rgba(0,0,0,0.3)" travellerWidth={6} />
              <Area type="monotone" dataKey="wind" stroke="#f59e0b" strokeWidth={2} fill="url(#windGrad)" dot={false} activeDot={{ r: 4, fill: '#f59e0b' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default WindSpeedChart;
