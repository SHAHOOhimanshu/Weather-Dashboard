import { useState, lazy, Suspense, memo } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { format } from 'date-fns';
import useWeather from '../hooks/useWeather';
import WeatherCard from '../components/WeatherCard';
import { PageSkeleton, ChartSkeleton } from '../components/LoadingSkeleton';
import { ErrorMessage } from '../components/ErrorBoundary';
import {
  convertTemp, toIST, round1, getAQICategory, getUVCategory,
  degToCardinal, metersToKm
} from '../utils/formatters';
import { getWeatherDescription } from '../utils/weatherCodeMap';

// Lazy-loaded charts
const TemperatureChart = lazy(() => import('../components/charts/TemperatureChart'));
const HumidityChart = lazy(() => import('../components/charts/HumidityChart'));
const PrecipitationChart = lazy(() => import('../components/charts/PrecipitationChart'));
const VisibilityChart = lazy(() => import('../components/charts/VisibilityChart'));
const WindSpeedChart = lazy(() => import('../components/charts/WindSpeedChart'));
const AirQualityChart = lazy(() => import('../components/charts/AirQualityChart'));

const SectionLabel = ({ children }) => (
  <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 pl-1 flex items-center gap-2">
    <span className="w-4 h-px bg-slate-700 inline-block" />
    {children}
    <span className="flex-1 h-px bg-slate-800 inline-block" />
  </h2>
);

const CurrentWeatherPage = ({ lat, lng, locationName }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const dateStr = format(selectedDate, 'yyyy-MM-dd');

  const { data, loading, error, refetch } = useWeather({ lat, lng, date: dateStr });

  if (loading) return <PageSkeleton />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;
  if (!data) return null;

  const { current, hourly, aq, currentHourIndex } = data;
  const aqiCat = getAQICategory(current.aqi);
  const uvCat = getUVCategory(current.uvIndex ?? 0);
  const weatherDesc = getWeatherDescription(current.weatherCode);

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header with date selector */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100">
            {weatherDesc.icon} {locationName || 'Current Weather'}
          </h2>
          <p className="text-slate-500 text-sm mt-0.5">{weatherDesc.label} · {format(selectedDate, 'EEEE, dd MMMM yyyy')}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">Date:</span>
          <DatePicker
            selected={selectedDate}
            onChange={(date) => setSelectedDate(date)}
            maxDate={new Date()}
            dateFormat="dd MMM yyyy"
            className="input-field w-36 cursor-pointer"
            popperPlacement="bottom-end"
          />
        </div>
      </div>

      {/* Temperature Cards */}
      <section>
        <SectionLabel>Temperature</SectionLabel>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <WeatherCard icon="🌡️" label="Current" value={round1(current.temperature)} unit="°C" accentColor="blue" />
          <WeatherCard icon="🔺" label="Max Today" value={round1(current.tempMax)} unit="°C" accentColor="rose" />
          <WeatherCard icon="🔻" label="Min Today" value={round1(current.tempMin)} unit="°C" accentColor="cyan" />
        </div>
      </section>

      {/* Atmospheric */}
      <section>
        <SectionLabel>Atmospheric Conditions</SectionLabel>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <WeatherCard icon="🌧️" label="Precipitation" value={round1(current.precipitation)} unit="mm" accentColor="indigo" />
          <WeatherCard icon="💧" label="Humidity" value={Math.round(current.humidity ?? 0)} unit="%" accentColor="cyan" />
          <WeatherCard
            icon="☀️" label="UV Index" value={round1(current.uvIndex)}
            badge={uvCat.label} badgeColor={uvCat.color} accentColor="amber"
          />
        </div>
      </section>

      {/* Sun Cycle */}
      <section>
        <SectionLabel>Sun Cycle</SectionLabel>
        <div className="grid grid-cols-2 gap-3">
          <WeatherCard icon="🌅" label="Sunrise" value={toIST(current.sunrise)} accentColor="amber" />
          <WeatherCard icon="🌇" label="Sunset" value={toIST(current.sunset)} accentColor="rose" />
        </div>
      </section>

      {/* Wind & Air */}
      <section>
        <SectionLabel>Wind & Air</SectionLabel>
        <div className="grid grid-cols-2 gap-3">
          <WeatherCard
            icon="💨" label="Max Wind Speed" value={round1(current.windSpeedMax)} unit="km/h"
            subLabel="Direction" subValue={degToCardinal(current.windDirection)}
            accentColor="emerald"
          />
          <WeatherCard icon="🌂" label="Precip Probability" value={Math.round(current.precipProbability ?? 0)} unit="%" accentColor="purple" />
        </div>
      </section>

      {/* Air Quality */}
      <section>
        <SectionLabel>Air Quality</SectionLabel>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          <WeatherCard
            icon="🌫️" label="AQI (PM2.5)"
            value={current.aqi ?? '--'}
            badge={aqiCat.label} badgeColor={aqiCat.color}
            accentColor="purple"
          />
          <WeatherCard icon="🔵" label="PM10" value={round1(current.pm10)} unit="µg/m³" accentColor="purple" />
          <WeatherCard icon="🔴" label="PM2.5" value={round1(current.pm25)} unit="µg/m³" accentColor="rose" />
          <WeatherCard icon="☁️" label="CO" value={round1(current.co)} unit="µg/m³" accentColor="amber" />
          <WeatherCard icon="🟡" label="NO₂" value={round1(current.no2)} unit="µg/m³" accentColor="amber" />
          <WeatherCard icon="🟤" label="SO₂" value={round1(current.so2)} unit="µg/m³" accentColor="indigo" />
        </div>
      </section>

      {/* Hourly Charts */}
      <section>
        <SectionLabel>Hourly Charts</SectionLabel>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Suspense fallback={<ChartSkeleton />}>
            <TemperatureChart times={hourly.times} values={hourly.temperature} currentHourIndex={currentHourIndex} />
          </Suspense>
          <Suspense fallback={<ChartSkeleton />}>
            <HumidityChart times={hourly.times} values={hourly.humidity} />
          </Suspense>
          <Suspense fallback={<ChartSkeleton />}>
            <PrecipitationChart times={hourly.times} values={hourly.precipitation} />
          </Suspense>
          <Suspense fallback={<ChartSkeleton />}>
            <VisibilityChart times={hourly.times} values={hourly.visibility} />
          </Suspense>
          <Suspense fallback={<ChartSkeleton />}>
            <WindSpeedChart times={hourly.times} values={hourly.windSpeed} />
          </Suspense>
          <Suspense fallback={<ChartSkeleton />}>
            <AirQualityChart times={aq.times} pm10={aq.pm10} pm25={aq.pm25} />
          </Suspense>
        </div>
      </section>
    </div>
  );
};

export default memo(CurrentWeatherPage);
