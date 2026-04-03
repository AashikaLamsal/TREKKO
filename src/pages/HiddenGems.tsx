import React, { useState } from 'react';
import { HiddenGem } from '../types';
import { Heart, MapPin, Sparkles, MessageSquare, Clock, ShieldCheck } from 'lucide-react';

const GemsRoute: React.FC = () => {
  const [gems, setGems] = useState<HiddenGem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeRegion, setActiveRegion] = useState('All');
  const [expandedComments, setExpandedComments] = useState<string[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newGem, setNewGem] = useState({ title: '', location: '', image: '', experience: '' });

  const regions = ['All', 'Khumbu', 'Langtang', 'Manaslu', 'Mustang', 'Rolwaling', 'Rara'];

  React.useEffect(() => {
    fetch('http://localhost:5001/api/gems')
      .then(res => res.json())
      .then(data => {
        setGems(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Fetch error:', err);
        setLoading(false);
      });
  }, []);

  const filteredGems = activeRegion === 'All' 
    ? gems 
    : gems.filter(gem => (gem.location || '').includes(activeRegion));

  const handleLike = (id: string | number) => {
    setGems(prev => prev.map(gem =>
      gem.id === id ? { ...gem, likes: (gem.likes || 0) + 1 } : gem
    ));
  };

  const toggleComments = (id: string | number) => {
     const idStr = id.toString();
     setExpandedComments(prev =>
      prev.includes(idStr) ? prev.filter(gid => gid !== idStr) : [...prev, idStr]
    );
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-nepalRed"></div>
    </div>
  );

  return (
    <div className="min-h-screen pt-40 px-6 bg-[#FAFAFA] pb-40">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-20 gap-8">
          <div>
            <div className="inline-flex items-center space-x-2 bg-nepalBlue/5 px-4 py-2 rounded-full mb-6">
               <ShieldCheck className="text-nepalBlue" size={16} />
               <span className="text-[10px] font-black text-nepalBlue uppercase tracking-[0.2em]">Verified Local Secrets</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-black text-gray-900 tracking-tighter mb-6 leading-none">
              Hidden <span className="text-nepalRed">Gems</span>
            </h1>
            <p className="max-w-2xl text-gray-500 font-medium text-xl leading-relaxed">
              Rare findings known only to locals, guides, and monks. 
              Authentic trails away from the commercial maps.
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-black text-white px-10 py-5 rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-2xl hover:scale-105 transition-all active:scale-95 flex items-center space-x-3"
          >
            <Sparkles size={16} />
            <span>{showAddForm ? 'CANCEL LOG' : 'LOG A DISCOVERY'}</span>
          </button>
        </div>

        {/* Region Filter Bar */}
        <div className="bg-white/80 backdrop-blur-md rounded-[3rem] p-4 shadow-sm border border-gray-100 mb-20 overflow-x-auto scrollbar-hide">
          <div className="flex items-center min-w-max space-x-2">
            <span className="px-6 py-2 text-[10px] font-black text-gray-400 uppercase tracking-widest border-r border-gray-100 mr-4">Regions:</span>
            {regions.map(region => (
              <button
                key={region}
                onClick={() => setActiveRegion(region)}
                className={`px-8 py-3 rounded-2xl text-xs font-black transition-all ${activeRegion === region 
                  ? 'bg-nepalBlue text-white shadow-xl scale-105' 
                  : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {region.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Gems List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredGems.map(gem => (
            <div key={gem.id} className="group bg-white rounded-[4rem] overflow-hidden shadow-sm border border-gray-100/50 hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-700 flex flex-col">
              
              {/* Image Section */}
              <div className="h-96 relative overflow-hidden">
                <img 
                  src={gem.image} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                
                {/* Location Badge */}
                <div className="absolute top-8 left-8 bg-white/10 backdrop-blur-xl border border-white/20 px-5 py-2.5 rounded-2xl text-white font-bold text-[10px] uppercase tracking-widest flex items-center space-x-2">
                  <MapPin size={12} className="text-nepalRed" />
                  <span>{gem.location}</span>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-10 flex-1 flex flex-col">
                <h3 className="text-2xl font-black text-gray-900 mb-6 group-hover:text-nepalRed transition-colors leading-tight">
                  {gem.title}
                </h3>
                <p className="text-gray-500 font-medium text-lg leading-relaxed mb-10 flex-1 italic">
                  "{gem.experience}"
                </p>

                {/* Attribution & Interactions */}
                <div className="flex items-center justify-between pt-8 border-t border-gray-50">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center text-white font-black text-xs shadow-lg ring-4 ring-gray-50">
                      {gem.author ? gem.author[0] : 'L'}
                    </div>
                    <div>
                      <p className="text-[11px] font-black tracking-widest text-gray-400 uppercase">Verified Local</p>
                      <p className="text-sm font-black text-gray-900">{gem.author || 'Local Guide'}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleLike(gem.id)}
                      className="bg-gray-50/50 hover:bg-red-50 p-4 rounded-2xl transition-all duration-300 group/like"
                    >
                      <Heart className={`w-5 h-5 transition-colors ${(gem.likes || 0) > 150 ? 'fill-nepalRed text-nepalRed' : 'text-gray-300 group-hover/like:text-nepalRed'}`} />
                    </button>
                    <button
                      onClick={() => toggleComments(gem.id)}
                      className="bg-gray-50/50 hover:bg-blue-50 p-4 rounded-2xl transition-all duration-300"
                    >
                      <MessageSquare className="w-5 h-5 text-gray-300 group-hover:text-nepalBlue" />
                    </button>
                  </div>
                </div>

                {/* Date Tag */}
                <div className="mt-6 flex items-center space-x-2 text-[9px] font-black text-gray-300 uppercase tracking-widest">
                  <Clock size={10} />
                  <span>Last Verified: {gem.date_posted || 'Recently'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredGems.length === 0 && (
          <div className="text-center py-40">
            <Sparkles className="mx-auto text-gray-200 mb-8" size={64} />
            <h3 className="text-2xl font-black text-gray-400">No secrets found in this region yet.</h3>
            <p className="text-gray-300 font-bold mt-2">Help the community by sharing yours!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GemsRoute;
