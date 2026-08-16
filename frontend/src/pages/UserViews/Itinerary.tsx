import React, { useMemo, useState, useEffect } from 'react';
import { Trek, User } from '../../types';
import { Lock, Calendar, MapPin, X, Plus, Trash2, Mountain, TrendingUp, Compass, Flag, Sparkles, Activity } from 'lucide-react';
import { saveItineraryPlan } from '../../services/dataService';

interface Props {
  itinerary: Trek[];
  onRemove: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Trek>) => void;
  onExplore: () => void;
  isLoggedIn: boolean;
  onLoginRequest: () => void;
  user: User | null;
}

interface DayPlan {
  dayNumber: number;
  title: string; // Used as the main activity or location
  altitude: string;
  description: string;
}

const Itinerary: React.FC<Props> = ({ itinerary, onRemove, onUpdate, onExplore, isLoggedIn, onLoginRequest, user }) => {
  const [selectedTrekId, setSelectedTrekId] = useState<string>('');
  const [days, setDays] = useState<DayPlan[]>([]);
  const [activeDayIndex, setActiveDayIndex] = useState<number>(0);

  const selectedTrek = useMemo(() => {
    if (itinerary.length === 0) return null;
    return itinerary.find((t) => t.id === selectedTrekId) || itinerary[0];
  }, [itinerary, selectedTrekId]);

  useEffect(() => {
    if (!selectedTrek) return;
    
    // Parse real data only, avoiding fake filler
    if (selectedTrek.planData && Array.isArray(selectedTrek.planData) && selectedTrek.planData.length > 0) {
      const normalizedDays: DayPlan[] = selectedTrek.planData.map((d: any, i: number) => ({
        dayNumber: d.dayNumber || d.day || (i + 1),
        title: d.title || d.activity || `Day ${i + 1}`,
        altitude: d.altitude ? String(d.altitude) : '',
        description: d.description || ''
      }));
      setDays(normalizedDays);
    } else {
      const defaultDays: DayPlan[] = Array.from({ length: selectedTrek.days }, (_, i) => ({
        dayNumber: i + 1,
        title: `Trek Day ${i + 1}`,
        altitude: '',
        description: ''
      }));
      setDays(defaultDays);
    }
    
    if (!selectedTrekId) setSelectedTrekId(selectedTrek.id);
    setActiveDayIndex(0);
  }, [selectedTrek?.id, selectedTrek?.days, selectedTrek?.planData, selectedTrekId]);

  const handleUpdateDay = (index: number, key: keyof DayPlan, value: string) => {
    const newDays = [...days];
    newDays[index] = { ...newDays[index], [key]: value };
    setDays(newDays);
  };

  const handleAddDay = () => {
    const newDay: DayPlan = {
      dayNumber: days.length + 1,
      title: 'Rest or Explore',
      altitude: '',
      description: ''
    };
    setDays([...days, newDay]);
    setActiveDayIndex(days.length);
  };

  const handleRemoveDay = (index: number) => {
    if (days.length <= 1) return;
    const newDays = days.filter((_, i) => i !== index).map((d, i) => ({ ...d, dayNumber: i + 1 }));
    setDays(newDays);
    if (activeDayIndex >= index && activeDayIndex > 0) {
      setActiveDayIndex(activeDayIndex - 1);
    }
  };


  if (!isLoggedIn) return (
    <div className="h-screen flex items-center justify-center bg-[#f8fafc]">
      <div className="text-center bg-white p-12 rounded-[3xl] shadow-xl max-w-sm w-full mx-6 border border-gray-100">
        <div className="bg-red-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
          <Lock className="text-nepalRed" size={40} />
        </div>
        <h2 className="text-3xl font-black mb-4 text-gray-900 tracking-tight uppercase">Expedition Access</h2>
        <p className="text-gray-500 font-medium mb-10 leading-relaxed">Login to view and manage your saved trekking itineraries safely.</p>
        <button
          onClick={onLoginRequest}
          className="w-full bg-nepalRed text-white py-4 rounded-[2rem] font-black shadow-lg shadow-red-100 hover:bg-red-700 transition-all active:scale-95 text-xs uppercase tracking-widest"
        >
          Login to Continue
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-32 bg-[#f8fafc] relative overflow-hidden pb-32">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {(!itinerary || itinerary.length === 0) ? (
          <div className="text-center py-32 bg-white rounded-[3rem] border border-gray-100 shadow-sm mt-10">
            <div className="bg-red-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
               <Calendar className="text-nepalRed" size={40} />
            </div>
            <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter mb-4">No Saved Expeditions</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-10">Explore the platform and save your favorite treks to start building your personalized itinerary.</p>
            <button 
              onClick={onExplore}
              className="bg-nepalRed text-white px-10 py-4 rounded-full font-black text-xs uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all"
            >
               Explore Treks
            </button>
          </div>
        ) : (
          <div>
            {/* Top Navigation / Status Header */}
            <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-6 bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                <div className="flex items-center gap-4 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
                    {itinerary.map(t => (
                        <button 
                            key={t.id}
                            onClick={() => setSelectedTrekId(t.id)}
                            className={`flex flex-col text-left px-5 py-3 rounded-2xl whitespace-nowrap border-2 transition-all min-w-[200px] relative overflow-hidden ${selectedTrekId === t.id ? 'border-nepalRed shadow-md bg-white' : 'border-transparent bg-gray-50 hover:bg-gray-100'}`}
                        >
                            <span className={`text-[10px] font-black uppercase tracking-widest ${selectedTrekId === t.id ? 'text-nepalRed' : 'text-gray-400'}`}>{t.region}</span>
                            <span className={`font-black truncate ${selectedTrekId === t.id ? 'text-gray-900' : 'text-gray-500'}`}>{t.name}</span>
                            {selectedTrekId === t.id && <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-white/20 to-transparent skew-x-12" />}
                        </button>
                    ))}
                </div>
                
                <div className="flex items-center gap-4 shrink-0">
                    <button 
                         onClick={() => onRemove(selectedTrek!.id)}
                         className="px-6 py-4 rounded-full text-red-500 font-bold text-xs hover:bg-red-50 transition-colors uppercase tracking-widest print:hidden"
                    >
                        Remove Saved Trek
                    </button>
                    <button 
                        onClick={() => window.print()}
                        className="px-8 py-4 rounded-full bg-nepalBlue text-white font-black text-[11px] uppercase tracking-widest shadow-xl hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center min-w-[160px] print:hidden"
                    >
                        Export Final PDF
                    </button>
                </div>
            </header>

            {/* Split View UI */}
            <div className="grid lg:grid-cols-12 gap-10 items-start">
                
                {/* Left: Day Timeline (Col 3) */}
                <div className="lg:col-span-3 bg-white rounded-[2.5rem] p-6 border border-gray-100 shadow-sm sticky top-32">
                    <div className="flex items-center justify-between mb-6 px-4">
                        <h4 className="font-black text-gray-900 uppercase tracking-tighter text-xl flex items-center">
                            <Compass className="mr-2 text-nepalRed" size={24} /> Expedition Log
                        </h4>
                    </div>
                    
                    <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2 scrollbar-none">
                        {days.map((day, idx) => (
                            <div 
                                key={idx}
                                onClick={() => setActiveDayIndex(idx)}
                                className={`flex items-start gap-4 p-4 rounded-3xl cursor-pointer transition-all border-2 ${activeDayIndex === idx ? 'border-nepalRed bg-red-50' : 'border-transparent hover:bg-gray-50'}`}
                            >
                                <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center font-black text-xs ${activeDayIndex === idx ? 'bg-nepalRed text-white shadow-lg shadow-red-200' : 'bg-gray-100 text-gray-400'}`}>
                                    {day.dayNumber}
                                </div>
                                <div className="flex-1 min-w-0 pt-0.5">
                                    <p className={`text-sm font-black truncate uppercase tracking-tight ${activeDayIndex === idx ? 'text-gray-900' : 'text-gray-600'}`}>
                                        {day.title || `Day ${day.dayNumber}`}
                                    </p>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1 truncate">
                                        {day.altitude ? `${day.altitude} M` : 'Location Setup'}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-100">
                        <button 
                            onClick={handleAddDay}
                            className="w-full py-4 bg-gray-50 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-2xl flex items-center justify-center font-black text-[10px] uppercase tracking-widest transition-colors"
                        >
                            <Plus size={14} className="mr-2" /> Append Day Route
                        </button>
                    </div>
                </div>

                {/* Middle: Active Day Editor Card (Col 6) */}
                <div className="lg:col-span-6 print:hidden">
                    {days[activeDayIndex] && (
                        <div className="bg-white rounded-[3rem] p-10 lg:p-14 border border-gray-100 shadow-xl relative overflow-hidden group">
                            
                            {/* Watermark */}
                            <Mountain className="absolute -bottom-10 -right-10 w-64 h-64 text-gray-50 opacity-50 pointer-events-none group-hover:scale-110 transition-transform duration-1000" />

                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-10">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-gray-900 text-white px-5 py-2 rounded-2xl text-xs font-black uppercase tracking-widest">
                                            Day {days[activeDayIndex].dayNumber}
                                        </div>
                                        <div className="w-1 h-1 bg-gray-300 rounded-full" />
                                        <p className="text-gray-400 font-bold text-xs uppercase tracking-widest flex items-center">
                                            <Flag size={14} className="mr-2" /> Route Data
                                        </p>
                                    </div>
                                    <button 
                                        onClick={() => handleRemoveDay(activeDayIndex)}
                                        className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50"
                                        title="Delete this day"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>

                                <div className="space-y-8">
                                    <div className="grid md:grid-cols-2 gap-8">
                                        {/* Title / Activity Field */}
                                        <div>
                                            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 pl-1">Primary Activity / Location</label>
                                            <input 
                                                value={days[activeDayIndex].title}
                                                onChange={(e) => handleUpdateDay(activeDayIndex, 'title', e.target.value)}
                                                placeholder="e.g. Flight to Lukla & Phakding"
                                                className="w-full bg-gray-50 border-none rounded-2xl py-5 px-6 font-black text-gray-900 focus:ring-2 focus:ring-nepalRed/20 outline-none transition-all placeholder:text-gray-300 shadow-inner"
                                            />
                                        </div>

                                        {/* Altitude Field */}
                                        <div>
                                            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 pl-1 flex items-center">
                                                <TrendingUp size={12} className="mr-1.5" /> Max Altitude (meters)
                                            </label>
                                            <input 
                                                value={days[activeDayIndex].altitude}
                                                onChange={(e) => handleUpdateDay(activeDayIndex, 'altitude', e.target.value)}
                                                placeholder="e.g. 2610"
                                                type="number"
                                                className="w-full bg-gray-50 border-none rounded-2xl py-5 px-6 font-black text-gray-900 focus:ring-2 focus:ring-nepalRed/20 outline-none transition-all placeholder:text-gray-300 shadow-inner"
                                            />
                                        </div>
                                    </div>

                                    {/* Description Field */}
                                    <div>
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 pl-1">Brief Summary</label>
                                        <textarea 
                                            value={days[activeDayIndex].description}
                                            onChange={(e) => handleUpdateDay(activeDayIndex, 'description', e.target.value)}
                                            placeholder="Write a short summary about the day's trek, scenery, or goals... (Optional)"
                                            rows={5}
                                            className="w-full bg-gray-50 border-none rounded-3xl p-6 font-medium text-gray-600 focus:ring-2 focus:ring-nepalRed/20 outline-none transition-all resize-none placeholder:text-gray-300 shadow-inner leading-relaxed"
                                        />
                                    </div>
                                </div>
                            </div>

                        </div>
                    )}

                    {/* 🖨️ PRINT-ONLY FULL ITINERARY VIEW */}
                    <div className="hidden print:block mt-10">
                        <h2 className="text-3xl font-black mb-8 border-b-2 pb-4">Full Expedition Plan: {selectedTrek?.name}</h2>
                        <div className="space-y-10">
                            {days.map((day, idx) => (
                                <div key={idx} className="border-b pb-8 itinerary-day">
                                    <h3 className="text-xl font-black text-nepalRed mb-4 uppercase tracking-widest">
                                        Day {day.dayNumber}: {day.title}
                                    </h3>
                                    <div className="grid grid-cols-2 gap-4 mb-4 text-xs font-bold text-gray-500">
                                        <p>ALTITUDE: {day.altitude}M</p>
                                        <p>STATUS: VERIFIED ROUTE</p>
                                    </div>
                                    <p className="text-gray-700 leading-relaxed text-sm whitespace-pre-wrap">
                                        {day.description || 'No detailed notes for this day.'}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right: Destination Profile (Col 3) */}
                <div className="lg:col-span-3 space-y-8 sticky top-32">
                    <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
                        <h4 className="font-black text-gray-900 uppercase tracking-tighter text-lg mb-6 flex items-center">
                            <Sparkles className="mr-2 text-nepalBlue" size={20} /> Landmark Info
                        </h4>
                        
                        {selectedTrek ? (
                            <div className="space-y-6">
                                <div className="rounded-2xl overflow-hidden h-40 shadow-inner bg-gray-50 border border-gray-100">
                                    <img 
                                        src={selectedTrek.image} 
                                        className="w-full h-full object-cover" 
                                        alt={selectedTrek.name}
                                    />
                                </div>

                                <div>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Regional Context</p>
                                    <p className="text-xs font-bold text-nepalBlue uppercase tracking-widest flex items-center">
                                        <MapPin size={10} className="mr-1.5" /> {selectedTrek.region}
                                    </p>
                                </div>
                                
                                {selectedTrek.discoveryInfo ? (
                                    <>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Original Story</p>
                                            <p className="text-sm font-medium text-gray-600 leading-relaxed italic">
                                                "{selectedTrek.discoveryInfo.story}"
                                            </p>
                                        </div>

                                        <div className="pt-4 border-t border-gray-50">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-10 h-10 rounded-full bg-nepalBlue/10 flex items-center justify-center text-nepalBlue font-black text-xs">
                                                    {selectedTrek.discoveryInfo.author.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Shared By</p>
                                                    <p className="text-xs font-bold text-gray-900">{selectedTrek.discoveryInfo.author}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Trek Description</p>
                                        <p className="text-sm font-medium text-gray-600 leading-relaxed">
                                            {selectedTrek.description}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="text-center py-10">
                                <Compass className="mx-auto text-gray-100 mb-4" size={40} />
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-loose">
                                    Select an Expedition<br/>
                                    to see Route Data
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="bg-nepalRed/5 rounded-[2rem] p-6 border border-nepalRed/10">
                        <p className="text-[10px] font-black text-nepalRed uppercase tracking-widest mb-2 flex items-center">
                           <Activity size={12} className="mr-2" /> Safety Note
                        </p>
                        <p className="text-[10px] font-bold text-nepalRed/70 leading-relaxed uppercase">
                            Hidden gems may have unpredictable trail conditions. Always check with local guides.
                        </p>
                    </div>
                </div>
            </div>

          </div>
        )}
      </div>

      <style>{`
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default Itinerary;
