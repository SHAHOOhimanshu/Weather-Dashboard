const WeatherCard = ({ icon, label, value, unit, subValue, subLabel, accentColor = 'blue', badge, badgeColor }) => {
  const colorMap = {
    blue: 'from-accent-blue/10 to-accent-blue/5 border-accent-blue/20 text-accent-blue',
    cyan: 'from-accent-cyan/10 to-accent-cyan/5 border-accent-cyan/20 text-accent-cyan',
    purple: 'from-accent-purple/10 to-accent-purple/5 border-accent-purple/20 text-accent-purple',
    emerald: 'from-accent-emerald/10 to-accent-emerald/5 border-accent-emerald/20 text-accent-emerald',
    amber: 'from-accent-amber/10 to-accent-amber/5 border-accent-amber/20 text-accent-amber',
    rose: 'from-accent-rose/10 to-accent-rose/5 border-accent-rose/20 text-accent-rose',
    indigo: 'from-accent-indigo/10 to-accent-indigo/5 border-accent-indigo/20 text-accent-indigo',
  };

  const colors = colorMap[accentColor] || colorMap.blue;

  return (
    <div className={`glass-card-hover bg-gradient-to-br ${colors.split(' ')[0]} ${colors.split(' ')[1]} border ${colors.split(' ')[2]} p-4 animate-fade-in`}>
      <div className="flex items-start justify-between mb-3">
        <div className="text-2xl leading-none select-none">{icon}</div>
        {badge && (
          <span
            className="badge text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ backgroundColor: `${badgeColor}22`, color: badgeColor, border: `1px solid ${badgeColor}44` }}
          >
            {badge}
          </span>
        )}
      </div>
      <p className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-1">{label}</p>
      <div className="flex items-end gap-1.5">
        <span className="text-2xl font-bold text-slate-100 leading-none">{value ?? '--'}</span>
        {unit && <span className="text-sm text-slate-400 mb-0.5">{unit}</span>}
      </div>
      {subValue !== undefined && (
        <p className="text-xs text-slate-500 mt-1.5">
          <span className="text-slate-400">{subLabel}: </span>
          {subValue}
        </p>
      )}
    </div>
  );
};

export default WeatherCard;
