// Loading skeleton shimmer cards and chart placeholders
export const CardSkeleton = () => (
  <div className="glass-card p-4 animate-pulse">
    <div className="w-8 h-8 rounded-lg shimmer mb-3" />
    <div className="w-16 h-3 rounded shimmer mb-2" />
    <div className="w-20 h-7 rounded shimmer mb-2" />
    <div className="w-24 h-3 rounded shimmer" />
  </div>
);

export const ChartSkeleton = ({ title }) => (
  <div className="chart-container animate-pulse">
    <div className="flex items-center justify-between mb-4">
      <div className="w-32 h-5 rounded shimmer" />
      <div className="w-16 h-7 rounded shimmer" />
    </div>
    <div className="w-full h-48 rounded-xl shimmer" />
  </div>
);

export const PageSkeleton = () => (
  <div className="space-y-6">
    {/* Cards grid */}
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
      {Array.from({ length: 10 }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
    {/* Charts */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <ChartSkeleton key={i} />
      ))}
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {Array.from({ length: 2 }).map((_, i) => (
        <ChartSkeleton key={i} />
      ))}
    </div>
  </div>
);
