
import { useState, useEffect } from 'react';
import { WeatherData } from '../types';

export const useWeatherLogic = (region: string) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setWeather({
        temp: 5,
        condition: 'Sunny',
        humidity: 45,
        windSpeed: 12
      });
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [region]);

  return { weather, loading };
};
