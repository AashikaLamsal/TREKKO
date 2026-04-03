
import React from 'react';
import { LayoutDashboard, Calendar, MapPin, ShieldCheck, Thermometer, User, Compass, Star, ArrowRight } from 'lucide-react';
import { Trek, ViewState } from '../types';
import WeatherWidget from '../components/widgets/WeatherWidget';

interface DashboardProps {
  itinerary: Trek[];
  setView: (view: ViewState) => void;
  onTrekSelect: (trek: Trek) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ itinerary, setView, onTrekSelect }) => {
  const nextTrek = itinerary[0];
  const userStats = { name: "Alex", level: "Pro Explorer", totalTreks: 12, kilometers: 450 };

  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
          <div>
            <h1 className="text-4xl font-black text-nepalBlue tracking-tight">Trekko Dashboard</h1>
            <p className="text-gray-500 font-medium text-lg">Clear skies ahead for your journey, {userStats.name}.</p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center space-x-2 bg-white px-5 py-2.5 rounded-2xl shadow-sm border border-gray-100">
            <Star className="text-yellow-400 fill-yellow-400" size={18} />
            <span className="text-sm font-bold text-gray-700">{userStats.level}</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <StatCard title="Total Treks" value={userStats.totalTreks.toString()} icon={<Compass className="text-nepalRed" />} />
              <StatCard title="Total Distance" value={`${userStats.kilometers} km`} icon={<MapPin className="text-nepalBlue" />} />
              <StatCard title="Safety Status" value="Online" icon={<ShieldCheck className="text-green-500" />} />
            </div>

            <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-shadow duration-500">
              <div className="p-10">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-bold flex items-center text-gray-900">
                    <Calendar className="mr-3 text-nepalRed" /> Next Expedition
                  </h2>
                  <button
                    onClick={() => setView(ViewState.PLANNER)}
                    className="px-4 py-2 text-sm font-bold text-nepalRed hover:bg-red-50 rounded-xl transition-colors"
                  >
                    View All Plans
                  </button>
                </div>
                {nextTrek ? (
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="md:w-1/3 rounded-2xl overflow-hidden shadow-lg h-48 md:h-auto">
                      <img src={nextTrek.image} alt={nextTrek.name} className="w-full h-full object-cover transition-transform hover:scale-105 duration-700" />
                    </div>
                    <div className="md:w-2/3 flex flex-col justify-between">
                      <div>
                        <h3 className="text-3xl font-black text-gray-900 mb-2">{nextTrek.name}</h3>
                        <p className="text-gray-500 font-medium">{nextTrek.region} • {nextTrek.days} Days Expedition</p>
                        <p className="mt-4 text-gray-600 line-clamp-2">{nextTrek.description}</p>
                      </div>
                      <div className="mt-6">
                        <button
                          onClick={() => onTrekSelect(nextTrek)}
                          className="w-full md:w-auto px-8 py-3.5 bg-nepalBlue text-white font-bold rounded-xl text-sm shadow-lg hover:bg-blue-800 transition-all active:scale-95"
                        >
                          View Prep Guide
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-16 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                    <Compass size={48} className="mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-500 font-bold text-lg">No active treks found in your planner.</p>
                    <button onClick={() => setView(ViewState.EXPLORE)} className="mt-4 text-nepalRed font-bold hover:underline">Start Exploring Routes</button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <WeatherWidget weather={{ temp: 4, condition: 'Sunny', humidity: 22, windSpeed: 18 }} region="Khumbu Valley" />
            <div className="bg-gradient-to-br from-nepalRed to-red-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
              <h3 className="text-xl font-bold flex items-center mb-4"><ShieldCheck className="mr-3" /> Verified Safety</h3>
              <p className="text-sm text-white/90 leading-relaxed">
                Your offline emergency database is synced. All local rescue points, health posts, and police stations are mapped for your current region.
              </p>
              <button className="mt-6 w-full py-3 bg-white/20 backdrop-blur-md rounded-xl text-sm font-bold hover:bg-white/30 transition-colors">
                View Emergency Map
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon }: any) => (
  <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
    <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-6">{icon}</div>
    <p className="text-xs text-gray-400 font-black uppercase tracking-widest mb-2">{title}</p>
    <p className="text-3xl font-black text-gray-900">{value}</p>
  </div>
);

export default Dashboard;
