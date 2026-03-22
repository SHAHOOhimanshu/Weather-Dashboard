import { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Brush
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="glass-card px-3 py-2 text-xs border-accent-emerald/30">
        <p className="text-slate-400 mb-1">{label}</p>
        <p className="font-semibold text-accent-emerald">{payload[0].value} km</p>
      </div>
    );
  }
  return null;
};

const VisibilityChart = ({ times, values }) => {
  const data = useMemo(() =>
    times.map((t, i) => ({
      time: t.slice(11, 16),
      visibility: values[i] !== null && values[i] !== undefined
        ? Math.round((values[i] / 1000) * 10) / 10
        : null,
    })),
    [times, values]
  );

  return (
    <div className="chart-container">
      <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2 mb-4">
        👁️ <span>Visibility</span>
      </h3>
      <div className="scroll-x">
        <div style={{ minWidth: '600px' }}>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="visGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="time" tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Brush dataKey="time" height={20} stroke="rgba(16,185,129,0.3)" fill="rgba(0,0,0,0.3)" travellerWidth={6} />
              <Area type="monotone" dataKey="visibility" stroke="#10b981" strokeWidth={2} fill="url(#visGrad)" dot={false} activeDot={{ r: 4, fill: '#10b981' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default VisibilityChart;
