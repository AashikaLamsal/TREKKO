
import React from 'react';
import { Clock, TrendingUp, MapPin, ChevronRight, Activity } from 'lucide-react';
import { Trek } from '../../types';

interface TrekCardProps {
  trek: Trek;
  onClick: (trek: Trek) => void;
}

const TrekCard: React.FC<TrekCardProps> = ({ trek, onClick }) => {
  const diffColors: Record<string, string> = {
    'Easy': 'bg-green-500',
    'Moderate': 'bg-nepalBlue',
    'Hard': 'bg-nepalRed',
    'Extreme': 'bg-black'
  };

  return (
    <div
      className="bg-white rounded-[2.5rem] shadow-sm overflow-hidden cursor-pointer group hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 flex flex-col border border-gray-50"
      onClick={() => onClick(trek)}
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={trek.image}
          alt={trek.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className={`absolute top-6 left-6 ${diffColors[trek.difficulty]} text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg`}>
          {trek.difficulty}
        </div>
        <div className="absolute bottom-6 left-6 text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-1">Max Elevation</p>
          <p className="text-xl font-black">{trek.maxAltitude}m</p>
        </div>
      </div>

      <div className="p-8 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="flex items-center text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1">
              <MapPin size={10} className="mr-1 text-nepalRed" /> {trek.region} Sector
            </div>
            <h3 className="text-2xl font-black text-gray-900 group-hover:text-nepalRed transition-colors leading-tight">{trek.name}</h3>
          </div>
        </div>

        <p className="text-gray-500 text-sm font-medium line-clamp-2 mb-8 leading-relaxed">
          {trek.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-50">
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-gray-900">
              <Clock size={16} className="text-nepalRed mr-2" />
              <span className="text-sm font-black">{trek.days}d</span>
            </div>
            <div className="flex items-center text-gray-900">
              <Activity size={16} className="text-nepalBlue mr-2" />
              <span className="text-sm font-black">{trek.difficulty[0]}</span>
            </div>
          </div>
          <div className="bg-gray-50 p-2.5 rounded-2xl group-hover:bg-nepalRed group-hover:text-white transition-all">
            <ChevronRight size={18} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrekCard;
