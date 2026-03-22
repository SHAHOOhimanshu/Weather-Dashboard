# Weather Dashboard

A production-ready, fully responsive ReactJS Weather Dashboard presenting real-time, hourly, and historical weather along with Air Quality metrics.

![Dark Mode UI](https://via.placeholder.com/800x400.png?text=WeatherScope+Dashboard)

## ✨ Features

- **Auto Location Detection**: Uses browser Geolocation API to auto-fetch your weather.
- **Smart Fallback**: If location is denied, the integrated Open-Meteo Geocoding search kicks in.
- **Comprehensive Weather Metrics**: Temperature, Atmospheric, Sun Cycle, Wind, and full AQI (PM10, PM2.5, CO, NO2, SO2).
- **Interactive Hourly Charts**: 6 detailed interactive Recharts components with tooltips and horizontal brushing/zooming.
- **Historical Trends**: A dedicated page for querying up to 2 years of daily historical weather and air quality.
- **Modern UI**: Polished glassmorphism design system using Tailwind CSS, entirely dark-mode native.

## 🛠️ Tech Stack

- **Framework**: [ReactJS 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Routing**: [React Router v6](https://reactrouter.com/)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **API**: [Open-Meteo API](https://open-meteo.com/) (Free, no keys required)
- **Dates**: `react-datepicker` + `date-fns`

## 🚀 Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

3. **Build for production**
   ```bash
   npm run build
   ```

## 📂 Project Structure

- `src/components`: Reusable UI elements (Navbar, WeatherCard) and lazy-loaded charts.
- `src/pages`: Top-level assemblies for `/` and `/historical`.
- `src/services`: Fetch logic for Open-Meteo endpoints (weather and AQI).
- `src/hooks`: Custom React hooks connecting geolocation and API caching logic.
- `src/utils`: Helper formatters for time zones (IST), conversions, and WMO weather codes.

## 🌐 Deployment

This project is built with Vite and exports a standard static HTML/JS bundle. It is fully deployable to **Vercel**, **Netlify**, or **GitHub Pages**.

**To deploy to Vercel/Netlify:**
1. Connect this GitHub repository.
2. Set Build Command: `npm run build`
3. Set Output Directory: `dist`

---
*Built with ❤️ utilizing the free Open-Meteo API payload.*
