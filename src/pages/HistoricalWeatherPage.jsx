import { useState, lazy, Suspense, memo } from 'react';
import DatePicker from 'react-datepicker';
import { subDays, subMonths, format } from 'date-fns';
import useHistoricalWeather from '../hooks/useHistoricalWeather';
import { PageSkeleton, ChartSkeleton } from '../components/LoadingSkeleton';
import { ErrorMessage } from '../components/ErrorBoundary';

// Lazy load
const {
  HistoricalTemperatureChart,
  HistoricalPrecipChart,
  HistoricalWindChart,
  HistoricalAQChart,
} = await import('../components/charts/HistoricalChart');

const SectionLabel = ({ children }) => (
  <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 pl-1 flex items-center gap-2">
    <span className="w-4 h-px bg-slate-700 inline-block" />
    {children}
    <span className="flex-1 h-px bg-slate-800 inline-block" />
  </h2>
);

const HistoricalWeatherPage = ({ lat, lng, locationName }) => {
  const [dateRange, setDateRange] = useState([subMonths(new Date(), 1), subDays(new Date(), 1)]);
  const [startDate, endDate] = dateRange;

  const startStr = startDate ? format(startDate, 'yyyy-MM-dd') : null;
  const endStr = endDate ? format(endDate, 'yyyy-MM-dd') : null;

  const { data, loading, error, refetch } = useHistoricalWeather({
    lat, lng,
    startDate: startStr,
    endDate: endStr,
  });

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header with Date Range */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100">
            📊 Historical Trends
          </h2>
          <p className="text-slate-500 text-sm mt-0.5">{locationName}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 hidden sm:inline">Range:</span>
          <DatePicker
            selectsRange={true}
            startDate={startDate}
            endDate={endDate}
            onChange={(update) => setDateRange(update)}
            maxDate={subDays(new Date(), 1)} // Up to yesterday
            minDate={subDays(new Date(), 730)} // Max 2 years ago
            dateFormat="dd MMM yyyy"
            className="input-field w-[14rem] sm:w-[16rem] cursor-pointer text-center"
            popperPlacement="bottom-end"
            placeholderText="Select date range"
          />
        </div>
      </div>

      <div className="bg-accent-blue/5 border border-accent-blue/20 rounded-xl p-3 text-xs text-slate-400">
        <span className="text-accent-blue font-semibold">Note:</span> Historical data shows daily summaries. Select up to 2 years of history.
      </div>

      {/* Content */}
      {loading && <PageSkeleton />}
      {!loading && error && <ErrorMessage message={error} onRetry={refetch} />}
      
      {!loading && !error && data && data.weather && (
        <div className="space-y-6">
          <section>
            <SectionLabel>Temperature & Precipitation</SectionLabel>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Suspense fallback={<ChartSkeleton />}>
                <HistoricalTemperatureChart
                  times={data.weather.times}
                  tempMax={data.weather.tempMax}
                  tempMin={data.weather.tempMin}
                  tempMean={data.weather.tempMean}
                />
              </Suspense>
              <Suspense fallback={<ChartSkeleton />}>
                <HistoricalPrecipChart
                  times={data.weather.times}
                  precipitation={data.weather.precipitation}
                />
              </Suspense>
            </div>
          </section>

          <section>
            <SectionLabel>Wind & Air Quality</SectionLabel>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Suspense fallback={<ChartSkeleton />}>
                <HistoricalWindChart
                  times={data.weather.times}
                  windSpeed={data.weather.windSpeedMax}
                  windDirection={data.weather.windDirection}
                />
              </Suspense>
              {data.aq && data.aq.times.length > 0 && (
                <Suspense fallback={<ChartSkeleton />}>
                  <HistoricalAQChart
                    times={data.aq.times}
                    pm10={data.aq.pm10}
                    pm25={data.aq.pm25}
                  />
                </Suspense>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default memo(HistoricalWeatherPage);
