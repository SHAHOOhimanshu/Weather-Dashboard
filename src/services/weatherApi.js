import {
  WEATHER_BASE_URL,
  HOURLY_WEATHER_VARS,
  DAILY_WEATHER_VARS,
} from '../constants/api';

/**
 * Fetch current + hourly weather for a given lat/lng and date.
 * Returns normalized data object.
 */
export const fetchCurrentWeather = async (lat, lng, date) => {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lng,
    daily: DAILY_WEATHER_VARS,
    hourly: HOURLY_WEATHER_VARS,
    start_date: date,
    end_date: date,
    timezone: 'auto',
  });

  const res = await fetch(`${WEATHER_BASE_URL}/forecast?${params}`);
  if (!res.ok) throw new Error(`Weather API error: ${res.status}`);
  const json = await res.json();

  const d = json.daily;
  const h = json.hourly;

  return {
    daily: {
      tempMax: d.temperature_2m_max?.[0] ?? null,
      tempMin: d.temperature_2m_min?.[0] ?? null,
      precipitation: d.precipitation_sum?.[0] ?? null,
      windSpeedMax: d.wind_speed_10m_max?.[0] ?? null,
      windDirection: d.wind_direction_10m_dominant?.[0] ?? null,
      uvIndex: d.uv_index_max?.[0] ?? null,
      sunrise: d.sunrise?.[0] ?? null,
      sunset: d.sunset?.[0] ?? null,
      precipProbabilityMax: d.precipitation_probability_max?.[0] ?? null,
    },
    hourly: {
      times: h.time ?? [],
      temperature: h.temperature_2m ?? [],
      humidity: h.relative_humidity_2m ?? [],
      precipitation: h.precipitation ?? [],
      visibility: h.visibility ?? [],
      windSpeed: h.wind_speed_10m ?? [],
      precipProbability: h.precipitation_probability ?? [],
      weatherCode: h.weather_code ?? [],
    },
    timezone: json.timezone,
    currentHourIndex: getCurrentHourIndex(h.time ?? []),
  };
};

/**
 * Fetch historical weather over a date range.
 */
export const fetchHistoricalWeather = async (lat, lng, startDate, endDate) => {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lng,
    daily: DAILY_WEATHER_VARS,
    start_date: startDate,
    end_date: endDate,
    timezone: 'auto',
  });

  const res = await fetch(`${WEATHER_BASE_URL}/forecast?${params}`);
  if (!res.ok) {
    // Try archive API for past dates
    const archiveRes = await fetch(`${WEATHER_BASE_URL}/archive?${params}`);
    if (!archiveRes.ok) throw new Error(`Historical API error: ${archiveRes.status}`);
    return normalizeHistorical(await archiveRes.json());
  }
  return normalizeHistorical(await res.json());
};

function normalizeHistorical(json) {
  const d = json.daily;
  const times = d.time ?? [];
  return {
    times,
    tempMax: d.temperature_2m_max ?? [],
    tempMin: d.temperature_2m_min ?? [],
    tempMean: times.map((_, i) => {
      const max = d.temperature_2m_max?.[i];
      const min = d.temperature_2m_min?.[i];
      if (max !== null && min !== null && max !== undefined && min !== undefined)
        return Math.round(((max + min) / 2) * 10) / 10;
      return null;
    }),
    precipitation: d.precipitation_sum ?? [],
    windSpeedMax: d.wind_speed_10m_max ?? [],
    windDirection: d.wind_direction_10m_dominant ?? [],
    uvIndex: d.uv_index_max ?? [],
    sunrise: d.sunrise ?? [],
    sunset: d.sunset ?? [],
    precipProbabilityMax: d.precipitation_probability_max ?? [],
  };
}

function getCurrentHourIndex(times) {
  const now = new Date();
  const currentHour = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}T${String(now.getHours()).padStart(2, '0')}:00`;
  const idx = times.indexOf(currentHour);
  return idx >= 0 ? idx : 0;
}
