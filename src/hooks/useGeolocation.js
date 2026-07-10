import { useCallback, useState } from "react";

export function useGeolocation() {
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState(null);

  const locate = useCallback(() => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        const err = new Error("Geolocation isn't supported in this browser.");
        setError(err.message);
        reject(err);
        return;
      }

      setLocating(true);
      setError(null);

      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocating(false);
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
        },
        (geoError) => {
          setLocating(false);
          const message =
            geoError.code === geoError.PERMISSION_DENIED
              ? "Location access was denied. Enable it in your browser settings."
              : "Couldn't determine your location. Try searching for a city instead.";
          setError(message);
          reject(new Error(message));
        },
        { enableHighAccuracy: false, timeout: 8000 }
      );
    });
  }, []);

  return { locate, locating, error };
}
