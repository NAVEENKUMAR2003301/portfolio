import { useEffect, useState } from 'react';
import { api } from '../lib/api';

const FALLBACK = { lat: 12.9716, lon: 77.5946 }; // Bengaluru

export function useWeather() {
  const [state, setState] = useState({ loading: true, data: null, error: null });

  useEffect(() => {
    let cancelled = false;

    const load = async (lat, lon) => {
      try {
        const data = await api.getWeather(lat, lon);
        if (!cancelled) setState({ loading: false, data, error: null });
      } catch (error) {
        if (!cancelled) setState({ loading: false, data: null, error: error.message });
      }
    };

    if (!navigator.geolocation) {
      load(FALLBACK.lat, FALLBACK.lon);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => load(pos.coords.latitude, pos.coords.longitude),
      () => load(FALLBACK.lat, FALLBACK.lon),
      { timeout: 8000 }
    );

    return () => { cancelled = true; };
  }, []);

  return state;
}