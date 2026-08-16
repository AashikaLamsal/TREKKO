
import React, { useState, useEffect } from 'react';
import { MapPin, Compass, ChevronRight } from 'lucide-react';
import { ViewState, Trek } from '../../types';

interface CategoryViewProps {
    categoryId: number;
    categoryName: string;
    onTrekSelect: (trek: Trek) => void;
    setView: (view: ViewState) => void;
}

const CategoryView: React.FC<CategoryViewProps> = ({ categoryId, categoryName, onTrekSelect, setView }) => {
    const [treks, setTreks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        fetch(`http://localhost:5001/api/treks?category=${categoryId}`)
            .then(res => res.json())
            .then(data => {
                setTreks(data.treks || []);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [categoryId]);

    if (loading) {
        return (
            <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[60vh]">
                <div className="w-16 h-16 border-4 border-nepalRed border-t-transparent rounded-full animate-spin mb-6"></div>
                <p className="text-gray-400 font-black uppercase tracking-widest text-sm text-center">Loading {categoryName}...</p>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
            <div className="mb-12">
                <button 
                    onClick={() => setView(ViewState.EXPLORE)} 
                    className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-nepalRed mb-6 flex items-center"
                >
                    <ChevronRight size={14} className="rotate-180 mr-1" />
                    Back to Explore
                </button>
                <h1 className="text-4xl lg:text-5xl font-black text-gray-900 tracking-tighter mb-4">
                    {categoryName}
                </h1>
                <p className="text-gray-500 font-bold max-w-2xl">
                    Discover our hand-picked selection of {categoryName.toLowerCase()} routes in the Himalayas.
                </p>
            </div>

            {treks.length === 0 ? (
                <div className="bg-white rounded-[2.5rem] p-12 lg:p-20 text-center border border-gray-100 shadow-sm">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                        <Compass size={40} />
                    </div>
                    <h2 className="text-2xl font-black text-gray-900 mb-2">No treks found</h2>
                    <p className="text-gray-400 font-bold mb-8 max-w-md mx-auto">We couldn't find any treks in this category yet.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {treks.map(t => (
                        <div 
                            key={t.id}
                            onClick={() => {
                                onTrekSelect(t as any);
                                setView(ViewState.DETAILS);
                            }}
                            className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer flex flex-col h-full"
                        >
                            <div className="relative h-48 overflow-hidden">
                                <img 
                                    src={t.image || 'https://images.unsplash.com/photo-1544735716-392fe2489ffa'} 
                                    alt={t.name} 
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="p-6 flex-grow">
                                <div className="flex items-center space-x-1 text-[10px] font-black uppercase tracking-widest text-nepalRed mb-2">
                                    <MapPin size={14} />
                                    <span>{t.region}</span>
                                </div>
                                <h3 className="text-lg font-black text-gray-900 leading-tight mb-4 group-hover:text-nepalRed transition-colors">{t.name}</h3>
                                <div className="flex items-center text-xs font-bold text-gray-400 group-hover:text-gray-900 transition-colors">
                                    <span>View Details</span>
                                    <ChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CategoryView;
