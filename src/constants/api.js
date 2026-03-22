// Open-Meteo API base URLs
export const WEATHER_BASE_URL = 'https://api.open-meteo.com/v1';
export const AIR_QUALITY_BASE_URL = 'https://air-quality-api.open-meteo.com/v1';
export const GEOCODING_BASE_URL = 'https://geocoding-api.open-meteo.com/v1';

// Default coordinates (New Delhi, India)
export const DEFAULT_LOCATION = {
  lat: 28.6139,
  lng: 77.2090,
  city: 'New Delhi',
};

// Max historical range (2 years in days)
export const MAX_HISTORICAL_DAYS = 730;

// Weather variables to fetch for current/hourly
export const HOURLY_WEATHER_VARS = [
  'temperature_2m',
  'relative_humidity_2m',
  'precipitation',
  'visibility',
  'wind_speed_10m',
  'precipitation_probability',
  'weather_code',
].join(',');

export const DAILY_WEATHER_VARS = [
  'temperature_2m_max',
  'temperature_2m_min',
  'precipitation_sum',
  'wind_speed_10m_max',
  'wind_direction_10m_dominant',
  'uv_index_max',
  'sunrise',
  'sunset',
  'precipitation_probability_max',
].join(',');

export const AIR_QUALITY_VARS = [
  'pm10',
  'pm2_5',
  'carbon_monoxide',
  'nitrogen_dioxide',
  'sulphur_dioxide',
  'dust',
].join(',');

// AQI breakpoints (US EPA PM2.5)
export const AQI_BREAKPOINTS = [
  { min: 0,   max: 12.0,  aqiMin: 0,   aqiMax: 50 },
  { min: 12.1, max: 35.4, aqiMin: 51,  aqiMax: 100 },
  { min: 35.5, max: 55.4, aqiMin: 101, aqiMax: 150 },
  { min: 55.5, max: 150.4, aqiMin: 151, aqiMax: 200 },
  { min: 150.5, max: 250.4, aqiMin: 201, aqiMax: 300 },
  { min: 250.5, max: 500.4, aqiMin: 301, aqiMax: 500 },
];

export const AQI_CATEGORIES = [
  { max: 50,  label: 'Good',          color: '#10b981' },
  { max: 100, label: 'Moderate',      color: '#f59e0b' },
  { max: 150, label: 'Unhealthy (Sensitive)', color: '#f97316' },
  { max: 200, label: 'Unhealthy',     color: '#ef4444' },
  { max: 300, label: 'Very Unhealthy', color: '#8b5cf6' },
  { max: 500, label: 'Hazardous',     color: '#dc2626' },
];
