
import React, { useState, useEffect } from 'react';
import { Bookmark, MapPin, ChevronRight, Compass, Trash2 } from 'lucide-react';
import { ViewState, Trek } from '../../types';

interface SavedPlacesProps {
    user: any;
    onTrekSelect: (trek: Trek) => void;
    setView: (view: ViewState) => void;
}

const SavedPlaces: React.FC<SavedPlacesProps> = ({ user, onTrekSelect, setView }) => {
    const [bookmarks, setBookmarks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchBookmarks = () => {
        if (!user) return;
        setLoading(true);
        fetch(`http://localhost:5001/api/bookmarks/${user.id}`)
            .then(res => res.json())
            .then(data => {
                setBookmarks(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchBookmarks();
    }, [user]);

    const removeBookmark = (trekId: string) => {
        fetch(`http://localhost:5001/api/bookmarks/${user.id}/${trekId}`, { method: 'DELETE' })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setBookmarks(prev => prev.filter(b => b.trek_id !== parseInt(trekId)));
                }
            })
            .catch(err => console.error(err));
    };

    if (!user) {
        return (
            <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[60vh]">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 text-gray-300">
                    <Bookmark size={40} />
                </div>
                <h2 className="text-2xl font-black text-gray-900 mb-2">Login Required</h2>
                <p className="text-gray-400 font-bold mb-8 text-center max-w-sm">Please login to view your saved trekking destinations and curated hidden gems.</p>
                <button 
                    onClick={() => setView(ViewState.LOGIN)}
                    className="bg-nepalRed text-white px-8 py-4 rounded-2xl text-sm font-black uppercase tracking-widest shadow-xl shadow-red-200 hover:scale-105 transition-all"
                >
                    Go to Login
                </button>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[60vh]">
                <div className="w-16 h-16 border-4 border-nepalRed border-t-transparent rounded-full animate-spin mb-6"></div>
                <p className="text-gray-400 font-black uppercase tracking-widest text-sm text-center">Loading your favorites...</p>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h1 className="text-4xl lg:text-5xl font-black text-gray-900 tracking-tighter mb-4">
                        Saved Places
                    </h1>
                    <p className="text-gray-500 font-bold">
                        You have <span className="text-nepalRed">{bookmarks.length}</span> destinations saved for your next expedition.
                    </p>
                </div>
            </div>

            {bookmarks.length === 0 ? (
                <div className="bg-white rounded-[2.5rem] p-12 lg:p-20 text-center border border-gray-100 shadow-sm">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                        <Compass size={40} />
                    </div>
                    <h2 className="text-2xl font-black text-gray-900 mb-2">Your list is empty</h2>
                    <p className="text-gray-400 font-bold mb-8 max-w-md mx-auto">Start exploring the Himalayas and bookmark the places you want to visit.</p>
                    <button 
                        onClick={() => setView(ViewState.EXPLORE)}
                        className="bg-nepalRed text-white px-8 py-4 rounded-2xl text-sm font-black uppercase tracking-widest shadow-xl shadow-red-200 hover:scale-105 transition-all"
                    >
                        Explore Treks
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {bookmarks.map(b => (
                        <div key={b.id} className="group bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer relative">
                            <div 
                                className="h-64 overflow-hidden"
                                onClick={() => {
                                    // Fetch full trek data before selecting
                                    fetch(`http://localhost:5001/api/treks?q=${encodeURIComponent(b.name)}`)
                                        .then(res => res.json())
                                        .then(data => {
                                            if (data.treks && data.treks.length > 0) {
                                                onTrekSelect(data.treks[0]);
                                                setView(ViewState.DETAILS);
                                            }
                                        });
                                }}
                            >
                                <img 
                                    src={b.image || 'https://images.unsplash.com/photo-1544735716-392fe2489ffa'} 
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                                    alt={b.name} 
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                            </div>

                            <button 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    removeBookmark(b.trek_id);
                                }}
                                className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-3 rounded-2xl text-white hover:bg-nepalRed transition-all"
                            >
                                <Trash2 size={18} />
                            </button>

                            <div className="absolute bottom-6 left-6 right-6">
                                <div className="flex items-center space-x-1 text-[10px] font-black uppercase tracking-widest text-white/70 mb-1">
                                    <MapPin size={12} />
                                    <span>{b.region}</span>
                                </div>
                                <h3 className="text-xl font-black text-white leading-tight">{b.name}</h3>
                                <div className="mt-4 flex items-center text-xs font-bold text-white opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                                    <span>Plan Expedition</span>
                                    <ChevronRight size={14} className="ml-1" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SavedPlaces;
