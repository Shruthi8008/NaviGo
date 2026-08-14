import { useState, useEffect } from 'react';

export function useGeolocation() {
  const [location, setLocation] = useState({
    lat: 12.9716,
    lng: 77.5946,
    loaded: true,
    isRealGPS: false,
  });

  useEffect(() => {
    if (!('geolocation' in navigator)) return;

    const watcher = navigator.geolocation.watchPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          loaded: true,
          isRealGPS: true,
        });
      },
      (err) => {
        console.warn('[Geolocation] Defaulting to fallback coords:', err.message);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 5000 }
    );

    return () => navigator.geolocation.clearWatch(watcher);
  }, []);

  return location;
}
