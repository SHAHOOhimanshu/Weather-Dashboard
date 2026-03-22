import { useState } from 'react';
import { GEOCODING_BASE_URL } from '../constants/api';

const LocationSearch = ({ onLocationSelect }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const search = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    setResults([]);
    try {
      const res = await fetch(
        `${GEOCODING_BASE_URL}/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`
      );
      if (!res.ok) throw new Error('Geocoding failed');
      const data = await res.json();
      if (!data.results?.length) {
        setError('No locations found. Try a different city name.');
      } else {
        setResults(data.results);
      }
    } catch {
      setError('Could not search locations. Check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const select = (loc) => {
    onLocationSelect({
      lat: loc.latitude,
      lng: loc.longitude,
      city: `${loc.name}${loc.admin1 ? ', ' + loc.admin1 : ''}, ${loc.country}`,
    });
    setQuery('');
    setResults([]);
  };

  return (
    <div className="glass-card border-accent-amber/30 bg-accent-amber/5 p-4 animate-fade-in">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">📍</span>
        <div>
          <h3 className="text-sm font-semibold text-slate-200">Set Your Location</h3>
          <p className="text-xs text-slate-500">Location permission was denied — search for a city below.</p>
        </div>
      </div>
      <form onSubmit={search} className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search city, e.g. London..."
          className="input-field flex-1"
        />
        <button type="submit" disabled={loading} className="btn-primary shrink-0">
          {loading ? (
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          )}
          Search
        </button>
      </form>

      {error && <p className="text-xs text-accent-rose mt-2">{error}</p>}

      {results.length > 0 && (
        <ul className="mt-2 space-y-1 max-h-48 overflow-y-auto">
          {results.map((loc) => (
            <li key={loc.id}>
              <button
                onClick={() => select(loc)}
                className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/10 transition-colors duration-150 flex items-center gap-2"
              >
                <span className="text-base">📍</span>
                <span>
                  <span className="font-medium text-slate-200">{loc.name}</span>
                  {loc.admin1 && <span className="text-slate-500">, {loc.admin1}</span>}
                  <span className="text-slate-500">, {loc.country}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LocationSearch;
