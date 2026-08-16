
import React from 'react';
import { Cloud, Sun, Wind, Droplets } from 'lucide-react';
import { WeatherData } from '../../types';

interface WeatherWidgetProps {
  weather: WeatherData;
  region: string;
}

const WeatherWidget: React.FC<WeatherWidgetProps> = ({ weather, region }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="bg-nepalBlue p-4 text-white flex justify-between items-center">
        <span className="text-xs font-bold uppercase tracking-widest">Real-time Weather</span>
        <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded">OpenWeather API</span>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            {weather.condition.includes('Sun') ? <Sun className="text-yellow-500 w-12 h-12" /> : <Cloud className="text-gray-400 w-12 h-12" />}
            <div>
              <p className="text-3xl font-bold text-gray-900">{weather.temp}°C</p>
              <p className="text-sm font-medium text-gray-500 capitalize">{weather.condition}</p>
            </div>
          </div>
          <div className="text-right">
             <p className="font-bold text-gray-900">{region}</p>
             <p className="text-xs text-gray-500">Himalayan Station</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Wind size={16} className="text-nepalBlue" />
            <span>Wind: {weather.windSpeed} km/h</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Droplets size={16} className="text-nepalBlue" />
            <span>Humid: {weather.humidity}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
