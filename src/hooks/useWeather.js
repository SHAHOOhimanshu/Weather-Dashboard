import { useState, useEffect, useCallback } from 'react';
import { fetchCurrentWeather } from '../services/weatherApi';
import { fetchAirQuality } from '../services/airQualityApi';
import { computeAQI } from '../utils/formatters';

/**
 * Hook to fetch current weather + air quality for a given location & date.
 */
const useWeather = ({ lat, lng, date }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    if (lat === null || lng === null || !date) return;
    setLoading(true);
    setError(null);
    try {
      const [weather, aq] = await Promise.all([
        fetchCurrentWeather(lat, lng, date),
        fetchAirQuality(lat, lng, date).catch(() => null), // AQ is non-critical
      ]);

      // Get current-hour AQ values
      const aqIdx = aq ? Math.min(weather.currentHourIndex, aq.times.length - 1) : -1;
      const pm25Now = aq && aqIdx >= 0 ? (aq.pm25[aqIdx] ?? null) : null;
      const pm10Now = aq && aqIdx >= 0 ? (aq.pm10[aqIdx] ?? null) : null;
      const coNow = aq && aqIdx >= 0 ? (aq.co[aqIdx] ?? null) : null;
      const no2Now = aq && aqIdx >= 0 ? (aq.no2[aqIdx] ?? null) : null;
      const so2Now = aq && aqIdx >= 0 ? (aq.so2[aqIdx] ?? null) : null;
      const aqi = computeAQI(pm25Now);

      // Current temperature = temp at current hour
      const curHr = weather.currentHourIndex;
      const tempNow = weather.hourly.temperature[curHr] ?? null;
      const humidityNow = weather.hourly.humidity[curHr] ?? null;
      const weatherCodeNow = weather.hourly.weatherCode[curHr] ?? null;

      setData({
        // Current snapshot
        current: {
          temperature: tempNow,
          tempMax: weather.daily.tempMax,
          tempMin: weather.daily.tempMin,
          humidity: humidityNow,
          precipitation: weather.daily.precipitation,
          uvIndex: weather.daily.uvIndex,
          sunrise: weather.daily.sunrise,
          sunset: weather.daily.sunset,
          windSpeedMax: weather.daily.windSpeedMax,
          windDirection: weather.daily.windDirection,
          precipProbability: weather.daily.precipProbabilityMax,
          weatherCode: weatherCodeNow,
          aqi,
          pm25: pm25Now,
          pm10: pm10Now,
          co: coNow,
          no2: no2Now,
          so2: so2Now,
        },
        // Hourly arrays for charts
        hourly: weather.hourly,
        aq: aq || { times: [], pm10: [], pm25: [], co: [], no2: [], so2: [], dust: [] },
        currentHourIndex: weather.currentHourIndex,
        timezone: weather.timezone,
      });
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data.');
    } finally {
      setLoading(false);
    }
  }, [lat, lng, date]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, refetch: load };
};

export default useWeather;
