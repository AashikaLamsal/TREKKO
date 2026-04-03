
import React from 'react';
import { Compass, Sparkles, Navigation, ChevronRight } from 'lucide-react';
import { ViewState } from '../../types';

// This is the big hero section on the home page
interface HeroProps {
  setView: (view: ViewState) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-center bg-gray-900">

      {/* Background Image - Simplified overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2671"
          alt="Himalayas"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <div className="max-w-2xl">

          {/* Simple Project Badge */}
          <div className="inline-block px-4 py-1 bg-nepalBlue text-white text-xs font-bold uppercase rounded-md mb-6 border border-white">
            Nepal Travel Guide Project
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tighter">
            Plan Your Next <br />
            <span className="text-nepalRed">Nepal Trek</span>
          </h1>

          <p className="text-lg text-gray-200 mb-10 leading-relaxed font-medium">
            This project helps you find the best trekking trails in Nepal.
            I built this using React for the frontend and Node.js for the backend API.
          </p>

          {/* Simplified Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-16">
            <button
              onClick={() => setView(ViewState.PLANNER)}
              className="px-8 py-4 bg-nepalRed text-white font-bold rounded-lg hover:bg-red-700 transition-colors flex items-center shadow-lg border-2 border-nepalBlue"
            >
              <Navigation className="mr-2 w-5 h-5" />
              My Planner
            </button>

            <button
              onClick={() => setView(ViewState.GEMS)}
              className="px-8 py-4 bg-white text-nepalBlue font-bold rounded-lg hover:bg-gray-100 transition-all flex items-center shadow-lg border-2 border-nepalBlue"
            >
              <Sparkles className="mr-2 text-nepalRed w-5 h-5" />
              Explore Gems
            </button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/20">
            <div className="text-white">
              <div className="text-2xl font-bold">100%</div>
              <div className="text-xs text-gray-400 uppercase font-black">Accuracy</div>
            </div>
            <div className="text-white">
              <div className="text-2xl font-bold">Local</div>
              <div className="text-xs text-gray-400 uppercase font-black">Guides</div>
            </div>
            <div className="text-white">
              <div className="text-2xl font-bold">Secure</div>
              <div className="text-xs text-gray-400 uppercase font-black">Platform</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
