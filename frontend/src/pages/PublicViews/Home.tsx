
import React from 'react';
import { Mountain, Compass, CalendarDays, BookOpen, Sparkles, Shield, BedDouble, ArrowRight, MapPin, Send, Thermometer, ShieldCheck, Map as MapIcon } from 'lucide-react';
import { ViewState } from '../../types';

interface HomeProps {
  setView: (view: ViewState) => void;
  onCategorySelect: (cat: { id: number, name: string }) => void;
}

const Home: React.FC<HomeProps> = ({ setView, onCategorySelect }) => {
  const porterCards = [
    { name: 'Pasang Tamang', exp: '12 yrs experience', routes: 'EBC, Annapurna', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800' },
    { name: 'Nima Dorje', exp: '9 yrs experience', routes: 'Langtang, Gosaikunda', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800' },
    { name: 'Bikram Rai', exp: '7 yrs experience', routes: 'Manaslu, Poon Hill', img: 'https://images.unsplash.com/photo-1542206395-9feb3edaa68d?q=80&w=800' },
    { name: 'Sanu Sherpa', exp: '14 yrs experience', routes: 'Three Passes, Gokyo', img: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?q=80&w=800' },
  ];

  const popularTreks = [
    { name: 'Everest Base Camp', region: 'Khumbu', days: '14 Days', difficulty: 'Challenging', altitude: '5,364m', badge: 'Most Popular', img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200' },
    { name: 'Annapurna Circuit', region: 'Annapurna', days: '18 Days', difficulty: 'Moderate-Hard', altitude: '5,416m', badge: 'Scenic Route', img: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=1200' },
    { name: 'Langtang Valley', region: 'Langtang', days: '10 Days', difficulty: 'Easy-Moderate', altitude: '3,870m', badge: 'Beginner Friendly', img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200' },
  ];

  return (
    <div className="min-h-screen bg-white pb-0">
      {/* 1. HERO SECTION (From Screenshot) */}
      <section className="relative h-[95vh] w-full overflow-hidden flex items-center">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://www.nepalguideinfo.com/new/wp-content/uploads/2024/08/manaslu3.jpeg" 
            className="w-full h-full object-cover" 
            alt="Manaslu Mountain - Nepal"
          />
          <div className="absolute inset-0 bg-black/30 backdrop-brightness-95" />
        </div>

        <div className="relative max-w-7xl mx-auto px-10 w-full pt-20">
          <div className="max-w-2xl">
            <h1 className="text-8xl font-black text-white tracking-tighter leading-[0.85] animate-fade-in">
              Explore with<br />Trekko
            </h1>
            <p className="text-white font-medium text-lg mt-8 max-w-lg leading-relaxed drop-shadow-lg">
              Your smart companion for the Himalayas. Trekko integrates real-time maps, weather updates, and itinerary planning into one seamless interface.
            </p>

            {/* Quick Features */}
            <div className="flex gap-12 mt-12 mb-12">
              <div className="text-white">
                <p className="text-xl font-bold tracking-tighter">MAP</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-white/70 mt-1">Integrated API</p>
              </div>
              <div className="text-white">
                <p className="text-xl font-bold tracking-tighter">REAL</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-white/70 mt-1">Time Weather</p>
              </div>
              <div className="text-white">
                <p className="text-xl font-bold tracking-tighter">SECURE</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-white/70 mt-1">Auth System</p>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setView(ViewState.PLANNER)}
                className="bg-nepalRed text-white px-10 py-4 rounded-xl font-black text-sm flex items-center shadow-2xl shadow-red-500/30 hover:scale-105 transition-all"
              >
                <Send className="mr-3" size={18} /> Start Planning
              </button>
              <button 
                onClick={() => setView(ViewState.GEMS)}
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-xl font-black text-sm flex items-center hover:bg-white/20 transition-all group"
              >
                <Sparkles className="mr-3" size={18} /> Hidden Gems <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INFRASTRUCTURE SECTION (From Screenshot) */}
      <section className="py-24 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-10">
          <div className="text-center mb-16">
            <p className="text-[11px] font-black uppercase tracking-[0.3em] text-nepalRed mb-4">Our Core Infrastructure</p>
            <h2 className="text-6xl font-black text-gray-900 tracking-tighter">Built for the <span className="text-nepalBlue">Extremes.</span></h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <InfraCard 
              icon={<MapIcon className="text-nepalRed" size={32} />}
              title="GLOBAL MAPPING"
              desc="Pinpoint your exact location even in the deep valleys of Khumbu with integrated map caching and GPS sync."
            />
            <InfraCard 
              icon={<Thermometer className="text-nepalBlue" size={32} />}
              title="WEATHER TRACKING"
              desc="Real-time satellite updates from mountain stations to ensure your safety during altitude transitions."
            />
            <InfraCard 
              icon={<ShieldCheck className="text-green-600" size={32} />}
              title="VERIFIED SAFETY"
              desc="A globally synced database of certified hospitals, rescue heli-pads, and local emergency sherpa services."
            />
          </div>
        </div>
      </section>

      {/* 3. SERVICE OVERVIEW (Everything in one place) */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-10">
          <div className="text-center py-20 border-t border-gray-100 mt-10">
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-nepalRed mb-4">Everything in one place</p>
            <h2 className="text-6xl font-black text-gray-900 tracking-tighter mb-6">Built for Every Trekker</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto font-medium leading-relaxed">
              From EBC first-timers to seasoned Himalayan adventurers — Trekko covers it all.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-24">
            <HomeTile 
              icon={<Compass size={20} />} 
              title="Explore Routes" 
              desc="70 verified Himalayan routes with live weather sync and community reviews" 
              onClick={() => setView(ViewState.EXPLORE)}
            />
            <HomeTile 
              icon={<CalendarDays size={20} />} 
              title="Trip Planner" 
              desc="Build your perfect day-by-day itinerary with smart altitude and pacing" 
              onClick={() => setView(ViewState.PLANNER)}
            />
            <HomeTile 
              icon={<BedDouble size={20} />} 
              title="Guide & Hotel Booking" 
              desc="Book certified guides and hand-picked lodges in one place" 
              onClick={() => setView(ViewState.BOOKINGS)}
            />
            <HomeTile 
              icon={<Sparkles size={20} />} 
              title="Hidden Gems" 
              desc="Discover off-the-beaten-path trails and secret viewpoints" 
              onClick={() => setView(ViewState.GEMS)}
            />
            <HomeTile 
              icon={<BookOpen size={20} />} 
              title="Permit Guide" 
              desc="Step-by-step permit info for foreign and Nepali citizens" 
              highlight 
              onClick={() => setView(ViewState.PERMITS)}
            />
            <HomeTile 
              icon={<Shield size={20} />} 
              title="Gear Checklist" 
              desc="Complete packing lists by route, altitude, and season" 
              onClick={() => setView(ViewState.GEARS)}
            />
          </div>

          {/* OUR TEAM SECTION */}
          <section className="py-20 border-t border-gray-100">
            <div className="flex justify-between items-end mb-10">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-nepalRed mb-2">Our Team</p>
                <h2 className="text-5xl font-black text-gray-900 tracking-tight">Trusted Porters</h2>
                <p className="text-gray-500 text-sm mt-2 font-medium">Experienced, reliable porters who know every trail</p>
              </div>
              <button onClick={() => setView(ViewState.GUIDES)} className="flex items-center text-nepalBlue text-sm font-black hover:translate-x-1 transition-transform bg-gray-50 px-6 py-2 rounded-full">
                View all porters & guides &rarr;
              </button>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {porterCards.map((p) => (
                <div key={p.name} className="group bg-white border border-gray-100 rounded-[2rem] overflow-hidden hover:shadow-xl transition-all duration-500">
                  <div className="h-52 overflow-hidden">
                    <img src={p.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-6">
                    <p className="font-black text-lg text-gray-900">{p.name}</p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{p.exp}</p>
                    <p className="text-[11px] text-gray-500 mt-4 flex items-center bg-gray-50 px-4 py-2 rounded-xl w-fit font-bold">
                      {p.routes}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* TOP ROUTES SECTION */}
          <section className="py-24">
            <div className="flex justify-between items-end mb-10">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-nepalRed mb-2">Top Routes</p>
                <h2 className="text-5xl font-black text-gray-900 tracking-tight">Popular Treks</h2>
              </div>
              <button onClick={() => setView(ViewState.EXPLORE)} className="flex items-center text-nepalBlue text-sm font-black hover:translate-x-1 transition-transform bg-gray-50 px-6 py-2 rounded-full">
                View all routes &rarr;
              </button>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {popularTreks.map((t) => (
                <div key={t.name} className="group bg-white border border-gray-100 rounded-[3rem] overflow-hidden hover:shadow-2xl transition-all duration-500">
                  <div className="h-64 relative overflow-hidden">
                    <img src={t.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <span className="absolute top-6 left-6 text-[10px] font-black bg-white/95 backdrop-blur-md text-nepalRed px-5 py-2 rounded-full shadow-xl">
                      {t.badge}
                    </span>
                  </div>
                  <div className="p-8">
                    <p className="text-[10px] uppercase font-black tracking-[0.2em] text-gray-400">{t.region} Sector</p>
                    <h3 className="text-3xl font-black text-gray-900 mt-2">{t.name}</h3>
                    <p className="text-sm text-gray-500 mt-2 font-medium underline underline-offset-4 decoration-nepalRed/30">{t.days} · {t.difficulty} · {t.altitude}</p>
                    <button 
                      onClick={() => setView(ViewState.BOOKINGS)}
                      className="mt-8 w-full bg-nepalRed text-white rounded-2xl py-4 text-xs font-black shadow-xl shadow-red-100 hover:scale-[1.02] active:scale-95 transition-all"
                    >
                      Book This Trek <ArrowRight size={14} className="inline ml-2" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* FINAL CTA SECTION */}
      <section className="relative overflow-hidden bg-[#0B3A92]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center mix-blend-overlay opacity-20" />
        <div className="relative max-w-7xl mx-auto px-10 py-28 text-center">
          <p className="text-[11px] uppercase tracking-[0.4em] font-black text-white/60 mb-6">Start your journey</p>
          <h3 className="text-7xl font-black text-white tracking-tighter leading-tight max-w-4xl mx-auto">Ready for Your Himalayan Adventure?</h3>
          <p className="text-lg text-white/80 mt-6 max-w-2xl mx-auto leading-relaxed font-medium">
            From permit paperwork to the perfect gear list - Trekko has you covered at every altitude.
          </p>
          <div className="mt-12 flex justify-center gap-6">
            <button onClick={() => setView(ViewState.BOOKINGS)} className="px-12 py-5 rounded-2xl bg-nepalRed text-white font-black text-sm shadow-2xl shadow-black/20 hover:scale-105 active:scale-95 transition-all">Book a Guide Now</button>
            <button onClick={() => setView(ViewState.RESOURCES)} className="px-12 py-5 rounded-2xl bg-white/10 backdrop-blur-md text-white border border-white/20 font-black text-sm hover:bg-white/20 transition-all">Read FAQs</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0B3A92] text-white py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-10 grid md:grid-cols-4 gap-16">
          <div className="space-y-8">
            <div className="flex items-center font-black text-3xl tracking-tighter"><Mountain size={30} className="mr-3 text-nepalRed" /> TREKKO</div>
            <p className="text-white/60 text-xs font-bold leading-relaxed">
              Nepal's smartest trekking companion — guide booking, permits, gear, and hidden gems in one place.
            </p>
          </div>
          <div>
            <p className="font-black text-[12px] uppercase tracking-[0.2em] text-nepalRed mb-8">Navigate</p>
            <ul className="space-y-5">
              <li><button onClick={() => setView(ViewState.EXPLORE)} className="text-white/70 hover:text-white transition-colors text-xs font-black uppercase tracking-wider">Explore Routes</button></li>
              <li><button onClick={() => setView(ViewState.PLANNER)} className="text-white/70 hover:text-white transition-colors text-xs font-black uppercase tracking-wider">Trip Planner</button></li>
              <li><button onClick={() => setView(ViewState.GEMS)} className="text-white/70 hover:text-white transition-colors text-xs font-black uppercase tracking-wider">Hidden Gems</button></li>
            </ul>
          </div>
          <div>
            <p className="font-black text-[12px] uppercase tracking-[0.2em] text-nepalRed mb-8">Services</p>
            <ul className="space-y-5">
              <li><button onClick={() => setView(ViewState.BOOKINGS)} className="text-white/70 hover:text-white transition-colors text-xs font-black uppercase tracking-wider">Guide Booking</button></li>
              <li><button onClick={() => setView(ViewState.BOOKINGS)} className="text-white/70 hover:text-white transition-colors text-xs font-black uppercase tracking-wider">Hotel Booking</button></li>
              <li><button onClick={() => setView(ViewState.RESOURCES)} className="text-white/70 hover:text-white transition-colors text-xs font-black uppercase tracking-wider">Permit Info</button></li>
            </ul>
          </div>
          <div>
            <p className="font-black text-[12px] uppercase tracking-[0.2em] text-nepalRed mb-8">Contact</p>
            <ul className="space-y-5 text-xs font-black">
              <li className="flex items-center text-white/70"><MapPin size={18} className="mr-4 text-nepalRed" /> Thamel, Kathmandu, Nepal</li>
              <li className="flex items-center text-white/70 tracking-widest">+977-1-4123456</li>
              <li className="flex items-center text-white/70 tracking-widest hover:text-white cursor-pointer transition-colors">info@trekko.app</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};

const InfraCard = ({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) => (
  <div className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-50 flex flex-col items-center text-center group transform hover:-translate-y-2">
    <div className="mb-8 transform group-hover:scale-110 transition-transform duration-500">{icon}</div>
    <h4 className="font-black text-gray-900 text-xl tracking-tight mb-4">{title}</h4>
    <p className="text-gray-500 text-sm leading-relaxed font-medium">{desc}</p>
  </div>
);

const HomeTile = ({ icon, title, desc, highlight = false, onClick }: { icon: React.ReactNode; title: string; desc: string; highlight?: boolean; onClick?: () => void }) => (
  <div 
    onClick={onClick}
    className={`group cursor-pointer bg-white border p-8 rounded-[2.5rem] hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 transform hover:-translate-y-1 ${highlight ? 'border-red-100' : 'border-gray-50'}`}
  >
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all group-hover:rotate-6 duration-500 shadow-sm ${highlight ? 'bg-red-50 text-nepalRed' : 'bg-blue-50 text-nepalBlue'}`}>
      {icon}
    </div>
    <h4 className="font-black text-gray-900 text-2xl mt-8 group-hover:text-nepalRed transition-colors tracking-tight">{title}</h4>
    <p className="text-[13px] text-gray-400 mt-4 font-medium leading-relaxed">{desc}</p>
    {highlight && (
      <p className="text-nepalRed text-xs font-black mt-6 flex items-center group-hover:translate-x-1 transition-transform tracking-widest uppercase">
        Explore <ArrowRight className="ml-2" size={14} />
      </p>
    )}
  </div>
);

export default Home;
