import React, { useState, useEffect } from 'react';
import { HiddenGem } from '../../types';
import { 
  Plus, Search, MapPin, Navigation, Sparkles, X, Heart, 
  MessageCircle, Send, TrendingUp, Clock, Compass, Bed, 
  ArrowRight, Camera, CheckCircle2 
} from 'lucide-react';
import { hotelData } from '../../constants/hotelData';
import { api } from '../../services/api';
import { gemItineraries } from '../../constants/itineraryData';

const SecretGems: React.FC<{ user: any, onAddToPlan?: (gem: HiddenGem) => void }> = ({ user, onAddToPlan }) => {
    const [gems, setGems] = useState<HiddenGem[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeRegion, setActiveRegion] = useState('All');
    const [likedGems, setLikedGems] = useState<Set<string>>(new Set());
    const [isSharing, setIsSharing] = useState(false);
    const [shareStep, setShareStep] = useState<'form' | 'success'>('form');
    const [formData, setFormData] = useState({
        title: '',
        location: '',
        altitude: '',
        experience: '',
        image: '',
        badge: 'Rare',
        difficulty: 'MODERATE'
    });
    const [selectedGem, setSelectedGem] = useState<HiddenGem | null>(null);

    const regions = ['All', 'Khumbu', 'Manaslu', 'Mustang', 'Dolpo', 'Rara', 'Langtang'];

    useEffect(() => {
        const fetchGems = async () => {
            try {
                const data = await api.getGems();
                setGems(data);
            } catch (err) {
                console.error('❌ Gems Fetch Error:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchGems();
    }, []);

    const filteredGems = activeRegion === 'All'
        ? gems
        : gems.filter(gem => (gem.location || '').toLowerCase().includes(activeRegion.toLowerCase()));

    const toggleLike = (id: string) => {
        setLikedGems(prev => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    // Function to handle the "Share a Gem" form submission
    const handleShareSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        try {
            // Send the new gem data to our backend API
            await api.addGem({
                ...formData,
                author: user?.username || 'Verified Local',
                status: 'Approved' // For the demo, we auto-approve submissions
            });

            // Show the success message to the user
            setShareStep('success');

            // Refresh the list of gems from the database so the new one appears
            const updatedGems = await api.getGems();
            setGems(updatedGems);

            // Close the sharing modal automatically after 2 seconds
            setTimeout(() => {
                setIsSharing(false);
                setShareStep('form');
                setFormData({ title: '', location: '', altitude: '', experience: '', image: '', badge: 'Rare', difficulty: 'MODERATE' });
            }, 2000);
        } catch (error) {
            console.error('❌ Error sharing new gem:', error);
            alert('Failed to share gem. Please try again.');
        }
    };

    const getBadgeColor = (badge: string) => {
        switch (badge.toLowerCase()) {
            case 'off-beat': return 'text-nepalRed';
            case 'rare': return 'text-blue-500';
            case 'sacred': return 'text-blue-600';
            case 'hidden': return 'text-teal-500';
            case 'restricted': return 'text-blue-400';
            case 'secret view': return 'text-blue-500';
            default: return 'text-nepalBlue';
        }
    };

    if (loading) {
        return (
            <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[60vh]">
                <div className="w-16 h-16 border-4 border-nepalRed border-t-transparent rounded-full animate-spin mb-6"></div>
                <p className="text-gray-400 font-black uppercase tracking-widest text-sm text-center">Uncovering secrets...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Header */}
            <div className="relative h-[70vh] w-full overflow-hidden flex items-center justify-center">
                <img
                    src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2400"
                    className="absolute inset-0 w-full h-full object-cover"
                    alt="Secret Nepal"
                />
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />

                <div className="relative z-10 text-center px-6 max-w-4xl">
                    <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-xl border border-white/30 px-5 py-2.5 rounded-full mb-8">
                        <Compass className="text-white animate-pulse" size={16} />
                        <span className="text-[10px] font-black text-white uppercase tracking-[0.3em]">Hidden Gems</span>
                    </div>
                    <h1 className="text-7xl md:text-9xl font-black text-white tracking-tighter mb-8 leading-none drop-shadow-2xl">
                        Secret Nepal
                    </h1>
                    <p className="text-white/90 text-sm md:text-base font-bold max-w-xl mx-auto leading-relaxed drop-shadow-lg tracking-wide mb-10">
                        Off-the-beaten-path trails, secret viewpoints, and untouched landscapes most trekkers never find.
                    </p>
                    <button
                        onClick={() => setIsSharing(true)}
                        className="bg-nepalRed text-white px-10 py-5 rounded-3xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-red-500/40 hover:scale-105 active:scale-95 transition-all flex items-center mx-auto space-x-3"
                    >
                        <Sparkles size={18} />
                        <span>Share Your Discovery</span>
                    </button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-20 pb-40">
                {/* Region Filter Bar */}
                <div className="bg-white rounded-[2.5rem] p-4 shadow-2xl shadow-gray-200/50 border border-gray-50 mb-20 flex items-center overflow-x-auto scrollbar-hide">
                    <div className="flex items-center min-w-max space-x-2">
                        {regions.map(region => (
                            <button
                                key={region}
                                onClick={() => setActiveRegion(region)}
                                className={`px-10 py-4 rounded-2xl text-xs font-black transition-all ${activeRegion === region
                                    ? 'bg-nepalRed text-white shadow-xl shadow-red-200 scale-105'
                                    : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'
                                    }`}
                            >
                                {region.toUpperCase()}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Split Layout Container */}
                <div className="flex flex-col lg:flex-row gap-12">

                    {/* Master Grid (Left) */}
                    <div className={`transition-all duration-500 ${selectedGem ? 'lg:w-2/3' : 'w-full'}`}>
                        <div className={`grid grid-cols-1 ${selectedGem ? 'md:grid-cols-1 xl:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'} gap-12`}>
                            {filteredGems.map(gem => (
                                <div
                                    key={gem.id}
                                    onClick={() => setSelectedGem(gem)}
                                    className={`group flex flex-col bg-white rounded-[3rem] overflow-hidden border cursor-pointer transition-all duration-700 ${selectedGem?.id === gem.id ? 'border-nepalRed ring-2 ring-nepalRed/10 shadow-2xl scale-[0.98]' : 'border-gray-100 hover:shadow-2xl hover:shadow-gray-200/50'}`}
                                >
                                    {/* Card Image Area */}
                                    <div className="h-80 relative overflow-hidden">
                                        <img
                                            src={gem.image}
                                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                            alt={gem.title}
                                        />
                                        {gem.badge && (
                                            <div className="absolute top-6 left-6 flex items-center space-x-2">
                                                <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-xl">
                                                    <span className={`text-[10px] font-black uppercase tracking-widest ${getBadgeColor(gem.badge)}`}>
                                                        {gem.badge}
                                                    </span>
                                                </div>
                                                {gem.altitude && (
                                                    <div className="bg-gray-900/80 backdrop-blur-md px-4 py-2 rounded-xl shadow-xl flex items-center space-x-2 border border-white/10">
                                                        <TrendingUp size={12} className="text-nepalRed" />
                                                        <span className="text-[10px] font-black text-white uppercase tracking-widest">
                                                            {gem.altitude}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    {/* Card Content Area */}
                                    <div className="p-10 flex-grow flex flex-col">
                                        <div className="flex justify-between items-start mb-4">
                                            <h3 className="text-2xl font-black text-gray-900 leading-tight group-hover:text-nepalRed transition-colors pr-8">
                                                {gem.title}
                                            </h3>
                                        </div>

                                        <div className="flex items-center text-[10px] font-black uppercase tracking-widest transition-colors mb-6 text-gray-400 group-hover:text-nepalRed">
                                            <Navigation size={12} className="mr-1 group-hover:text-nepalRed transition-colors" />
                                            {gem.location}
                                        </div>

                                        <p className="text-gray-500 font-medium text-base leading-relaxed flex-grow line-clamp-3 mb-10">
                                            {gem.experience}
                                        </p>

                                        <div className="space-y-8 mt-auto">
                                            <div className="flex items-center justify-between">
                                                {gem.difficulty && (
                                                    <span className="bg-yellow-50 text-yellow-600 px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest">
                                                        {gem.difficulty}
                                                    </span>
                                                )}
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onAddToPlan && onAddToPlan(gem);
                                                    }}
                                                    className="flex items-center text-[10px] font-black text-nepalBlue uppercase tracking-widest hover:translate-x-2 transition-transform"
                                                >
                                                    ADD TO PLAN <ArrowRight size={14} className="ml-2" />
                                                </button>
                                            </div>

                                            <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                                                <div className="flex items-center space-x-2">
                                                    <button
                                                        onClick={() => toggleLike(gem.id)}
                                                        className="transition-transform active:scale-125"
                                                    >
                                                        <Heart
                                                            size={18}
                                                            className={`transition-colors ${likedGems.has(gem.id) ? 'fill-nepalRed text-nepalRed font-bold' : 'text-gray-300 hover:text-nepalRed'}`}
                                                        />
                                                    </button>
                                                    <span className={`text-xs font-black transition-colors ${likedGems.has(gem.id) ? 'text-nepalRed' : 'text-gray-400'}`}>
                                                        {gem.likes + (likedGems.has(gem.id) ? 1 : 0)}
                                                    </span>
                                                </div>
                                                <div className="flex items-center space-x-2 text-[10px] font-black text-gray-200 uppercase tracking-widest">
                                                    <Clock size={12} />
                                                    <span>{gem.date}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Gem Preview Sidebar (Right) */}
                    {selectedGem && (
                        <div className="lg:col-span-4 sticky top-32">
                            <div className="bg-white rounded-[3rem] border border-gray-100 shadow-2xl p-8 lg:p-10 relative overflow-hidden">
                                <div className="flex items-center justify-between mb-8">
                                    <h2 className="text-xl font-black text-gray-900 flex items-center tracking-tighter uppercase">
                                        <Sparkles className="mr-3 text-nepalRed" /> Gem Discovery
                                    </h2>
                                    <button onClick={() => setSelectedGem(null)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                        <X size={20} className="text-gray-400" />
                                    </button>
                                </div>

                                {/* Scrollable Content Area */}
                                <div className="space-y-8 max-h-[calc(100vh-320px)] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-100 scrollbar-track-transparent">
                                    <div className="rounded-[2rem] overflow-hidden h-48 shadow-inner">
                                        <img src={selectedGem.image} className="w-full h-full object-cover" alt="Preview" />
                                    </div>

                                    <div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Discovery Context</p>
                                        <div className="bg-blue-50 p-6 rounded-[2rem] border border-blue-100">
                                            <p className="text-xs font-medium text-blue-900 italic leading-relaxed">"{selectedGem.experience}"</p>
                                            <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mt-4">— Shared by {selectedGem.author}</p>
                                        </div>
                                    </div>

                                    <div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Proposed Itinerary</p>
                                        <div className="space-y-4">
                                            {(gemItineraries[selectedGem.title] || [{ day: 1, activity: 'Secret Discovery', desc: 'Explore the landmark.' }]).map((day, i) => (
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

                                    {/* Recommended Stays Section */}
                                    <div className="space-y-4 pt-4 border-t border-gray-50">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center">
                                            <Bed size={14} className="mr-2 text-nepalBlue" /> Recommended Stays
                                        </p>
                                        <div className="space-y-3">
                                            {hotelData
                                                .filter(h => selectedGem.location.toLowerCase().includes(h.region.toLowerCase()) || h.location.toLowerCase().includes(selectedGem.location.toLowerCase()))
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
                                            {hotelData.filter(h => selectedGem.location.toLowerCase().includes(h.region.toLowerCase()) || h.location.toLowerCase().includes(selectedGem.location.toLowerCase())).length === 0 && (
                                                <p className="text-[11px] font-bold text-gray-400 italic bg-gray-50 p-4 rounded-2xl text-center">
                                                    Lodge info coming soon for this hidden spot.
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col space-y-4 pt-6 border-t border-gray-50 mt-4">
                                    <button
                                        onClick={() => onAddToPlan && onAddToPlan(selectedGem)}
                                        className="w-full bg-nepalRed text-white py-5 rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-xl shadow-red-100 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-3"
                                    >
                                        <Plus size={18} />
                                        <span>Add to My Plan</span>
                                    </button>

                                    <button 
                                        onClick={() => window.print()}
                                        className="w-full bg-white border-2 border-gray-100 text-gray-500 py-5 rounded-[2rem] font-black text-xs uppercase tracking-widest hover:border-nepalBlue hover:text-nepalBlue transition-all flex items-center justify-center space-x-3"
                                    >
                                        <Navigation size={16} />
                                        <span>Download Discovery PDF</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {filteredGems.length === 0 && (
                    <div className="py-40 text-center bg-gray-50/50 rounded-[4rem] border border-dashed border-gray-100">
                        <Sparkles className="mx-auto text-gray-200 mb-6" size={48} />
                        <h3 className="text-2xl font-black text-gray-400">Our Sherpas are still uncovering secrets here.</h3>
                        <p className="text-gray-300 font-bold mt-2">Check back after the next expedition!</p>
                    </div>
                )}
            </div>

            {/* Share Discovery Modal */}
            {isSharing && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
                    <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-md" onClick={() => setIsSharing(false)} />
                    <div className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
                        {shareStep === 'form' ? (
                            <div className="p-10 md:p-12">
                                <div className="flex justify-between items-center mb-10">
                                    <div>
                                        <h2 className="text-3xl font-black text-gray-900 tracking-tight">Share Your Discovery</h2>
                                        <p className="text-gray-500 font-medium mt-1">Help others find the soul of Nepal.</p>
                                    </div>
                                    <button onClick={() => setIsSharing(false)} className="p-3 hover:bg-gray-100 rounded-2xl transition-colors">
                                        <X size={24} className="text-gray-400" />
                                    </button>
                                </div>

                                <form onSubmit={handleShareSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Discovery Name</label>
                                            <input
                                                required
                                                placeholder="e.g. Hidden Valley Viewpoint"
                                                className="w-full bg-gray-50 border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-nepalRed/20 focus:border-nepalRed outline-none transition-all placeholder:text-gray-300"
                                                value={formData.title}
                                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Region</label>
                                            <input
                                                required
                                                placeholder="e.g. Mustang, Khumbu"
                                                className="w-full bg-gray-50 border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-nepalRed/20 focus:border-nepalRed outline-none transition-all placeholder:text-gray-300"
                                                value={formData.location}
                                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Altitude (Max Elevation)</label>
                                            <input
                                                placeholder="e.g. 4,500m"
                                                className="w-full bg-gray-50 border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-nepalRed/20 focus:border-nepalRed outline-none transition-all placeholder:text-gray-300"
                                                value={formData.altitude}
                                                onChange={(e) => setFormData({ ...formData, altitude: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Photo URL (Unsplash link preferred)</label>
                                            <div className="relative">
                                                <Camera className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                                <input
                                                    required
                                                    placeholder="Paste image URL here"
                                                    className="w-full bg-gray-50 border-gray-100 rounded-2xl pl-14 pr-6 py-4 text-sm font-bold focus:ring-2 focus:ring-nepalRed/20 focus:border-nepalRed outline-none transition-all placeholder:text-gray-300"
                                                    value={formData.image}
                                                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Your Experience / Story</label>
                                        <textarea
                                            required
                                            rows={4}
                                            placeholder="What makes this place special? How can others find it?"
                                            className="w-full bg-gray-50 border-gray-100 rounded-[2rem] px-8 py-6 text-sm font-medium focus:ring-2 focus:ring-nepalRed/20 focus:border-nepalRed outline-none transition-all placeholder:text-gray-300 leading-relaxed"
                                            value={formData.experience}
                                            onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full bg-gray-900 text-white rounded-3xl py-6 font-black text-sm uppercase tracking-[0.2em] shadow-xl hover:bg-nepalRed hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-3 mt-4"
                                    >
                                        <Send size={18} />
                                        <span>Submit for Admin Approval</span>
                                    </button>
                                </form>
                            </div>
                        ) : (
                            <div className="p-20 text-center">
                                <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                                    <CheckCircle2 size={48} className="text-green-500" />
                                </div>
                                <h2 className="text-4xl font-black text-gray-900 tracking-tight mb-4">Discovery Received!</h2>
                                <p className="text-gray-500 font-medium text-lg leading-relaxed max-w-sm mx-auto">
                                    Our Sherpas are verifying your discovery. It will appear on Secret Nepal after admin approval.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SecretGems;
