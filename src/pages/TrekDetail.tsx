
import React, { useState } from 'react';
import { Trek, Review } from '../types';
import {
  ArrowLeft, Check, CalendarPlus, TrendingUp, Clock,
  ShieldCheck, Zap, Star, MessageSquare, Send, Award, Activity, Navigation, Compass, ShieldAlert
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface Props {
  trek: Trek;
  onBack: () => void;
  onAddToPlan: (trek: Trek) => void;
  isPlanned: boolean;
}

const TrekDetail: React.FC<Props> = ({ trek, onBack, onAddToPlan, isPlanned }) => {
  const [reviews, setReviews] = useState<Review[]>(trek.reviews || []);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isNavActive, setIsNavActive] = useState(false);
  const [sosActive, setSosActive] = useState(false);

  const handleSOS = () => {
    setSosActive(true);
    setTimeout(() => {
        alert("🚨 EMERGENCY SOS SENT: Your precise location has been shared with local rescue teams and emergency contacts.");
        setSosActive(false);
    }, 500);
  };

  const handlePostReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      const newReview: Review = {
        id: Date.now().toString(),
        userName: 'You',
        rating,
        comment,
        date: 'Just now'
      };
      setReviews([newReview, ...reviews]);
      setComment('');
      setRating(5);
      setIsSubmitting(false);
    }, 800);
  };

  const avgRating = reviews.length ? (reviews.reduce((a, b) => a + b.rating, 0) / reviews.length).toFixed(1) : "5.0";

  return (
    <div className="min-h-screen pt-32 bg-white pb-32">
      <div className="max-w-7xl mx-auto px-6">
        <button onClick={onBack} className="flex items-center text-nepalRed mb-10 font-black group">
          <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" /> BACK TO EXPLORE
        </button>

        <div className="grid lg:grid-cols-5 gap-16">
          <div className="lg:col-span-3 space-y-12">
            <div>
              <div className="relative rounded-[3rem] overflow-hidden shadow-2xl h-[400px] md:h-[500px] group mb-8 border-8 border-white">
                <img src={trek.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-8 left-8 flex items-center space-x-3 bg-black/40 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10 text-white">
                  <Star className="text-yellow-400 fill-yellow-400" size={18} />
                  <span className="font-black text-xl">{avgRating}</span>
                  <span className="text-white/60 font-bold">({reviews.length} Explorer Reviews)</span>
                </div>
              </div>

              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="max-w-xl">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 mb-6 leading-tight">
                    {trek.name}
                  </h1>
                  <div className="flex flex-wrap gap-3">
                    <Tag icon={<Clock size={14} />} label={`${trek.days} Days`} color="bg-blue-50 text-blue-600" />
                    <Tag icon={<TrendingUp size={14} />} label={`${trek.maxAltitude}m`} color="bg-red-50 text-red-600" />
                    <Tag icon={<Activity size={14} />} label={trek.difficulty} color="bg-gray-100 text-gray-600" />
                  </div>
                </div>
                <div className="flex flex-col space-y-3">
                    <button
                        onClick={() => onAddToPlan(trek)}
                        className={`px-10 py-5 rounded-[2rem] font-black flex items-center shadow-xl transition-all active:scale-95 whitespace-nowrap ${isPlanned ? 'bg-green-500 text-white' : 'bg-nepalRed text-white hover:bg-red-700'
                            }`}
                    >
                        {isPlanned ? <Check className="mr-3" /> : <CalendarPlus className="mr-3" />}
                        {isPlanned ? 'EXPEDITION PLANNED' : 'ADD TO MY PLAN'}
                    </button>
                    <button 
                        onClick={() => setIsNavActive(!isNavActive)}
                        className={`px-10 py-4 rounded-[2rem] font-black flex items-center justify-center border-2 transition-all ${isNavActive ? 'bg-nepalBlue text-white border-nepalBlue shadow-blue-200 shadow-xl' : 'bg-white text-nepalBlue border-nepalBlue hover:bg-blue-50'}`}
                    >
                        <Navigation size={18} className={`mr-3 ${isNavActive ? 'animate-pulse' : ''}`} />
                        {isNavActive ? 'NAVIGATION ACTIVE' : 'START NAVIGATION'}
                    </button>
                    <p className="text-[10px] text-gray-400 font-bold text-center">Figure 6: Itinerary status</p>
                </div>
              </div>
            </div>

            {/* Navigation / Map Section */}
            {isNavActive ? (
                <div className="space-y-6">
                    <h2 className="text-2xl font-black text-blue-900 flex items-center tracking-tighter uppercase"><Navigation className="mr-3" /> Trail Navigation Mode</h2>
                    <div className="relative bg-gray-900 rounded-[3rem] h-[500px] overflow-hidden border-8 border-white shadow-2xl">
                        {/* Mock Map with Route Line */}
                        <div className="absolute inset-0 bg-[#111] flex items-center justify-center opacity-40">
                             <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                        </div>

                        {/* Animated Route Line (SVG) */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 300">
                             <path d="M50,250 Q150,50 350,150" fill="none" stroke="#3B82F6" strokeWidth="4" strokeDasharray="10 5" className="animate-[dash_2s_linear_infinite]" />
                             <circle cx="50" cy="250" r="6" fill="#FFF" />
                             <circle cx="350" cy="150" r="8" fill="#DC143C" />
                        </svg>

                        {/* Compass Overlay */}
                        <div className="absolute top-8 right-8 w-16 h-16 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 flex items-center justify-center">
                            <Compass className="text-white animate-spin-slow" size={32} />
                        </div>

                        <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                            <div className="bg-black/60 backdrop-blur-xl p-6 rounded-3xl border border-white/10 text-white max-w-xs">
                                <p className="text-[10px] font-black text-blue-400 uppercase mb-1">Current Instruction</p>
                                <p className="text-lg font-bold">Continue 2.4 KM north towards Khumjung Ridge.</p>
                            </div>
                            <div className="bg-white p-6 rounded-3xl shadow-xl text-center">
                                <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Estimated Speed</p>
                                <p className="text-3xl font-black text-gray-900">3.2 <span className="text-lg">KM/H</span></p>
                            </div>
                        </div>
                    </div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest text-center">Figure 3: GPS-based navigation system for trekking routes.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    <h2 className="text-2xl font-black text-gray-900 border-b-4 border-nepalRed inline-block pb-1">Expedition Overview</h2>
                    <p className="text-xl text-gray-500 leading-relaxed font-medium">{trek.description}</p>
                </div>
            )}

            {/* Altitude Chart */}
            <div className="bg-gray-50 rounded-[3rem] p-10 border border-gray-100">
              <h3 className="text-2xl font-black mb-8 flex items-center tracking-tighter uppercase"><TrendingUp className="mr-3 text-nepalRed" /> Vertical Profile</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trek.altitudeProfile}>
                    <defs><linearGradient id="colorElev" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#DC143C" stopOpacity={0.1} /><stop offset="95%" stopColor="#DC143C" stopOpacity={0} /></linearGradient></defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontWeight: 'bold', fontSize: 10 }} />
                    <YAxis hide />
                    <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                    <Area type="monotone" dataKey="elevation" stroke="#DC143C" strokeWidth={3} fill="url(#colorElev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* COMMUNITY REVIEWS SECTION */}
            <div className="pt-12 space-y-10">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-black text-gray-900 flex items-center tracking-tighter uppercase">
                  <MessageSquare className="mr-4 text-nepalBlue" /> Community Board
                </h2>
                <div className="flex items-center space-x-2 text-nepalRed font-bold bg-red-50 px-4 py-2 rounded-xl">
                  <Award size={20} />
                  <span className="text-[10px] uppercase tracking-widest">Verified Trail Logs</span>
                </div>
              </div>

              {/* Add Review Form */}
              <div className="bg-white rounded-[2.5rem] p-10 border border-gray-100 shadow-sm">
                <form onSubmit={handlePostReview} className="space-y-6">
                  <div className="flex items-center space-x-6">
                    <span className="text-xs font-black uppercase tracking-widest text-gray-400">Rate your journey:</span>
                    <div className="flex space-x-1">
                      {[1, 2, 3, 4, 5].map(s => (
                        <button key={s} type="button" onClick={() => setRating(s)} className="transition-transform hover:scale-125">
                          <Star size={24} className={rating >= s ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="relative">
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Share your trail tips or highlight of the trip..."
                      className="w-full p-8 rounded-[2rem] bg-gray-50 border-none shadow-inner focus:ring-2 focus:ring-nepalRed/20 outline-none min-h-[140px] font-medium text-gray-700"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting || !comment.trim()}
                      className="absolute bottom-6 right-6 bg-nepalRed text-white p-4 rounded-2xl shadow-xl hover:bg-red-700 transition-all disabled:opacity-50"
                    >
                      <Send size={20} />
                    </button>
                  </div>
                </form>
              </div>

              {/* Review List */}
              <div className="space-y-6">
                {reviews.map(r => (
                  <div key={r.id} className="bg-gray-50/50 p-8 rounded-[2.5rem] border border-gray-100 hover:bg-white transition-all hover:shadow-lg group">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center">
                        <div className="w-14 h-14 bg-nepalBlue rounded-2xl flex items-center justify-center text-white font-black text-lg mr-4 shadow-lg">
                          {r.userName.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 flex items-center uppercase tracking-tight">
                            {r.userName}
                          </h4>
                          <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{r.date}</p>
                        </div>
                      </div>
                      <div className="flex space-x-1">
                        {[1, 2, 3, 4, 5].map(s => (
                          <Star key={s} size={12} className={r.rating >= s ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'} />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600 font-medium leading-relaxed italic text-lg group-hover:text-gray-900">"{r.comment}"</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-10">
            <div className="bg-white rounded-[2.5rem] border border-gray-100 p-10 shadow-sm">
              <h3 className="text-xl font-black mb-8 flex items-center tracking-tighter uppercase mb-8"><Zap className="mr-3 text-yellow-500" /> Logistics Hub</h3>
              <div className="grid grid-cols-2 gap-4">
                {trek.amenities.map(a => (
                  <div key={a} className="p-4 bg-gray-50 rounded-2xl flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full bg-nepalRed"></div>
                    <span className="text-[10px] font-black text-gray-700 uppercase">{a}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Safety & SOS Section */}
            <div className="bg-black text-white rounded-[3rem] p-10 relative overflow-hidden shadow-2xl">
              <div className="relative z-10">
                <h3 className="text-2xl font-black mb-6 flex items-center border-b border-white/10 pb-4 tracking-tighter uppercase"><ShieldCheck className="mr-3 text-nepalRed" /> Safety Center</h3>
                <div className="space-y-8">
                    <SafetyItem label="NEAREST CLINIC" value={trek.safety.nearestHospital} />
                    <SafetyItem label="LOCAL POLICE" value={trek.safety.policeStation} />
                    
                    <button 
                        onClick={handleSOS}
                        disabled={sosActive}
                        className={`w-full py-6 rounded-[2rem] font-black text-xl flex items-center justify-center space-x-4 border-4 transition-all ${sosActive ? 'bg-red-900 border-red-800 animate-ping' : 'bg-nepalRed border-white/10 hover:bg-white hover:text-nepalRed hover:border-nepalRed'}`}
                    >
                        <ShieldAlert size={24} />
                        <span>{sosActive ? 'SENDING SOS...' : 'TRIGGER SOS'}</span>
                    </button>
                    
                    <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
                        <p className="text-[10px] font-black text-yellow-500 uppercase tracking-widest mb-2">Recent Trail Alert</p>
                        <p className="text-sm font-bold text-white/80 leading-relaxed italic">"Snow accumulation reported near high pass. Use caution and check with local guides."</p>
                    </div>
                </div>
              </div>
              <ShieldCheck size={280} className="absolute -bottom-20 -right-20 opacity-10 text-white" />
            </div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest text-center">Figure 4: Emergency alert and safety notification system.</p>

            <div className="bg-gray-100 rounded-[3rem] h-72 overflow-hidden shadow-inner border-8 border-white shadow-2xl lg:sticky lg:top-32">
              <iframe width="100%" height="100%" frameBorder="0" scrolling="no" src={`https://maps.google.com/maps?q=${trek.coordinates.lat},${trek.coordinates.lng}&z=10&output=embed`} className="grayscale-[30%] opacity-80" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Tag = ({ icon, label, color }: any) => (
  <div className={`flex items-center space-x-2 px-5 py-2 rounded-full font-bold text-xs ${color}`}>
    {icon} <span>{label}</span>
  </div>
);

const SafetyItem = ({ label, value }: any) => (
  <div>
    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-1">{label}</p>
    <p className="font-bold text-white/90">{value}</p>
  </div>
);

export default TrekDetail;
