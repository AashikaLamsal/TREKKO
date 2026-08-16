import React, { useState, useMemo, useEffect } from 'react';
import TrekCard from '../../components/TrekCards/TrekCard';
import { Trek } from '../../types';
import { Search, Filter, Map as MapIcon, Grid, Clock, Star, Compass, X, MapPin, ChevronRight, Navigation, Plus, TrendingUp, Bed } from 'lucide-react';
import { hotelData } from '../../constants/hotelData';
import { api } from '../../services/api';
import { trekItineraries } from '../../constants/itineraryData';

interface Props { onTrekSelect: (trek: Trek) => void; }

const Explore: React.FC<Props> = ({ onTrekSelect }) => {
  const [treks, setTreks] = useState<Trek[]>([]);
  const [loading, setLoading] = useState(true);
  const [durationCategory, setDurationCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [activeRegion, setActiveRegion] = useState('All');
  const [activeDifficulty, setActiveDifficulty] = useState('All');
  const [sortBy, setSortBy] = useState<'default' | 'days' | 'difficulty'>('days');
  const [selectedTrek, setSelectedTrek] = useState<Trek | null>(null);

  useEffect(() => {
    const fetchTreks = async () => {
      try {
        const data = await api.getTreks();
        setTreks(data || []);
      } catch (err) {
        console.error('❌ Explore Fetch Error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTreks();
  }, []);

  const regions = useMemo(() => ['All', ...new Set(treks.map(t => t.region))], [treks]);

  const filteredTreks = useMemo(() => {
    let result = treks.filter(trek => {
      const searchLower = search.toLowerCase();
      const matchesSearch = !search ||
        trek.name.toLowerCase().includes(searchLower) ||
        trek.region.toLowerCase().includes(searchLower);
      const matchesRegion = activeRegion === 'All' || trek.region === activeRegion;
      const matchesDiff = activeDifficulty === 'All' || trek.difficulty === activeDifficulty;

      let matchesDuration = true;
      const days = Number(trek.days);
      if (durationCategory === 'Short') matchesDuration = days <= 5;
      else if (durationCategory === 'Moderate') matchesDuration = days > 5 && days <= 12;
      else if (durationCategory === 'Long') matchesDuration = days > 12;

      return matchesSearch && matchesRegion && matchesDiff && matchesDuration;
    });

    if (sortBy === 'days') {
      result = [...result].sort((a, b) => Number(a.days) - Number(b.days));
    }

    return result;
  }, [search, activeRegion, activeDifficulty, durationCategory, sortBy, treks]);

  const sections = useMemo(() => {
    return {
      short: filteredTreks.filter(t => Number(t.days) <= 5),
      moderate: filteredTreks.filter(t => Number(t.days) > 5 && Number(t.days) <= 12),
      long: filteredTreks.filter(t => Number(t.days) > 12)
    };
  }, [filteredTreks]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-nepalRed"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] pt-32 px-6 pb-24">
      <div className="max-w-7xl mx-auto">


        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div className="flex-1">
            <div className="inline-flex items-center px-3 py-1 bg-nepalRed/10 rounded-lg text-nepalRed text-[10px] font-black uppercase tracking-widest mb-4">
              <Navigation size={12} className="mr-2" /> Live Trail Database
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-4 tracking-tight leading-tight">
              Find Your <span className="text-nepalBlue">Summit</span>
            </h1>
            <p className="text-gray-500 font-medium text-lg max-w-xl leading-relaxed">
              Browsing {treks.length} verified Himalayan routes with live weather sync and community reviews.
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

        <div className="bg-white/80 backdrop-blur-md rounded-[3rem] p-10 shadow-2xl shadow-gray-200/40 border border-white mb-16 space-y-10">
          <div className="flex justify-center">
            <div className="bg-gray-100/50 p-2 rounded-2xl flex gap-2">
              {['All', 'Short', 'Moderate', 'Long'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setDurationCategory(cat)}
                  className={`px-8 py-3 rounded-xl text-xs font-black transition-all outline-none focus:ring-0 ${durationCategory === cat
                      ? 'bg-nepalRed text-white shadow-xl shadow-red-200 scale-105'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-white'
                    }`}
                >
                  {cat.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-gray-100 to-transparent"></div>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">Region:</span>
              {['All', 'Khumbu', 'Lower Khumbu', 'Dolpa', 'Sankhuwasasbha', 'Eastern Nepal', 'Far West', 'Mustang', 'Manaslu', 'Annapurna'].map(region => (
                <button
                  key={region}
                  onClick={() => setActiveRegion(region)}
                  className={`px-5 py-2 rounded-full text-[10px] font-black transition-all ${activeRegion === region
                      ? 'bg-nepalBlue text-white shadow-lg'
                      : 'bg-white text-gray-600 border border-gray-100 hover:border-gray-300'
                    }`}
                >
                  {region}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <div className="flex p-1 bg-gray-100/50 rounded-xl">
                <button className={`px-5 py-2 rounded-lg text-[10px] font-black transition-all uppercase ${sortBy !== 'days' ? 'bg-white text-nepalRed shadow-sm border border-gray-100' : 'text-gray-500'}`}>Grid</button>
                <button className="px-5 py-2 rounded-lg text-[10px] font-black text-gray-500 transition-all uppercase hover:text-gray-900">Map</button>
              </div>
              <button
                onClick={() => setSortBy(sortBy === 'days' ? 'default' : 'days')}
                className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase transition-all ${sortBy === 'days'
                    ? 'bg-nepalRed/10 text-nepalRed border border-nepalRed/20 shadow-sm'
                    : 'bg-white text-gray-500 border border-gray-100 hover:border-gray-300'
                  }`}
              >
                Shortest
              </button>
            </div>
          </div>
        </div>

        {/* Split Layout Container */}
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Master Grid (Left) */}
          <div className={`transition-all duration-500 ${selectedTrek ? 'lg:w-2/3' : 'w-full'}`}>
            <div className="space-y-16">
              {durationCategory === 'All' ? (
                <>
                  {sections.short.length > 0 && (
                    <section>
                      <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-black text-gray-900 flex items-center">
                          <Clock className="mr-3 text-nepalRed" size={24} /> Short Expeditions (1-5 Days)
                        </h2>
                        <button onClick={() => setDurationCategory('Short')} className="text-[10px] font-black text-nepalBlue hover:bg-nepalBlue hover:text-white transition-all bg-[#F0F5FF] px-5 py-2.5 rounded-xl uppercase tracking-wider">
                          SEE ALL
                        </button>
                      </div>
                      <div className={`grid grid-cols-1 ${selectedTrek ? 'md:grid-cols-1 xl:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'} gap-10`}>
                        {sections.short.slice(0, 4).map(trek => (
                          <div key={trek.id} className={selectedTrek?.id === trek.id ? 'border-nepalRed ring-2 ring-nepalRed/10 shadow-2xl scale-[0.98] rounded-2xl overflow-hidden' : ''}>
                            <TrekCard
                              trek={trek}
                              onClick={() => setSelectedTrek(trek)}
                            />
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {sections.moderate.length > 0 && (
                    <section>
                      <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-black text-gray-900 flex items-center">
                          <Star className="mr-3 text-nepalBlue" size={24} /> Moderate Journeys (6-12 Days)
                        </h2>
                        <button onClick={() => setDurationCategory('Moderate')} className="text-[10px] font-black text-nepalBlue hover:bg-nepalBlue hover:text-white transition-all bg-[#F0F5FF] px-5 py-2.5 rounded-xl uppercase tracking-wider">
                          SEE ALL
                        </button>
                      </div>
                      <div className={`grid grid-cols-1 ${selectedTrek ? 'md:grid-cols-1 xl:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'} gap-10`}>
                        {sections.moderate.slice(0, 4).map(trek => (
                          <div key={trek.id} className={selectedTrek?.id === trek.id ? 'border-nepalRed ring-2 ring-nepalRed/10 shadow-2xl scale-[0.98] rounded-2xl overflow-hidden' : ''}>
                            <TrekCard
                              trek={trek}
                              onClick={() => setSelectedTrek(trek)}
                            />
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {sections.long.length > 0 && (
                    <section>
                      <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-black text-gray-900 flex items-center">
                          <TrendingUp className="mr-3 text-purple-500" size={24} /> Long Expeditions (13+ Days)
                        </h2>
                        <button onClick={() => setDurationCategory('Long')} className="text-[10px] font-black text-nepalBlue hover:bg-nepalBlue hover:text-white transition-all bg-[#F0F5FF] px-5 py-2.5 rounded-xl uppercase tracking-wider">
                          SEE ALL
                        </button>
                      </div>
                      <div className={`grid grid-cols-1 ${selectedTrek ? 'md:grid-cols-1 xl:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'} gap-10`}>
                        {sections.long.slice(0, 4).map(trek => (
                          <div key={trek.id} className={selectedTrek?.id === trek.id ? 'border-nepalRed ring-2 ring-nepalRed/10 shadow-2xl scale-[0.98] rounded-2xl overflow-hidden' : ''}>
                            <TrekCard
                              trek={trek}
                              onClick={() => setSelectedTrek(trek)}
                            />
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </>
              ) : (
                <div className={`grid grid-cols-1 ${selectedTrek ? 'md:grid-cols-1 xl:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'} gap-10`}>
                  {filteredTreks.map(trek => (
                    <div key={trek.id} className={selectedTrek?.id === trek.id ? 'border-nepalRed ring-2 ring-nepalRed/10 shadow-2xl scale-[0.98] rounded-2xl overflow-hidden' : ''}>
                      <TrekCard
                        trek={trek}
                        onClick={() => setSelectedTrek(trek)}
                      />
                    </div>
                  ))}
                  {filteredTreks.length === 0 && (
                    <div className="col-span-full py-40 text-center">
                      <MapPin size={64} className="mx-auto text-gray-200 mb-6" />
                      <h3 className="text-2xl font-black text-gray-400">No trails found matching these filters.</h3>
                      <button onClick={() => { setSearch(''); setActiveRegion('All'); setDurationCategory('All'); }} className="mt-4 text-nepalRed font-bold hover:underline">
                        Clear all filters
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {selectedTrek && (
            <div className="lg:col-span-4 sticky top-32">
              <div className="bg-white rounded-[3rem] border border-gray-100 shadow-2xl p-8 lg:p-10 relative overflow-hidden">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-xl font-black text-gray-900 flex items-center tracking-tighter uppercase">
                    <Compass className="mr-3 text-nepalRed" /> Route Preview
                  </h2>
                  <button onClick={() => setSelectedTrek(null)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <X size={20} className="text-gray-400" />
                  </button>
                </div>

                <div className="space-y-8 max-h-[calc(100vh-320px)] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-100 scrollbar-track-transparent">
                  <div className="rounded-[2rem] overflow-hidden h-48 shadow-inner border border-gray-50">
                    <img src={selectedTrek.image} className="w-full h-full object-cover" alt="Preview" />
                  </div>

                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Region</p>
                    <div className="flex items-center space-x-2 text-nepalBlue bg-blue-50 px-4 py-2 rounded-xl w-fit">
                      <MapPin size={14} />
                      <span className="font-black text-xs uppercase tracking-widest">{selectedTrek.region}</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Proposed Itinerary</p>
                    <div className="space-y-4">
                      {(trekItineraries[selectedTrek.name] || [
                        { day: 1, activity: 'KTM Departure', desc: 'Travel to the region trailhead.' },
                        { day: 2, activity: 'Begin Expedition', desc: 'Initial trek to base settlements.' }
                      ]).map((day, i) => (
                        <div key={i} className="flex gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                          <div className="w-8 h-8 rounded-full bg-nepalRed text-white flex items-center justify-center text-[10px] font-black shrink-0">
                            {day.day}
                          </div>
                          <div>
                            <p className="text-xs font-black text-gray-900 uppercase tracking-tight">{day.activity}</p>
                            <p className="text-[10px] font-medium text-gray-500 leading-tight mt-1">{day.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-gray-50">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center">
                      <Bed size={14} className="mr-2 text-nepalBlue" /> Recommended Stays
                    </p>
                    <div className="space-y-3">
                      {hotelData
                        .filter(h => selectedTrek.region.toLowerCase().includes(h.region.toLowerCase()) || h.location.toLowerCase().includes(selectedTrek.region.toLowerCase()))
                        .slice(0, 2)
                        .map((hotel, idx) => (
                          <div key={idx} className="flex items-center gap-4 p-3 rounded-2xl bg-gray-50 border border-gray-100 group/hotel cursor-pointer hover:bg-white hover:shadow-md transition-all">
                            <img src={hotel.image} className="w-14 h-14 rounded-xl object-cover shadow-sm" alt={hotel.name} />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-black text-gray-900 truncate group-hover/hotel:text-nepalBlue">{hotel.name}</p>
                              <p className="text-[10px] font-bold text-gray-400 mt-0.5">{hotel.location}</p>
                              <p className="text-[10px] font-black text-nepalRed mt-1">{hotel.price}</p>
                            </div>
                          </div>
                        ))}
                      {hotelData.filter(h => selectedTrek.region.toLowerCase().includes(h.region.toLowerCase()) || h.location.toLowerCase().includes(selectedTrek.region.toLowerCase())).length === 0 && (
                        <p className="text-[11px] font-bold text-gray-400 italic bg-gray-50 p-4 rounded-2xl text-center">
                          Teahouse info coming soon for this remote region.
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col space-y-4 pt-6 border-t border-gray-50 mt-4">
                  <button
                    onClick={() => onTrekSelect(selectedTrek)}
                    className="w-full bg-gray-900 text-white py-5 rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-xl hover:bg-nepalRed hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-3"
                  >
                    <Plus size={18} />
                    <span>View Full Expedition Details</span>
                  </button>

                  <button
                    onClick={() => window.print()}
                    className="w-full bg-white border-2 border-gray-100 text-gray-500 py-5 rounded-[2rem] font-black text-xs uppercase tracking-widest hover:border-nepalBlue hover:text-nepalBlue transition-all flex items-center justify-center space-x-3"
                  >
                    <Navigation size={16} />
                    <span>Download Route Guide (PDF)</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Explore;
