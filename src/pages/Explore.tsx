
import React, { useState, useMemo } from 'react';
import TrekCard from '../components/trek/TrekCard';
import { MOCK_TREKS } from '../data/mockData';
import { Trek } from '../types';
import { Search, Filter, SlidersHorizontal, MapPin, Navigation, Star, Clock } from 'lucide-react';

interface Props { onTrekSelect: (trek: Trek) => void; }

const Explore: React.FC<Props> = ({ onTrekSelect }) => {
  const [treks, setTreks] = React.useState<Trek[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [durationCategory, setDurationCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [activeRegion, setActiveRegion] = useState('All');
  const [activeDifficulty, setActiveDifficulty] = useState('All');
  const [sortBy, setSortBy] = useState<'default' | 'days' | 'difficulty'>('default');
  React.useEffect(() => {
    fetch('http://localhost:5001/api/treks')
      .then(res => res.json())
      .then(data => {
        setTreks(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Fetch error:', err);
        setLoading(false);
      });
  }, []);

  const regions = useMemo(() => ['All', ...new Set(treks.map(t => t.region))], [treks]);
  const difficulties = ['All', 'Moderate', 'Hard', 'Extreme'];

  const filteredTreks = useMemo(() => {
    let result = treks.filter(trek => {
      const matchesSearch = trek.name.toLowerCase().includes(search.toLowerCase()) ||
        trek.region.toLowerCase().includes(search.toLowerCase());
      const matchesRegion = activeRegion === 'All' || trek.region === activeRegion;
      const matchesDiff = activeDifficulty === 'All' || trek.difficulty === activeDifficulty;
      
      // NEW DURATIONS LOGIC:
      let matchesDuration = true;
      if (durationCategory === 'Short') matchesDuration = trek.days <= 5;
      else if (durationCategory === 'Moderate') matchesDuration = trek.days > 5 && trek.days <= 12;
      else if (durationCategory === 'Long') matchesDuration = trek.days > 12;

      return matchesSearch && matchesRegion && matchesDiff && matchesDuration;
    });

    if (sortBy === 'days') {
      result = [...result].sort((a, b) => a.days - b.days);
    }

    return result;
  }, [search, activeRegion, activeDifficulty, durationCategory, sortBy, treks]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-nepalRed"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F9FA] pt-32 px-6 pb-24">
      <div className="max-w-7xl mx-auto">
        {/* Figure 2: Caption Placeholder */}
        <p className="text-[10px] text-gray-400 font-bold mb-4 uppercase">Figure 2: Trek exploration interface showing available trekking routes.</p>

        {/* Advanced Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div className="flex-1">
            <div className="inline-flex items-center px-3 py-1 bg-nepalRed/10 rounded-lg text-nepalRed text-[10px] font-black uppercase tracking-widest mb-4">
              <Navigation size={12} className="mr-2" /> Live Trail Database
            </div>
            {/* Fix: Reduced tracking-tighter and adjusted leading to avoid overlapping text */}
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-4 tracking-tight leading-tight">
              Find Your <span className="text-nepalBlue">Summit</span>
            </h1>
            <p className="text-gray-500 font-medium text-lg max-w-xl leading-relaxed">
              Browsing {MOCK_TREKS.length} verified Himalayan routes with live weather sync and community reviews.
            </p>
          </div>

          <div className="w-full lg:w-[450px]">
            <div className="relative group">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                <Search className="text-gray-400 group-focus-within:text-nepalRed transition-colors" size={22} />
              </div>
              <input
                type="text"
                placeholder="Search Everest, Annapurna, Manaslu..."
                className="w-full pl-14 pr-6 py-5 bg-white border-2 border-transparent rounded-[2rem] shadow-xl shadow-gray-200/50 focus:outline-none focus:border-nepalRed/20 transition-all font-bold text-gray-800"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Refined Tiered Filter System */}
        <div className="bg-white/80 backdrop-blur-md rounded-[3rem] p-10 shadow-2xl shadow-gray-200/40 border border-white mb-16 space-y-10">
          
          {/* Tier 1: Duration Tabs (Main Focus) */}
          <div className="flex justify-center">
            <div className="bg-gray-100/50 p-2 rounded-2xl flex gap-2">
              {['All', 'Short', 'Moderate', 'Long'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setDurationCategory(cat)}
                  className={`px-8 py-3 rounded-xl text-xs font-black transition-all ${durationCategory === cat 
                    ? 'bg-white text-nepalRed shadow-md scale-105' 
                    : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {cat.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-gray-100 to-transparent"></div>

          {/* Tier 2: Regions & Sort (Secondary Focus) */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Regions - Horizontal Scroll to prevent wrapping "traffic" */}
            <div className="flex items-center space-x-4 w-full lg:w-auto overflow-x-auto pb-4 lg:pb-0 scrollbar-hide">
              <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest flex-shrink-0">Regions:</span>
              <div className="flex gap-2">
                {regions.map(region => (
                  <button
                    key={region}
                    onClick={() => setActiveRegion(region)}
                    className={`px-5 py-2 rounded-full text-[11px] font-bold whitespace-nowrap transition-all border ${activeRegion === region 
                      ? 'bg-nepalBlue border-nepalBlue text-white shadow-lg' 
                      : 'bg-white border-gray-100 text-gray-500 hover:border-nepalBlue/30'
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort & Stats */}
            <div className="flex items-center space-x-8 px-6 py-2 bg-gray-50/50 rounded-full border border-gray-100 flex-shrink-0">
               <button
                onClick={() => setSortBy(sortBy === 'days' ? 'default' : 'days')}
                className={`flex items-center space-x-2 text-[11px] font-black tracking-tight transition-colors ${sortBy === 'days' ? 'text-nepalRed' : 'text-gray-400'}`}
              >
                <Clock size={14} /> <span>SHORTEST FIRST</span>
              </button>
              <div className="w-px h-4 bg-gray-200"></div>
              <button className="flex items-center space-x-2 text-[11px] font-black tracking-tight text-gray-400">
                <Star size={14} /> <span>TOP RATED</span>
              </button>
            </div>
          </div>
        </div>

        {/* Expedition Grid / Row Layout */}
        <div className="space-y-16">
          {durationCategory === 'All' ? (
            <>
              {/* Short Treks Row */}
              {treks.filter(t => t.days <= 5).length > 0 && (
                <section>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-black text-gray-900 flex items-center">
                      <Clock className="mr-3 text-nepalRed" size={24} /> Short Expeditions (1-5 Days)
                    </h2>
                    <button onClick={() => setDurationCategory('Short')} className="text-xs font-black text-nepalRed hover:underline bg-nepalRed/5 px-4 py-2 rounded-lg">SEE ALL</button>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                    {treks.filter(t => t.days <= 5).slice(0, 4).map(trek => (
                      <TrekCard key={trek.id} trek={trek} onClick={onTrekSelect} />
                    ))}
                  </div>
                </section>
              )}

              {/* Moderate Treks Row */}
              {treks.filter(t => t.days > 5 && t.days <= 12).length > 0 && (
                <section>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-black text-gray-900 flex items-center">
                      <Star className="mr-3 text-nepalBlue" size={24} /> Moderate Journeys (6-12 Days)
                    </h2>
                    <button onClick={() => setDurationCategory('Moderate')} className="text-xs font-black text-nepalBlue hover:underline bg-nepalBlue/5 px-4 py-2 rounded-lg">SEE ALL</button>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                    {treks.filter(t => t.days > 5 && t.days <= 12).slice(0, 4).map(trek => (
                      <TrekCard key={trek.id} trek={trek} onClick={onTrekSelect} />
                    ))}
                  </div>
                </section>
              )}

              {/* Long Treks Row */}
              {treks.filter(t => t.days > 12).length > 0 && (
                <section>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-black text-gray-900 flex items-center">
                      <Navigation className="mr-3 text-orange-500" size={24} /> Grand Adventures (13+ Days)
                    </h2>
                    <button onClick={() => setDurationCategory('Long')} className="text-xs font-black text-orange-500 hover:underline bg-orange-500/5 px-4 py-2 rounded-lg">SEE ALL</button>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                    {treks.filter(t => t.days > 12).slice(0, 4).map(trek => (
                      <TrekCard key={trek.id} trek={trek} onClick={onTrekSelect} />
                    ))}
                  </div>
                </section>
              )}
            </>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
              {filteredTreks.map(trek => (
                <TrekCard key={trek.id} trek={trek} onClick={onTrekSelect} />
              ))}
              {filteredTreks.length === 0 && (
                <div className="col-span-full py-40 text-center">
                  <MapPin size={64} className="mx-auto text-gray-200 mb-6" />
                  <h3 className="text-2xl font-black text-gray-400">No trails found matching these filters.</h3>
                  <button onClick={() => { setSearch(''); setActiveRegion('All'); setDurationCategory('All'); }} className="mt-4 text-nepalRed font-bold hover:underline">Clear all filters</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Explore;
