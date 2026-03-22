import { useMemo } from 'react';
import {
  ComposedChart, Line, Bar, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Brush, Legend
} from 'recharts';
import { formatDateShort } from '../../utils/formatters';

const HistoricalTemperatureChart = ({ times, tempMax, tempMin, tempMean }) => {
  const data = useMemo(() =>
    times.map((t, i) => ({
      date: formatDateShort(t),
      Max: tempMax[i] !== null && tempMax[i] !== undefined ? Math.round(tempMax[i] * 10) / 10 : null,
      Min: tempMin[i] !== null && tempMin[i] !== undefined ? Math.round(tempMin[i] * 10) / 10 : null,
      Mean: tempMean[i] !== null && tempMean[i] !== undefined ? Math.round(tempMean[i] * 10) / 10 : null,
    })),
    [times, tempMax, tempMin, tempMean]
  );

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload?.length) {
      return (
        <div className="glass-card px-3 py-2 text-xs border-white/20">
          <p className="text-slate-400 mb-1">{label}</p>
          {payload.map((p) => (
            <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}°C</p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-container">
      <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2 mb-4">🌡️ Temperature Trends</h3>
      <div className="scroll-x">
        <div style={{ minWidth: Math.max(600, times.length * 8) + 'px' }}>
          <ResponsiveContainer width="100%" height={240}>
            <ComposedChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="histTempGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px' }} formatter={(v) => <span style={{ color: '#94a3b8' }}>{v}</span>} />
              <Brush dataKey="date" height={20} stroke="rgba(59,130,246,0.3)" fill="rgba(0,0,0,0.3)" travellerWidth={6} />
              <Area type="monotone" dataKey="Mean" stroke="#3b82f6" strokeWidth={2} fill="url(#histTempGrad)" dot={false} />
              <Line type="monotone" dataKey="Max" stroke="#f43f5e" strokeWidth={1.5} dot={false} strokeDasharray="5 3" />
              <Line type="monotone" dataKey="Min" stroke="#06b6d4" strokeWidth={1.5} dot={false} strokeDasharray="5 3" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const HistoricalPrecipChart = ({ times, precipitation }) => {
  const data = useMemo(() =>
    times.map((t, i) => ({
      date: formatDateShort(t),
      Rain: precipitation[i] !== null && precipitation[i] !== undefined ? Math.round(precipitation[i] * 100) / 100 : 0,
    })),
    [times, precipitation]
  );

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload?.length) {
      return (
        <div className="glass-card px-3 py-2 text-xs border-accent-indigo/30">
          <p className="text-slate-400 mb-1">{label}</p>
          <p className="text-accent-indigo font-semibold">{payload[0].value} mm</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-container">
      <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2 mb-4">🌧️ Precipitation</h3>
      <div className="scroll-x">
        <div style={{ minWidth: Math.max(600, times.length * 8) + 'px' }}>
          <ResponsiveContainer width="100%" height={200}>
            <ComposedChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Brush dataKey="date" height={20} stroke="rgba(99,102,241,0.3)" fill="rgba(0,0,0,0.3)" travellerWidth={6} />
              <Bar dataKey="Rain" fill="#6366f1" radius={[2, 2, 0, 0]} maxBarSize={12} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const HistoricalWindChart = ({ times, windSpeed, windDirection }) => {
  const data = useMemo(() =>
    times.map((t, i) => ({
      date: formatDateShort(t),
      Wind: windSpeed[i] !== null && windSpeed[i] !== undefined ? Math.round(windSpeed[i] * 10) / 10 : null,
    })),
    [times, windSpeed, windDirection]
  );

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload?.length) {
      return (
        <div className="glass-card px-3 py-2 text-xs border-accent-amber/30">
          <p className="text-slate-400 mb-1">{label}</p>
          <p className="text-accent-amber font-semibold">{payload[0].value} km/h</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-container">
      <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2 mb-4">💨 Max Wind Speed</h3>
      <div className="scroll-x">
        <div style={{ minWidth: Math.max(600, times.length * 8) + 'px' }}>
          <ResponsiveContainer width="100%" height={200}>
            <ComposedChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="histWindGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Brush dataKey="date" height={20} stroke="rgba(245,158,11,0.3)" fill="rgba(0,0,0,0.3)" travellerWidth={6} />
              <Area type="monotone" dataKey="Wind" stroke="#f59e0b" strokeWidth={2} fill="url(#histWindGrad)" dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const HistoricalAQChart = ({ times, pm10, pm25 }) => {
  const data = useMemo(() =>
    times.map((t, i) => ({
      date: formatDateShort(t),
      PM10: pm10[i] !== null && pm10[i] !== undefined ? Math.round(pm10[i] * 10) / 10 : null,
      'PM2.5': pm25[i] !== null && pm25[i] !== undefined ? Math.round(pm25[i] * 10) / 10 : null,
    })),
    [times, pm10, pm25]
  );

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload?.length) {
      return (
        <div className="glass-card px-3 py-2 text-xs border-white/20">
          <p className="text-slate-400 mb-1">{label}</p>
          {payload.map((p) => (
            <p key={p.dataKey} style={{ color: p.color }}>{p.name}: {p.value} µg/m³</p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-container">
      <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2 mb-4">🌫️ PM10 & PM2.5 Trends</h3>
      <div className="scroll-x">
        <div style={{ minWidth: Math.max(600, times.length * 8) + 'px' }}>
          <ResponsiveContainer width="100%" height={220}>
            <ComposedChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px' }} formatter={(v) => <span style={{ color: '#94a3b8' }}>{v}</span>} />
              <Brush dataKey="date" height={20} stroke="rgba(139,92,246,0.3)" fill="rgba(0,0,0,0.3)" travellerWidth={6} />
              <Line type="monotone" dataKey="PM10" stroke="#8b5cf6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="PM2.5" stroke="#f43f5e" strokeWidth={2} dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export { HistoricalTemperatureChart, HistoricalPrecipChart, HistoricalWindChart, HistoricalAQChart };
