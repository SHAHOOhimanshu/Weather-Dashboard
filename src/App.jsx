import { Routes, Route } from 'react-router-dom';
import useGeolocation from './hooks/useGeolocation';
import Navbar from './components/Navbar';
import LocationSearch from './components/LocationSearch';
import CurrentWeatherPage from './pages/CurrentWeatherPage';
import HistoricalWeatherPage from './pages/HistoricalWeatherPage';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  const { lat, lng, city, loading, permissionDenied, setManualLocation } = useGeolocation();

  return (
    <>
      <Navbar locationName={loading ? 'Auto-detecting...' : (city || 'My Location')} />
      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-6 pb-20">
        <ErrorBoundary>
          {loading ? (
            <div className="flex items-center justify-center h-64 animate-pulse">
              <div className="w-10 h-10 border-4 border-accent-blue border-t-transparent rounded-full animate-spin" />
            </div>
          ) : permissionDenied && !lat ? (
            <div className="max-w-xl mx-auto mt-10">
              <LocationSearch onLocationSelect={setManualLocation} />
            </div>
          ) : lat && lng ? (
            <Routes>
              <Route path="/" element={<CurrentWeatherPage lat={lat} lng={lng} locationName={city} />} />
              <Route path="/historical" element={<HistoricalWeatherPage lat={lat} lng={lng} locationName={city} />} />
            </Routes>
          ) : (
            <div className="text-center text-slate-400 mt-20">
              <p>Unable to determine location.</p>
              <div className="max-w-xl mx-auto mt-6">
                <LocationSearch onLocationSelect={setManualLocation} />
              </div>
            </div>
          )}
        </ErrorBoundary>
      </main>
    </>
  );
}

export default App;
