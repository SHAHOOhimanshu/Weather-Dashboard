import { useState, useEffect, useCallback } from 'react';
import { fetchHistoricalWeather } from '../services/weatherApi';
import { fetchHistoricalAirQuality } from '../services/airQualityApi';
import { MAX_HISTORICAL_DAYS } from '../constants/api';
import { differenceInDays, parseISO } from 'date-fns';

/**
 * Hook to fetch historical weather + air quality for a date range.
 * Limits to MAX_HISTORICAL_DAYS (2 years).
 */
const useHistoricalWeather = ({ lat, lng, startDate, endDate }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    if (lat === null || lng === null || !startDate || !endDate) return;

    const daysDiff = differenceInDays(parseISO(endDate), parseISO(startDate));
    if (daysDiff < 0) {
      setError('End date must be after start date.');
      return;
    }
    if (daysDiff > MAX_HISTORICAL_DAYS) {
      setError(`Date range cannot exceed ${MAX_HISTORICAL_DAYS} days (2 years).`);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const [weather, aq] = await Promise.all([
        fetchHistoricalWeather(lat, lng, startDate, endDate),
        fetchHistoricalAirQuality(lat, lng, startDate, endDate).catch(() => null),
      ]);

      setData({ weather, aq });
    } catch (err) {
      setError(err.message || 'Failed to fetch historical data.');
    } finally {
      setLoading(false);
    }
  }, [lat, lng, startDate, endDate]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, refetch: load };
};

export default useHistoricalWeather;
