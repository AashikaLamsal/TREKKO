
import React from 'react';
import { Mountain, Map, Thermometer, ShieldCheck, Navigation, Sparkles, ChevronRight } from 'lucide-react';
import { ViewState } from '../types';

interface HomeProps {
  setView: (view: ViewState) => void;
}

const Home: React.FC<HomeProps> = ({ setView }) => {
  return (
    <div className="min-h-screen bg-black overflow-x-hidden">
      {/* Hero Section */}
      <div className="relative h-screen w-full flex items-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2671"
          alt="Himalayas"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"></div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-12 md:pt-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold uppercase tracking-widest mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-nepalRed mr-2.5 shadow-[0_0_10px_#DC143C] animate-pulse"></span>
              Smart Travel Assistant v1.0
            </div>

            {/* Fix: Adjusted font sizes and leading to prevent overlap */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-[1.2] md:leading-[1.1] tracking-tight">
              Explore with <br /> <span className="text-white">Trekko</span>
            </h1>

            <p className="text-lg text-white/90 mb-12 max-w-lg font-medium leading-relaxed">
              Your smart companion for the Himalayas. <span className="text-white font-bold">Trekko</span> integrates real-time maps, weather updates, and itinerary planning into one seamless experience.
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <button
                onClick={() => setView(ViewState.PLANNER)}
                className="px-8 py-4 bg-nepalRed text-white font-bold rounded-2xl shadow-2xl hover:bg-red-700 transition-all flex items-center group active:scale-95"
              >
                <Navigation className="mr-3 w-5 h-5 group-hover:rotate-12 transition-transform" />
                Start Planning
              </button>
              <button
                onClick={() => setView(ViewState.GEMS)}
                className="px-8 py-4 bg-white/10 backdrop-blur-xl border border-white/20 text-white font-bold rounded-2xl hover:bg-white/20 transition-all flex items-center group active:scale-95"
              >
                <Sparkles className="mr-3 text-yellow-400 w-5 h-5 group-hover:scale-110 transition-transform" />
                Hidden Gems
                <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Capabilities Section */}
      <section className="relative z-20 bg-white pt-24 pb-32 rounded-t-[4rem] -mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-nepalRed font-bold uppercase tracking-widest text-sm mb-4">Unmatched Capability</h2>
            <h3 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight">Built for the Extremes</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            <FeatureCard icon={<Map className="text-nepalRed" />} title="Global Mapping" desc="Exact location even in deep valleys with map caching and offline capability." />
            <FeatureCard icon={<Thermometer className="text-nepalBlue" />} title="Weather Tracking" desc="Real-time updates from mountain weather stations for maximum safety." />
            <FeatureCard icon={<ShieldCheck className="text-gray-900" />} title="Verified Safety" desc="Database of hospitals, rescue points, and local emergency services." />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-16 text-white/50 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center">
            <div className="bg-white/10 p-2 rounded-lg mr-3">
              <Mountain size={20} className="text-white" />
            </div>
            <span className="text-xl font-black text-white tracking-tighter">TREKKO</span>
          </div>
          <div className="text-center md:text-right text-xs">
            <p className="uppercase tracking-widest font-bold text-white/30 mb-2">Final Project • Smart Travel Assistance</p>
            <p>© 2024 Trekko Expedition. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }: any) => (
  <div className="p-10 rounded-[2.5rem] bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform">{icon}</div>
    <h4 className="text-2xl font-bold text-gray-900 mb-4">{title}</h4>
    <p className="text-gray-500 leading-relaxed font-medium">{desc}</p>
  </div>
);

export default Home;
