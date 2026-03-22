import { AIR_QUALITY_BASE_URL, AIR_QUALITY_VARS } from '../constants/api';

/**
 * Fetch hourly air quality data for a given lat/lng and date.
 */
export const fetchAirQuality = async (lat, lng, date) => {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lng,
    hourly: AIR_QUALITY_VARS,
    start_date: date,
    end_date: date,
    timezone: 'auto',
  });

  const res = await fetch(`${AIR_QUALITY_BASE_URL}/air-quality?${params}`);
  if (!res.ok) throw new Error(`Air Quality API error: ${res.status}`);
  const json = await res.json();
  const h = json.hourly;

  return {
    times: h.time ?? [],
    pm10: h.pm10 ?? [],
    pm25: h.pm2_5 ?? [],
    co: h.carbon_monoxide ?? [],
    no2: h.nitrogen_dioxide ?? [],
    so2: h.sulphur_dioxide ?? [],
    dust: h.dust ?? [],
  };
};

/**
 * Fetch historical daily-mean air quality data.
 */
export const fetchHistoricalAirQuality = async (lat, lng, startDate, endDate) => {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lng,
    hourly: 'pm10,pm2_5',
    start_date: startDate,
    end_date: endDate,
    timezone: 'auto',
  });

  const res = await fetch(`${AIR_QUALITY_BASE_URL}/air-quality?${params}`);
  if (!res.ok) throw new Error(`Historical AQ API error: ${res.status}`);
  const json = await res.json();
  const h = json.hourly;

  // Group hourly values by day and compute daily mean
  const times = h.time ?? [];
  const pm10Raw = h.pm10 ?? [];
  const pm25Raw = h.pm2_5 ?? [];

  const dayMap = {};
  times.forEach((t, i) => {
    const day = t.slice(0, 10);
    if (!dayMap[day]) dayMap[day] = { pm10: [], pm25: [] };
    if (pm10Raw[i] !== null && pm10Raw[i] !== undefined) dayMap[day].pm10.push(pm10Raw[i]);
    if (pm25Raw[i] !== null && pm25Raw[i] !== undefined) dayMap[day].pm25.push(pm25Raw[i]);
  });

  const days = Object.keys(dayMap).sort();
  const avg = (arr) => arr.length ? Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 10) / 10 : null;

  return {
    times: days,
    pm10: days.map((d) => avg(dayMap[d].pm10)),
    pm25: days.map((d) => avg(dayMap[d].pm25)),
  };
};
