import { useState, useCallback, useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Brush, ReferenceLine
} from 'recharts';
import { celsiusToFahrenheit } from '../../utils/formatters';

const CustomTooltip = ({ active, payload, label, unit }) => {
  if (active && payload?.length) {
    return (
      <div className="glass-card px-3 py-2 text-xs border-accent-blue/30">
        <p className="text-slate-400 mb-1">{label}</p>
        <p className="font-semibold text-accent-blue">{payload[0].value}{unit}</p>
      </div>
    );
  }
  return null;
};

const TemperatureChart = ({ times, values, currentHourIndex }) => {
  const [unit, setUnit] = useState('C');

  const data = useMemo(() =>
    times.map((t, i) => ({
      time: t.slice(11, 16),
      temp: unit === 'C'
        ? (values[i] !== null && values[i] !== undefined ? Math.round(values[i] * 10) / 10 : null)
        : (values[i] !== null && values[i] !== undefined ? celsiusToFahrenheit(values[i]) : null),
    })),
    [times, values, unit]
  );

  const currentTime = times[currentHourIndex]?.slice(11, 16);

  return (
    <div className="chart-container">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
          🌡️ <span>Temperature</span>
        </h3>
        <button
          onClick={() => setUnit(u => u === 'C' ? 'F' : 'C')}
          className="btn-secondary text-xs py-1 px-3"
        >
          °{unit === 'C' ? 'C → °F' : 'F → °C'}
        </button>
      </div>
      <div className="scroll-x">
        <div style={{ minWidth: '600px' }}>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="time" tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} axisLine={false} />
              {currentTime && (
                <ReferenceLine x={currentTime} stroke="#3b82f6" strokeDasharray="4 2" label={{ value: 'Now', fill: '#3b82f6', fontSize: 10 }} />
              )}
              <Tooltip content={<CustomTooltip unit={`°${unit}`} />} />
              <Brush dataKey="time" height={20} stroke="rgba(59,130,246,0.3)" fill="rgba(0,0,0,0.3)" travellerWidth={6} />
              <Area type="monotone" dataKey="temp" stroke="#3b82f6" strokeWidth={2} fill="url(#tempGrad)" dot={false} activeDot={{ r: 4, fill: '#3b82f6' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default TemperatureChart;
