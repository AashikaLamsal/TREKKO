
import { useState, useEffect } from 'react';
import { WeatherData } from '../types/api';

export const useWeather = (region: string) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulated weather fetch
    const timer = setTimeout(() => {
      setWeather({
        temp: Math.floor(Math.random() * 15) - 2, // -2 to 13 degrees
        condition: ['Sunny', 'Partly Cloudy', 'Snowy'][Math.floor(Math.random() * 3)],
        humidity: 40 + Math.floor(Math.random() * 20),
        windSpeed: 10 + Math.floor(Math.random() * 25)
      });
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [region]);

  return { weather, loading };
};
