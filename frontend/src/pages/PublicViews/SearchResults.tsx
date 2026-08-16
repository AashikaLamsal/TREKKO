
import React, { useState, useEffect } from 'react';
import { Search, MapPin, User, Sparkles, ChevronRight, Compass } from 'lucide-react';
import { ViewState, Trek } from '../../types';

interface SearchResultsProps {
    searchQuery: string;
    onTrekSelect: (trek: Trek) => void;
    setView: (view: ViewState) => void;
}

const SearchResults: React.FC<SearchResultsProps> = ({ searchQuery, onTrekSelect, setView }) => {
    const [results, setResults] = useState<{ treks: any[], gems: any[], guides: any[], total: number }>({
        treks: [], gems: [], guides: [], total: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!searchQuery) return;
        setLoading(true);
        fetch(`http://localhost:5001/api/search?q=${encodeURIComponent(searchQuery)}`)
            .then(res => res.json())
            .then(data => {
                setResults(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [searchQuery]);

    // Loading state is now handled progressively via skeletons
    // if (loading) return ...

    const isEmpty = results.total === 0;
    const heroImage = results.treks?.[0]?.photo || results.gems?.[0]?.photo || 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=2000';

    return (
        <div className="min-h-screen bg-[#f8fafc] pb-24 font-sans">
            {/* Premium Dynamic Immersive Hero Section */}
            <div className="relative pt-40 pb-32 px-6 overflow-hidden shadow-xl mb-24">
                
                {/* Dynamic Background Image */}
                <div 
                    className="absolute inset-0 bg-cover bg-center transform scale-105 animate-in slide-in-from-top-4 duration-[3000ms] ease-out"
                    style={{ backgroundImage: `url(${heroImage})` }}
                />
                
                {/* Heavy Frosted Overlay for Text Legibility */}
                <div className="absolute inset-0 bg-white/80 backdrop-blur-2xl" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#f8fafc] via-white/50 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#f8fafc] to-transparent z-10" />

                <div className="max-w-7xl mx-auto relative z-20 text-center animate-in slide-in-from-bottom-5 fade-in duration-700">
                    <div className="inline-flex items-center px-6 py-2.5 bg-white/60 backdrop-blur-3xl rounded-full text-nepalRed text-[10px] font-black uppercase tracking-[0.2em] mb-8 border border-white shadow-xl shadow-red-500/10 hover:bg-white hover:scale-105 transition-all">
                        <Compass size={14} className="mr-2" /> Global Summit Explorer
                    </div>
                    
                    <h1 className="text-6xl md:text-[6rem] font-black text-gray-900 tracking-tighter mb-8 leading-none drop-shadow-xl">
                        Found Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-nepalRed via-red-500 to-nepalBlue">Match</span>
                    </h1>
                    
                    <div className="flex flex-col md:flex-row items-center justify-center text-gray-600 font-bold text-sm md:text-base space-y-4 md:space-y-0">
                        <span className="bg-white px-4 py-1.5 rounded-xl text-gray-900 mr-3 shadow-lg border border-gray-100 text-lg border-b-4 border-b-gray-200">{results.total}</span>
                        <span>adventure matches discovered for</span>
                        <div className="md:ml-4 px-6 py-2.5 bg-white backdrop-blur-3xl rounded-2xl text-gray-900 border border-gray-200 shadow-xl font-black text-lg block hover:scale-105 transition-transform">
                            "{searchQuery}"
                        </div>
                    </div>
                </div>
            </div>

            <div className="px-6 max-w-7xl mx-auto relative z-30 -mt-16">
                {isEmpty ? (
                    <div className="bg-white rounded-[3rem] p-16 lg:p-24 text-center border border-gray-100 shadow-xl shadow-gray-200/50">
                        <div className="w-24 h-24 bg-red-50 rounded-3xl flex items-center justify-center mx-auto mb-8 text-nepalRed rotate-12">
                            <Compass size={48} />
                        </div>
                        <h2 className="text-3xl font-black text-gray-900 mb-3">Silent Peaks found</h2>
                        <p className="text-gray-400 font-bold mb-10 max-w-md mx-auto leading-relaxed">We couldn't find any treks, gems, or guides matching your search. Maybe try "Everest" or "Annapurna"?</p>
                        <button 
                            onClick={() => window.location.reload()}
                            className="px-8 py-3 bg-gray-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-nepalRed transition-colors"
                        >
                            Reset Explorer
                        </button>
                    </div>
                ) : (
                    <div className="space-y-20">
                        {/* Treks Section */}
                        {results.treks.length > 0 && (
                            <section className="animate-fadeIn">
                                <div className="flex items-center space-x-3 mb-8">
                                    <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-nepalRed border border-red-100">
                                        <MapPin size={20} />
                                    </div>
                                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">Trekking Routes</h2>
                                    <div className="flex-grow h-px bg-gray-100 ml-4"></div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {loading ? (
                                        [...Array(3)].map((_, i) => <SearchResultSkeleton key={i} />)
                                    ) : (
                                        results.treks.map(t => (
                                            <SearchResultCard 
                                                key={t.id} 
                                                title={t.name} 
                                                subtitle={t.region} 
                                                image={t.photo} 
                                                onClick={() => {
                                                    onTrekSelect(t as any);
                                                    setView(ViewState.DETAILS);
                                                }}
                                                type="Route"
                                                icon={<MapPin size={12} />}
                                            />
                                        ))
                                    )}
                                </div>
                            </section>
                        )}

                        {/* Hidden Gems Section */}
                        {results.gems.length > 0 && (
                            <section className="animate-fadeIn" style={{ animationDelay: '0.1s' }}>
                                <div className="flex items-center space-x-3 mb-8">
                                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-nepalBlue border border-blue-100">
                                        <Sparkles size={20} />
                                    </div>
                                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">Hidden Gems</h2>
                                    <div className="flex-grow h-px bg-gray-100 ml-4"></div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {loading ? (
                                        [...Array(3)].map((_, i) => <SearchResultSkeleton key={i} />)
                                    ) : (
                                        results.gems.map(g => (
                                            <SearchResultCard 
                                                key={g.id} 
                                                title={g.name} 
                                                subtitle={g.region} 
                                                image={g.photo} 
                                                onClick={() => setView(ViewState.GEMS)}
                                                type="Gem"
                                                icon={<Sparkles size={12} />}
                                            />
                                        ))
                                    )}
                                </div>
                            </section>
                        )}

                        {/* Guides Section */}
                        {results.guides.length > 0 && (
                            <section className="animate-fadeIn" style={{ animationDelay: '0.2s' }}>
                                <div className="flex items-center space-x-3 mb-8">
                                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-700 border border-gray-100">
                                        <User size={20} />
                                    </div>
                                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">Trekking Guides</h2>
                                    <div className="flex-grow h-px bg-gray-100 ml-4"></div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {loading ? (
                                        [...Array(3)].map((_, i) => <SearchResultSkeleton key={i} />)
                                    ) : (
                                        results.guides.map(g => (
                                            <SearchResultCard 
                                                key={g.id} 
                                                title={g.name} 
                                                subtitle={g.region} 
                                                image={g.photo} 
                                                onClick={() => setView(ViewState.GUIDES)}
                                                type="Sherpa"
                                                icon={<User size={12} />}
                                            />
                                        ))
                                    )}
                                </div>
                            </section>
                        )}
                    </div>
                )}
            </div>
        </div>
    );

};

const SearchResultCard = ({ title, subtitle, image, onClick, icon, type }: any) => (
    <div 
        onClick={onClick}
        className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-nepalRed/10 transition-all duration-500 cursor-pointer flex flex-col h-full transform hover:-translate-y-2 border-2 border-transparent hover:border-nepalRed/10"
    >
        <div className="relative h-64 overflow-hidden bg-gray-100">
            <img 
                src={image || 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800'} 
                alt={title} 
                className="w-full h-full object-cover group-hover:scale-110 group-hover:-rotate-1 transition-all duration-1000 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-gray-900/40 via-transparent to-gray-900/90 pointer-events-none" />
            
            <div className="absolute top-5 left-5">
                <span className="px-4 py-2 bg-white/90 backdrop-blur-md border border-white/50 rounded-full text-[9px] font-black uppercase tracking-[0.2em] text-gray-900 shadow-xl flex items-center">
                    <Sparkles size={10} className="mr-2 text-nepalRed" /> {type}
                </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6">
                 <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-[0.2em] text-red-300 mb-2 drop-shadow-md">
                     {icon}
                     <span>{subtitle}</span>
                 </div>
                 <h3 className="text-2xl md:text-3xl font-black text-white leading-tight line-clamp-2 drop-shadow-2xl">{title}</h3>
            </div>
        </div>
        
        <div className="px-6 py-5 bg-white flex-grow flex flex-col justify-center border-t border-gray-50/50">
            <div className="flex flex-row items-center justify-between">
                <div className="flex flex-col justify-center">
                    <span className="text-[11px] font-black text-gray-800 uppercase tracking-widest group-hover:text-nepalRed transition-colors">Explore Complete Profile</span>
                </div>
                <div className="w-12 h-12 rounded-full bg-red-50 border border-red-100 text-nepalRed group-hover:bg-nepalRed group-hover:text-white group-hover:scale-110 flex items-center justify-center transition-all duration-500 transform group-hover:rotate-45 shadow-sm">
                    <ChevronRight size={20} />
                </div>
            </div>
        </div>
    </div>
);

const SearchResultSkeleton = () => (
    <div className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm animate-pulse h-full">
        <div className="h-56 bg-gray-200" />
        <div className="p-8 space-y-4">
            <div className="h-3 w-1/4 bg-gray-100 rounded" />
            <div className="h-6 w-3/4 bg-gray-200 rounded" />
            <div className="pt-6 border-t border-gray-50 flex justify-between">
                <div className="h-3 w-1/3 bg-gray-100 rounded" />
                <div className="w-8 h-8 rounded-full bg-gray-50" />
            </div>
        </div>
    </div>
);

export default SearchResults;
