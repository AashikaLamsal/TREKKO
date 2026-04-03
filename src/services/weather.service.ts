
import { WeatherData } from '../types';

export const fetchRegionWeather = async (region: string): Promise<WeatherData> => {
  // Simple student-project logic to simulate different weather per region
  if (region === 'Khumbu' || region === 'Everest') {
    return { temp: -5, condition: 'Snowy', humidity: 20, windSpeed: 25 };
  } else if (region === 'Annapurna') {
    return { temp: 12, condition: 'Sunny', humidity: 40, windSpeed: 10 };
  } else if (region === 'Langtang') {
    return { temp: 8, condition: 'Cloudy', humidity: 50, windSpeed: 15 };
  } else if (region === 'Mustang') {
    return { temp: 15, condition: 'Windy', humidity: 15, windSpeed: 35 };
  }

  return {
    temp: 10,
    condition: 'Clear',
    humidity: 30,
    windSpeed: 12
  };
};
