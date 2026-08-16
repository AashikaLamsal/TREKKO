
import React, { useState, useEffect } from 'react';
import { User, Star, Languages, Calendar, MapPin, ChevronRight, X, ShieldCheck, Award, MessageCircle, Search } from 'lucide-react';
import { ViewState } from '../../types';

const GuideDirectory: React.FC = () => {
    const [guides, setGuides] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [viewingGuide, setViewingGuide] = useState<any | null>(null);

    useEffect(() => {
        setLoading(true);
        fetch('http://localhost:5001/api/guides-porters')
            .then(res => res.json())
            .then(data => {
                setGuides(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const filteredGuides = guides.filter(g => 
        g.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        g.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        g.specialties?.some((s: string) => s.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    if (loading) {
        return (
            <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[60vh]">
                <div className="w-16 h-16 border-4 border-nepalRed border-t-transparent rounded-full animate-spin mb-6"></div>
                <p className="text-gray-400 font-black uppercase tracking-widest text-sm text-center">Meeting our experts...</p>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 space-y-6 lg:space-y-0">
                <div>
                    <h1 className="text-5xl lg:text-6xl font-black text-gray-900 tracking-tighter mb-4 leading-none">
                        Expert Guides
                    </h1>
                    <p className="text-gray-500 font-bold max-w-xl text-lg leading-relaxed">
                        Meet the certified professionals who will lead your expedition. Our local experts are trained in high-altitude safety, culture, and navigation.
                    </p>
                </div>
                <div className="relative w-full lg:w-[450px]">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                        type="text" 
                        placeholder="Search by name or specialty..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-14 pr-8 py-5 rounded-[2rem] bg-white border-2 border-transparent shadow-xl shadow-gray-200/50 focus:outline-none focus:border-nepalRed/20 transition-all font-bold text-gray-800"
                    />
                </div>
            </div>

            {filteredGuides.length === 0 ? (
                <div className="bg-white rounded-[3rem] p-20 text-center border border-gray-100 shadow-xl shadow-gray-200/50">
                    <h2 className="text-3xl font-black text-gray-900 mb-2">No guides found</h2>
                    <p className="text-gray-400 font-bold text-lg">Try adjusting your search terms.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {filteredGuides.map(guide => (
                        <div key={guide.id} className="group bg-white rounded-[3rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-gray-200 transition-all duration-500 flex flex-col">
                            <div className="relative h-80 overflow-hidden">
                                <img 
                                    src={guide.photo || 'https://images.unsplash.com/photo-1544735716-392fe2489ffa'} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                    alt={guide.name} 
                                />
                                <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center space-x-2 shadow-xl border border-white/50">
                                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                                    <span className="text-sm font-black text-gray-900">{guide.rating}</span>
                                </div>
                                <div className="absolute bottom-6 left-6">
                                    <span className="bg-nepalRed text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl">
                                        {guide.role}
                                    </span>
                                </div>
                            </div>

                            <div className="p-10 flex-grow flex flex-col">
                                <h3 className="text-3xl font-black text-gray-900 mb-4 group-hover:text-nepalRed transition-colors leading-tight">{guide.name}</h3>
                                
                                <div className="space-y-3 mb-8">
                                    <div className="flex items-center space-x-3 text-gray-400 font-black text-xs uppercase tracking-wider">
                                        <Calendar size={18} className="text-nepalRed" />
                                        <span>{guide.experience_years} Years Experience</span>
                                    </div>
                                    <div className="flex items-center space-x-3 text-gray-400 font-black text-xs uppercase tracking-wider">
                                        <Languages size={18} className="text-nepalRed" />
                                        <span>{guide.language}</span>
                                    </div>
                                    <div className="flex flex-wrap gap-2 mt-6">
                                        {guide.specialties?.slice(0, 8).map((s: string, idx: number) => (
                                            <span key={idx} className="bg-gray-50 text-gray-400 px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border border-gray-100">
                                                {s}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <p className="text-gray-400 text-sm font-medium leading-relaxed line-clamp-3 mb-10 italic">
                                    {guide.story}
                                </p>

                                <button 
                                    onClick={() => setViewingGuide(guide)}
                                    className="w-full mt-auto bg-gray-900 text-white py-5 rounded-[1.5rem] text-xs font-black uppercase tracking-[0.2em] hover:bg-nepalRed transition-all shadow-xl shadow-gray-200 flex items-center justify-center space-x-3"
                                >
                                    <span>View Portfolio</span>
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Portfolio Modal */}
            {viewingGuide && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-xl animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-6xl rounded-[4rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] relative animate-in zoom-in duration-500">
                        
                        <button 
                            onClick={() => setViewingGuide(null)}
                            className="absolute top-10 right-10 z-20 bg-white/20 hover:bg-white text-white hover:text-gray-900 backdrop-blur-md p-4 rounded-full transition-all shadow-2xl border border-white/20"
                        >
                            <X size={24} />
                        </button>

                        {/* Left Panel - Image Area */}
                        <div className="w-full md:w-[40%] h-96 md:h-auto relative">
                            <img 
                                src={viewingGuide.photo || 'https://images.unsplash.com/photo-1544735716-392fe2489ffa'} 
                                className="w-full h-full object-cover" 
                                alt={viewingGuide.name} 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                            <div className="absolute bottom-16 left-16 right-16">
                                <span className="bg-nepalRed text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl mb-4 inline-block">
                                    {viewingGuide.role}
                                </span>
                                <h2 className="text-5xl font-black text-white tracking-tighter leading-none">{viewingGuide.name}</h2>
                            </div>
                        </div>

                        {/* Right Panel - Details Area */}
                        <div className="w-full md:w-[60%] p-16 lg:p-20 overflow-y-auto bg-white">
                            
                            <div className="flex flex-wrap gap-6 mb-12">
                                <div className="flex items-center bg-gray-50/50 px-8 py-6 rounded-[2.5rem] border border-gray-100 flex-1 min-w-[200px]">
                                    <Star size={28} className="text-yellow-400 fill-yellow-400 mr-4" />
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1">Rating</p>
                                        <p className="text-xl font-black text-gray-900">{viewingGuide.rating} / 5.0</p>
                                    </div>
                                </div>
                                <div className="flex items-center bg-gray-50/50 px-8 py-6 rounded-[2.5rem] border border-gray-100 flex-1 min-w-[200px]">
                                    <Award size={28} className="text-nepalRed mr-4" />
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1">Experience</p>
                                        <p className="text-xl font-black text-gray-900">{viewingGuide.experience_years} Years</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mb-12">
                                <h3 className="text-[11px] font-black uppercase tracking-[0.25em] text-gray-400 mb-6 flex items-center">
                                    <User size={18} className="mr-3 text-nepalRed" /> Professional Bio
                                </h3>
                                <p className="text-gray-600 font-medium leading-relaxed text-lg">
                                    {viewingGuide.story}
                                </p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-12 mb-12">
                                <div>
                                    <h3 className="text-[11px] font-black uppercase tracking-[0.25em] text-gray-400 mb-6 flex items-center">
                                        <Languages size={18} className="mr-3 text-nepalRed" /> Languages
                                    </h3>
                                    <div className="flex flex-wrap gap-3">
                                        {viewingGuide.language.split(',').map((l: string, idx: number) => (
                                            <span key={idx} className="bg-white border-2 border-gray-100 text-gray-800 px-6 py-3 rounded-2xl text-xs font-black shadow-sm">
                                                {l.trim()}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-[11px] font-black uppercase tracking-[0.25em] text-gray-400 mb-6 flex items-center">
                                        <ShieldCheck size={18} className="mr-3 text-nepalRed" /> Certifications
                                    </h3>
                                    <div className="flex flex-col space-y-3">
                                        {viewingGuide.specialties?.length > 0 ? viewingGuide.specialties.map((s: string, idx: number) => (
                                            <div key={idx} className="flex items-center text-sm font-black text-gray-700 bg-white p-4 rounded-2xl border-2 border-gray-50 shadow-sm transition-all hover:border-nepalRed/20">
                                                <div className="w-2.5 h-2.5 bg-green-500 rounded-full mr-4 shadow-lg shadow-green-200" />
                                                {s}
                                            </div>
                                        )) : (
                                            <div className="text-sm font-bold text-gray-500 italic">Advanced High Altitude Certification, Wilderness First Aid</div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <button 
                                onClick={() => setViewingGuide(null)}
                                className="w-full bg-gray-900 text-white py-6 rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs hover:bg-nepalRed transition-all shadow-2xl flex items-center justify-center space-x-3 transform active:scale-95"
                            >
                                <MessageCircle size={20} />
                                <span>Contact {viewingGuide.name.split(' ')[0]}</span>
                            </button>

                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GuideDirectory;
