
import React from 'react';
import { MOCK_USERS, MOCK_TREKS } from '../data/mockData';
import { Award, Calendar, Compass, MapPin, Activity, Zap, TrendingUp, History } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const UserProfile: React.FC = () => {
  const user = MOCK_USERS[0]; // Simulation for current user
  const userHistory = MOCK_TREKS.filter(t => user.history.includes(t.id));

  const data = [
    { name: 'Completed', value: user.stats.totalTreks },
    { name: 'Planned', value: 5 },
  ];
  const COLORS = ['#3B82F6', '#E5E7EB'];

  return (
    <div className="min-h-screen bg-white pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Figure 7: Caption Placeholder */}
        <p className="text-[10px] text-gray-400 font-bold mb-4 uppercase">Figure 7: User profile dashboard showing personal trekking data.</p>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Profile Sidebar */}
          <div className="space-y-8">
            <div className="bg-gray-50 rounded-[3rem] p-10 text-center border border-gray-100 shadow-sm relative overflow-hidden group">
               <div className="absolute top-0 left-0 w-full h-32 bg-nepalBlue opacity-10 group-hover:opacity-20 transition-opacity"></div>
               <img src={user.avatar} className="w-32 h-32 rounded-[2rem] mx-auto mb-6 border-4 border-white shadow-xl relative z-10" />
               <h1 className="text-2xl font-black text-gray-900 mb-1">{user.name}</h1>
               <p className="text-xs font-bold text-nepalRed uppercase tracking-widest mb-6">Master Trekker</p>
               <div className="flex justify-center space-x-2">
                 <Badge icon={<Award size={12} />} label="Himalaya Pro" />
                 <Badge icon={<Compass size={12} />} label="Pathfinder" />
               </div>
            </div>

            <div className="bg-black text-white rounded-[3rem] p-10">
               <h3 className="text-xl font-black mb-8 flex items-center border-b border-white/10 pb-4 tracking-tighter uppercase"><Activity size={20} className="mr-3 text-nepalRed" /> Expedition Logs</h3>
               <div className="space-y-6">
                 <StatItem label="TOTAL TREKS" value={user.stats.totalTreks.toString()} />
                 <StatItem label="TOTAL DISTANCE" value={`${user.stats.distanceCovered} KM`} />
                 <StatItem label="PEAK ALTITUDE" value={`${user.stats.highestPoint} M`} />
               </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-12">
            <div className="grid md:grid-cols-2 gap-8">
               <div className="bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-sm">
                  <h3 className="text-lg font-black mb-6 uppercase tracking-tighter">Achievement Progress</h3>
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={data} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                          {data.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="text-center mt-4">
                     <p className="text-2xl font-black text-blue-600">{user.stats.totalTreks}</p>
                     <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Treks Completed</p>
                  </div>
               </div>

               <div className="bg-blue-50/50 rounded-[2.5rem] border border-blue-100/50 p-8 flex flex-col justify-center">
                  <TrendingUp className="text-blue-600 mb-4" size={32} />
                  <h3 className="text-xl font-black text-blue-900 mb-2 italic">Keep Pushing Higher!</h3>
                  <p className="text-sm font-medium text-blue-600 leading-relaxed">You are in the top 5% of explorer activity this month. Add 2 more high-altitude routes to unlock the "Mountain Goat" badge.</p>
               </div>
            </div>

            {/* Trek History List */}
            <div className="space-y-6">
                <h3 className="text-2xl font-black text-gray-900 flex items-center tracking-tighter uppercase border-b-2 border-nepalRed inline-block pb-1"><History className="mr-3 text-nepalRed" /> Personal Trail History</h3>
                <div className="grid gap-4">
                    {userHistory.map(trek => (
                        <div key={trek.id} className="bg-white border border-gray-100 p-6 rounded-[2rem] shadow-sm flex items-center justify-between hover:shadow-md hover:scale-[1.01] transition-all cursor-pointer">
                            <div className="flex items-center space-x-5">
                                <img src={trek.image} className="w-16 h-16 rounded-2xl object-cover shadow-inner" />
                                <div>
                                    <h4 className="font-black text-gray-900 uppercase tracking-tight">{trek.name}</h4>
                                    <div className="flex items-center text-[10px] font-bold text-gray-400 space-x-3 uppercase mt-1">
                                        <span className="flex items-center"><MapPin size={10} className="mr-1" /> {trek.region}</span>
                                        <span className="flex items-center"><Calendar size={10} className="mr-1" /> Completed</span>
                                    </div>
                                </div>
                            </div>
                            <div className="text-right flex flex-col items-end">
                                <span className="text-xs font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">{trek.maxAltitude}m Reached</span>
                                <span className="text-[9px] font-bold text-gray-300 mt-2 uppercase tracking-widest">VERIFIED LOG</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Badge = ({ icon, label }: any) => (
  <span className="px-3 py-1 bg-white border border-gray-100 rounded-lg shadow-sm text-[9px] font-black uppercase tracking-widest text-gray-600 flex items-center space-x-1">
    {icon} <span>{label}</span>
  </span>
);

const StatItem = ({ label, value }: any) => (
  <div>
    <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-1">{label}</p>
    <p className="text-2xl font-black text-white">{value}</p>
  </div>
);

export default UserProfile;
