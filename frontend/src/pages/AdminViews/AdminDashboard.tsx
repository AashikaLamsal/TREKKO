import React, { useEffect, useState } from 'react';
import { 
  MapPin, 
  Users, 
  Navigation, 
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Zap,
  Activity,
  UserCheck,
  ChevronRight,
  Bed
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

import { ViewState } from '../../types';
import { api } from '../../services/api';

interface Props {
  setView: (view: ViewState) => void;
}

const AdminDashboard: React.FC<Props> = ({ setView }) => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const stats = await api.getAdminStats();
        setData(stats);
      } catch (err) {
        console.error('❌ Admin Stats Fetch Error:', err);
      }
    };
    fetchStats();
  }, []);

  if (!data) return null;

  return (
    <div className="space-y-10">
      {/* Title Section */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter mb-2">Dashboard</h1>
          <p className="text-gray-400 font-medium tracking-tight">Welcome back, Admin Aashika</p>
        </div>
        <div className="bg-[#FFF4F4] px-6 py-4 rounded-2xl border border-[#FFE0E0] flex items-center space-x-4">
           <AlertTriangle className="text-[#E94E4E]" size={24} />
           <div>
              <p className="text-xs font-black text-[#E94E4E] uppercase tracking-widest">3 Active SOS Alerts</p>
              <button 
                onClick={() => setView(ViewState.ANALYTICS)}
                className="text-[10px] font-bold text-gray-400 hover:text-[#E94E4E] transition-colors uppercase">
                View Emergency Center
              </button>
           </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard 
          icon={<MapPin className="text-green-500" />} 
          bg="bg-green-50" 
          label="Total Trek Locations" 
          value={data.stats.totalTreks} 
          trend="+12%" 
          up 
        />
        <StatCard 
          icon={<Users className="text-blue-500" />} 
          bg="bg-blue-50" 
          label="Active Trekkers" 
          value={data.stats.activeTrekkers.toLocaleString()} 
          trend="+8%" 
          up 
        />
        <StatCard 
          icon={<Navigation className="text-purple-500" />} 
          bg="bg-purple-50" 
          label="Total Itineraries" 
          value={data.stats.totalItineraries} 
          trend="+5%" 
          up 
        />
        <StatCard 
          icon={<AlertTriangle className="text-red-500" />} 
          bg="bg-red-50" 
          label="Emergency Alerts Today" 
          value={data.stats.emergencyAlerts} 
          trend="-2" 
        />
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-10 border border-gray-100 shadow-sm border-b-4 border-b-[#E94E4E]">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl font-black text-gray-900 tracking-tight">Trekking Activity</h3>
            <div className="bg-gray-50 p-1.5 rounded-xl flex space-x-1">
              {['7D', '30D', '90D'].map(t => (
                <button key={t} className={`px-4 py-2 rounded-lg text-[10px] font-black tracking-widest transition-all ${t === '7D' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}>{t}</button>
              ))}
            </div>
          </div>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.activity}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#E94E4E" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#E94E4E" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 700, fill: '#94A3B8'}} dy={10} />
                <YAxis hide />
                <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', fontWeight:900}} />
                <Area type="monotone" dataKey="count" stroke="#E94E4E" strokeWidth={4} fillOpacity={1} fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Popular Routes */}
        <div className="bg-white rounded-[2.5rem] p-10 border border-gray-100 shadow-sm">
          <h3 className="text-xl font-black text-gray-900 tracking-tight mb-10">Popular Routes</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.popularRoutes} layout="vertical" margin={{ left: 20 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 800, fill: '#475569'}} width={120} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="count" fill="#E94E4E" radius={[0, 10, 10, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Lower Section: Activity & Actions */}
      <div className="grid lg:grid-cols-3 gap-10">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-10 border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl font-black text-gray-900 tracking-tight">Recent Activity</h3>
            <button className="text-xs font-black text-[#E94E4E] hover:underline uppercase tracking-widest">View all</button>
          </div>
          <div className="space-y-8">
            <ActivityItem icon={<Plus size={18} />} bg="bg-green-50" text="green-600" title="New trek added" desc="Sandakphu Ridge Trail added to Darjeeling region" time="2 min ago" />
            <ActivityItem icon={<AlertTriangle size={18} />} bg="bg-red-50" text="red-600" title="SOS Raised" desc="Trekker Arjun Mehta triggered SOS near Roopkund" time="18 min ago" />
            <ActivityItem icon={<Zap size={18} />} bg="bg-yellow-50" text="yellow-600" title="Hidden gem submitted" desc="Crystal Lake viewpoint submitted by user @trekkingboy" time="45 min ago" />
            <ActivityItem icon={<Activity size={18} />} bg="bg-blue-50" text="blue-600" title="Itinerary updated" desc="Annapurna Circuit 14-day plan revised with new camp info" time="1 hr ago" />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <h3 className="text-xl font-black text-gray-900 tracking-tight">Quick Actions</h3>
          <div className="grid grid-cols-1 gap-4">
            <QuickActionButton 
                icon={<MapPin size={20} />} 
                bg="bg-green-50" 
                text="text-green-600" 
                label="Add Location" 
                onClick={() => setView(ViewState.ADMIN_ADD_LOCATION)}
            />
            <QuickActionButton 
                icon={<Navigation size={20} />} 
                bg="bg-orange-50" 
                text="text-orange-600" 
                label="New Itinerary" 
                onClick={() => setView(ViewState.ADMIN_ITINERARIES)}
            />
            <QuickActionButton 
                icon={<AlertTriangle size={20} />} 
                bg="bg-red-50" 
                text="text-red-600" 
                label="Emergency Center" 
                onClick={() => setView(ViewState.ANALYTICS)}
            />
            <QuickActionButton 
                icon={<Users size={20} />} 
                bg="bg-purple-50" 
                text="text-purple-600" 
                label="User Management" 
                onClick={() => setView(ViewState.ADMIN_USERS)}
            />
            <QuickActionButton 
                icon={<Bed size={20} />} 
                bg="bg-blue-50" 
                text="text-blue-600" 
                label="Accommodations" 
                onClick={() => setView(ViewState.ADMIN_HOTELS)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, bg, label, value, trend, up }: any) => (
  <div className="bg-white rounded-[2rem] p-10 border border-gray-100 shadow-sm transition-all hover:scale-[1.02] duration-300">
    <div className="flex justify-between items-start mb-6">
      <div className={`p-4 ${bg} rounded-2xl`}>{icon}</div>
      <div className={`flex items-center space-x-1 ${up ? 'text-green-500' : 'text-red-500'}`}>
        {up ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        <span className="text-xs font-black">{trend}</span>
      </div>
    </div>
    <p className="text-4xl font-black text-gray-900 mb-2 tracking-tighter">{value}</p>
    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}</p>
  </div>
);

const ActivityItem = ({ icon, bg, text, title, desc, time }: any) => (
  <div className="flex items-center space-x-6 group cursor-pointer">
    <div className={`p-4 ${bg} rounded-2xl transition-colors duration-300`}>
      <span className={`text-${text}`}>{icon}</span>
    </div>
    <div className="flex-1">
      <h4 className="text-sm font-black text-gray-900 mb-1 group-hover:text-[#E94E4E] transition-colors">{title}</h4>
      <p className="text-xs font-medium text-gray-400">{desc}</p>
    </div>
    <div className="text-right">
      <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{time}</p>
    </div>
  </div>
);

const QuickActionButton = ({ icon, bg, text, label, onClick }: any) => (
  <button 
    onClick={onClick}
    className="flex items-center justify-between p-6 bg-white border border-gray-100 rounded-2xl text-left hover:shadow-lg transition-all group">
    <div className="flex items-center space-x-4">
      <div className={`p-3 ${bg} ${text} rounded-xl`}>{icon}</div>
      <span className="text-sm font-black text-gray-700">{label}</span>
    </div>
    <ChevronRight className="text-gray-300 group-hover:text-[#E94E4E] group-hover:translate-x-1 transition-all" size={18} />
  </button>
);

export default AdminDashboard;
