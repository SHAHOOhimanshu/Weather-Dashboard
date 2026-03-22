import { format, parseISO } from 'date-fns';
import { AQI_BREAKPOINTS, AQI_CATEGORIES } from '../constants/api';

// Format ISO datetime string
export const formatTime = (isoString) => {
  if (!isoString) return '--';
  return format(parseISO(isoString), 'HH:mm');
};

export const formatDate = (isoString) => {
  if (!isoString) return '--';
  return format(parseISO(isoString), 'dd MMM yyyy');
};

export const formatDateShort = (isoString) => {
  if (!isoString) return '--';
  return format(parseISO(isoString), 'dd MMM');
};

// Convert epoch seconds to IST time string
export const epochToIST = (epochSeconds) => {
  if (!epochSeconds) return '--';
  const date = new Date(epochSeconds * 1000);
  return date.toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

// Convert ISO sunrise/sunset strings to IST
export const toIST = (isoString) => {
  if (!isoString) return '--';
  const date = new Date(isoString);
  return date.toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

// Temperature conversions
export const celsiusToFahrenheit = (c) => {
  if (c === null || c === undefined) return null;
  return Math.round(((c * 9) / 5 + 32) * 10) / 10;
};

export const convertTemp = (value, unit) => {
  if (value === null || value === undefined) return '--';
  if (unit === 'F') return `${celsiusToFahrenheit(value)}°F`;
  return `${Math.round(value * 10) / 10}°C`;
};

export const convertTempValue = (value, unit) => {
  if (value === null || value === undefined) return null;
  if (unit === 'F') return celsiusToFahrenheit(value);
  return Math.round(value * 10) / 10;
};

// Round to 1 decimal
export const round1 = (v) => (v !== null && v !== undefined ? Math.round(v * 10) / 10 : null);

// Compute AQI from PM2.5 (US EPA formula)
export const computeAQI = (pm25) => {
  if (pm25 === null || pm25 === undefined || pm25 < 0) return null;
  for (const bp of AQI_BREAKPOINTS) {
    if (pm25 >= bp.min && pm25 <= bp.max) {
      const aqi =
        ((bp.aqiMax - bp.aqiMin) / (bp.max - bp.min)) * (pm25 - bp.min) + bp.aqiMin;
      return Math.round(aqi);
    }
  }
  return 500; // Hazardous beyond scale
};

export const getAQICategory = (aqi) => {
  if (aqi === null || aqi === undefined) return { label: 'N/A', color: '#64748b' };
  for (const cat of AQI_CATEGORIES) {
    if (aqi <= cat.max) return cat;
  }
  return { label: 'Hazardous', color: '#dc2626' };
};

// Wind direction degrees → cardinal
export const degToCardinal = (deg) => {
  if (deg === null || deg === undefined) return '--';
  const dirs = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
  return dirs[Math.round(deg / 22.5) % 16];
};

// UV index → category
export const getUVCategory = (uv) => {
  if (uv <= 2) return { label: 'Low', color: '#10b981' };
  if (uv <= 5) return { label: 'Moderate', color: '#f59e0b' };
  if (uv <= 7) return { label: 'High', color: '#f97316' };
  if (uv <= 10) return { label: 'Very High', color: '#ef4444' };
  return { label: 'Extreme', color: '#8b5cf6' };
};

// Visibility: meters → km
export const metersToKm = (m) => (m !== null && m !== undefined ? (m / 1000).toFixed(1) : '--');

// Clamp date to today
export const clampToToday = (dateStr) => {
  const today = new Date().toISOString().slice(0, 10);
  return dateStr > today ? today : dateStr;
};

// Format hourly data for charts
export const buildHourlyChartData = (times, values, unit = '') =>
  times.map((t, i) => ({
    time: format(parseISO(t), 'HH:mm'),
    value: round1(values[i]),
    unit,
  }));
