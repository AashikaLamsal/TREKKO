import React, { useState } from 'react';
import { Trek, Review, ViewState } from '../../types';
import {
  ArrowLeft, Check, CalendarPlus, TrendingUp, Clock,
  ShieldCheck, Zap, Star, MessageSquare, Send, Award, Activity, Navigation, Compass, ShieldAlert, Sun, Cloud, Droplets, ArrowUp, ArrowDown, AlertCircle
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import TrekMap from '../../components/MapWidgets/TrekMap';

interface Props {
  trek: Trek;
  onBack: () => void;
  onAddToPlan: (trek: Trek) => void;
  isPlanned: boolean;
  setView: (view: ViewState) => void;
}

const fallbackHazards = [
  {
    title: 'Altitude Sickness',
    level: 'Moderate',
    description: 'Mild symptoms possible above 2000m including headache and nausea.',
    tips: ['Ascend gradually', 'Stay hydrated', 'Carry Diamox if prescribed']
  },
  {
    title: 'Landslide Risk',
    level: 'High Risk',
    description: 'Monsoon season increases risk of landslides on steep trail sections.',
    tips: ['Avoid monsoon months (Jun–Aug)', 'Stay on marked trails', 'Watch for loose soil']
  },
  {
    title: 'Sudden Weather Change',
    level: 'Moderate',
    description: 'Mountain weather can shift rapidly with fog, rain, or thunderstorms.',
    tips: ['Check forecast before departure', 'Carry rain gear always', 'Start early morning']
  },
  {
    title: 'Wildlife & Insects',
    level: 'Low Risk',
    description: 'Leeches during monsoon and occasional encounters with wild animals.',
    tips: ['Wear long pants and boots', 'Carry salt or repellent', 'Make noise while walking']
  },
  {
    title: 'Slippery Trails',
    level: 'Moderate',
    description: 'Wet and muddy paths especially after rainfall can cause falls.',
    tips: ['Use trekking poles', 'Wear proper hiking boots', 'Slow down on descents']
  },
  {
    title: 'Dehydration & Exhaustion',
    level: 'Low Risk',
    description: 'Physical exertion at altitude can lead to fatigue and dehydration.',
    tips: ['Carry 2-3L of water', 'Take regular breaks', 'Pack energy snacks']
  }
];

const TrekDetail: React.FC<Props> = ({ trek, onBack, onAddToPlan, isPlanned, setView }) => {
  const [reviews, setReviews] = useState<Review[]>(trek.reviews || []);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isNavActive, setIsNavActive] = useState(false);
  const [showSOS, setShowSOS] = useState(false);

  const displayHazards = trek.hazards && trek.hazards.length > 0 ? trek.hazards : fallbackHazards;
  const [sosActive, setSosActive] = useState(false);

  const weather = trek.currentWeather || {
    temp: 18,
    condition: 'Sunny',
    humidity: 65,
    windSpeed: 12,
    visibility: 8,
    uvIndex: 6,
    feelsLike: 14
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition?.toLowerCase()) {
      case 'sunny': return <Sun className="text-yellow-400 w-16 h-16" />;
      case 'cloudy': return <Cloud className="text-gray-400 w-16 h-16" />;
      case 'rainy': return <Droplets className="text-blue-400 w-16 h-16" />;
      case 'snowy': return <Cloud className="text-blue-200 w-16 h-16" />;
      default: return <Sun className="text-yellow-400 w-16 h-16" />;
    }
  };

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
                        onClick={() => {
                            if (!isPlanned) onAddToPlan(trek);
                            setView(ViewState.BOOKINGS);
                        }}
                        className="px-10 py-4 rounded-[2rem] font-black flex items-center justify-center bg-gray-900 text-white hover:bg-black transition-all shadow-xl active:scale-95"
                    >
                        <CalendarPlus size={18} className="mr-3" />
                        BOOK THIS TREK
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
                        {/* Live Topographic Map Background */}
                        <div className="absolute inset-0">
                            <TrekMap lat={trek.coordinates.lat} lng={trek.coordinates.lng} name={trek.name} />
                        </div>
                        
                        {/* UI Overlay */}
                        <div className="absolute inset-0 bg-black/10 pointer-events-none z-10"></div>

                        {/* Compass Overlay */}
                        <div className="absolute top-8 right-8 w-16 h-16 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 flex items-center justify-center z-20">
                            <Compass className="text-white animate-spin-slow" size={32} />
                        </div>

                        <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end z-20 pointer-events-none">
                            <div className="bg-black/60 backdrop-blur-xl p-6 rounded-3xl border border-white/10 text-white max-w-xs pointer-events-auto shadow-2xl">
                                <p className="text-[10px] font-black text-blue-400 uppercase mb-1">Current Instruction</p>
                                <p className="text-lg font-bold">Continue 2.4 KM north towards {trek.region} Ridge.</p>
                            </div>
                            <div className="bg-white p-6 rounded-3xl shadow-2xl text-center pointer-events-auto">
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

            {/* Trek Information Cards */}
            <div className="space-y-6 mt-8">
              {/* Basic Details */}
              <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center">
                    <TrendingUp size={20} />
                  </div>
                  <h3 className="text-xl font-black text-gray-900 uppercase">Basic Details</h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Region</p>
                    <p className="font-bold text-gray-900">{trek.region}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Duration</p>
                    <p className="font-bold text-gray-900">{trek.days} Days</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Max Altitude</p>
                    <p className="font-bold text-gray-900">{trek.maxAltitude} m</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Difficulty</p>
                    <p className="font-bold text-gray-900">{trek.difficulty}</p>
                  </div>
                </div>
              </div>

              {/* Route Details */}
              <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                    <Compass size={20} />
                  </div>
                  <h3 className="text-xl font-black text-gray-900 uppercase">Route Details</h3>
                </div>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Coordinates</p>
                      <p className="font-bold text-gray-900">{trek.coordinates.lat.toFixed(4)}, {trek.coordinates.lng.toFixed(4)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Highlights / Amenities</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {trek.amenities.map(a => (
                          <span key={a} className="px-3 py-1 bg-gray-50 border border-gray-100 rounded-lg text-xs font-bold text-gray-600">{a}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Safety Info */}
              <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-red-100 text-red-600 rounded-xl flex items-center justify-center">
                    <ShieldAlert size={20} />
                  </div>
                  <h3 className="text-xl font-black text-gray-900 uppercase">Safety Info</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-red-50/50 p-4 rounded-2xl border border-red-50">
                    <p className="text-[10px] uppercase font-bold text-red-400 tracking-widest mb-1">Nearest Hospital</p>
                    <p className="font-bold text-red-900">{trek.safety?.nearestHospital || 'Not specified'}</p>
                  </div>
                  <div className="bg-red-50/50 p-4 rounded-2xl border border-red-50">
                    <p className="text-[10px] uppercase font-bold text-red-400 tracking-widest mb-1">Police Station</p>
                    <p className="font-bold text-red-900">{trek.safety?.policeStation || 'Not specified'}</p>
                  </div>
                  <div className="bg-red-50/50 p-4 rounded-2xl border border-red-50">
                    <p className="text-[10px] uppercase font-bold text-red-400 tracking-widest mb-1">Emergency Contact</p>
                    <p className="font-bold text-red-900">{trek.safety?.emergencyContact || '1144 (Tourist Police)'}</p>
                  </div>
                </div>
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
          <div className="lg:col-span-2 space-y-6">
            
            {/* SOS Button */}
            <button 
                onClick={handleSOS}
                disabled={sosActive}
                className={`w-full py-4 rounded-2xl font-black text-lg flex items-center justify-center space-x-3 transition-all ${sosActive ? 'bg-red-900 text-white animate-ping' : 'bg-[#E94E4E] text-white hover:bg-red-700 shadow-lg shadow-red-500/30'}`}
            >
                <ShieldAlert size={20} />
                <span>{sosActive ? 'SENDING SOS...' : 'TRIGGER SOS'}</span>
            </button>

            {/* Trail Alert */}
            {trek.weatherAlert && (
                <div className="bg-[#b91c1c] text-white p-5 rounded-2xl shadow-sm">
                    <p className="text-[10px] font-black uppercase tracking-widest mb-2">Recent Trail Alert</p>
                    <p className="text-sm font-bold leading-relaxed italic">"{trek.weatherAlert}"</p>
                </div>
            )}

            {/* Weather Block */}
            <div className="bg-white rounded-[1.5rem] border border-gray-100 shadow-sm p-6">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Current Weather</p>
                        <p className="text-xs font-bold text-gray-900">{trek.region} • {trek.maxAltitude}m</p>
                    </div>
                    <div className="bg-green-100 text-green-600 px-3 py-1 rounded-full flex items-center text-[10px] font-black uppercase border border-green-200">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5"></div> Live
                    </div>
                </div>
                <div className="flex items-center justify-between mb-8 pt-4 border-t border-gray-50">
                    {getWeatherIcon(weather.condition)}
                    <div className="text-right">
                        <p className="text-5xl font-black text-gray-900">{weather.temp}°<span className="text-2xl text-gray-400">C</span></p>
                        <p className="text-xs font-bold text-gray-400 mt-1">Feels like {weather.feelsLike}°C</p>
                    </div>
                </div>
                <div className="grid grid-cols-4 gap-2 text-center pt-6 border-t border-gray-50 flex wrap">
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Wind</p>
                        <p className="text-sm font-black text-gray-900">{weather.windSpeed}<br/>km/h</p>
                        <p className="text-[10px] font-bold text-gray-400 mt-1">NW</p>
                    </div>
                    <div className="border-l border-gray-50">
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Humidity</p>
                        <p className="text-sm font-black text-gray-900">{weather.humidity}%</p>
                        <p className="text-[10px] font-bold text-gray-400 mt-1">{weather.humidity > 70 ? 'High' : 'Moderate'}</p>
                    </div>
                    <div className="border-l border-gray-50">
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Visibility</p>
                        <p className="text-sm font-black text-gray-900">{weather.visibility} km</p>
                        <p className="text-[10px] font-bold text-gray-400 mt-1">{weather.visibility && weather.visibility > 5 ? 'Good' : 'Poor'}</p>
                    </div>
                    <div className="border-l border-gray-50">
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">UV Index</p>
                        <p className="text-sm font-black text-gray-900">{weather.uvIndex}</p>
                        <p className="text-[10px] font-bold text-gray-400 mt-1">{weather.uvIndex && weather.uvIndex > 5 ? 'High' : 'Low'}</p>
                    </div>
                </div>
            </div>

            {/* 5-Day Forecast */}
            <div className="bg-white rounded-[1.5rem] border border-gray-100 shadow-sm p-6">
                <p className="text-xs font-black uppercase tracking-widest text-gray-900 flex items-center mb-6">
                    <Cloud className="mr-2 text-nepalBlue w-4" /> 5-Day Forecast
                </p>
                <div className="space-y-4">
                    {[
                        { day: 'Today', icon: <Sun className="text-yellow-500 w-4" />, text: 'Clear', high: 18, low: 6 },
                        { day: 'Tue', icon: <Cloud className="text-gray-400 w-4" />, text: 'Cloudy', high: 15, low: 5 },
                        { day: 'Wed', icon: <Droplets className="text-blue-500 w-4" />, text: 'Rain', high: 12, low: 4 },
                        { day: 'Thu', icon: <Cloud className="text-blue-200 w-4" />, text: 'Snow', high: 8, low: 1 },
                        { day: 'Fri', icon: <Sun className="text-yellow-500 w-4" />, text: 'Clear', high: 16, low: 5 }
                    ].map((f, i) => (
                        <div key={i} className="flex justify-between items-center text-sm font-bold pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                            <span className="w-12 text-gray-900">{f.day}</span>
                            <div className="flex items-center flex-1 ml-4 space-x-2 text-gray-500">
                                {f.icon} <span className="text-xs">{f.text}</span>
                            </div>
                            <div className="flex space-x-3 text-xs w-20 justify-end">
                                <span className="text-gray-900 flex items-center"><ArrowUp size={10} className="text-red-400 mr-0.5" />{f.high}°</span>
                                <span className="text-gray-400 flex items-center"><ArrowDown size={10} className="text-blue-400 mr-0.5" />{f.low}°</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Weather Advisory */}
            <div className="bg-orange-50 border border-orange-100 rounded-xl p-5 flex items-start space-x-3 shadow-sm">
                <div className="p-1.5 mt-1 text-orange-600 bg-orange-100 rounded-full"><AlertCircle size={14} /></div>
                <div>
                    <p className="text-[10px] font-black text-orange-600 uppercase tracking-widest mb-1.5">Weather Advisory</p>
                    <p className="text-xs font-medium text-gray-800 leading-relaxed">Rain expected on Wednesday. Trail may be slippery — waterproof gear and trekking poles recommended.</p>
                </div>
            </div>

            {/* Potential Hazards */}
            {displayHazards && displayHazards.length > 0 && (
              <div className="bg-white rounded-[1.5rem] border border-gray-100 shadow-sm p-6 space-y-6">
                <p className="text-xs font-black uppercase tracking-widest text-gray-900 flex items-center mb-6">
                  <ShieldAlert className="mr-2 text-red-500 w-4" /> Potential Hazards
                </p>
                <div className="space-y-4">
                  {displayHazards.map((hazard, index) => {
                     const isHigh = hazard.level.includes('High');
                     const isLow = hazard.level.includes('Low');
                     return (
                      <div key={index} className={`bg-white rounded-2xl p-5 border ${isHigh ? 'border-red-100 bg-red-50/40' : isLow ? 'border-green-100 bg-green-50/40' : 'border-orange-100 bg-orange-50/40'}`}>
                        <div className="flex justify-between items-center mb-3">
                          <h4 className="font-bold text-gray-900 text-sm flex items-center">
                            {hazard.title}
                          </h4>
                          <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-full ${isHigh ? 'text-red-700 bg-red-100' : isLow ? 'text-green-700 bg-green-100' : 'text-orange-700 bg-orange-100'}`}>• {hazard.level}</span>
                        </div>
                        <p className="text-xs font-medium text-gray-600 leading-relaxed">{hazard.description}</p>
                        {hazard.tips && hazard.tips.length > 0 && (
                          <ul className="text-[11px] font-bold text-gray-500 list-inside list-disc space-y-1 mt-3 pl-1">
                             {hazard.tips.map((t, i) => <li key={i}>{t}</li>)}
                          </ul>
                        )}
                      </div>
                     );
                  })}
                </div>
              </div>
            )}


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
