import { useState, useEffect } from 'react';
import { DEFAULT_LOCATION } from '../constants/api';

/**
 * Custom hook to get browser geolocation.
 * Falls back to DEFAULT_LOCATION on error/denial.
 */
const useGeolocation = () => {
  const [state, setState] = useState({
    lat: null,
    lng: null,
    city: null,
    loading: true,
    error: null,
    permissionDenied: false,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setState({
        ...DEFAULT_LOCATION,
        loading: false,
        error: 'Geolocation not supported by this browser.',
        permissionDenied: false,
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        let cityName = null;
        try {
          const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`);
          if (res.ok) {
            const data = await res.json();
            const localName = data.city || data.locality || data.principalSubdivision;
            if (localName) cityName = data.countryCode ? `${localName}, ${data.countryCode}` : localName;
          }
        } catch (e) {
          console.error("Reverse geocoding failed", e);
        }

        setState({
          lat: latitude,
          lng: longitude,
          city: cityName,
          loading: false,
          error: null,
          permissionDenied: false,
        });
      },
      (err) => {
        const denied = err.code === err.PERMISSION_DENIED;
        setState({
          lat: DEFAULT_LOCATION.lat,
          lng: DEFAULT_LOCATION.lng,
          city: DEFAULT_LOCATION.city,
          loading: false,
          error: denied ? 'Location permission denied.' : err.message,
          permissionDenied: denied,
        });
      },
      { timeout: 8000, enableHighAccuracy: false }
    );
  }, []);

  const setManualLocation = ({ lat, lng, city }) => {
    setState({ lat, lng, city, loading: false, error: null, permissionDenied: false });
  };

  return { ...state, setManualLocation };
};

export default useGeolocation;
