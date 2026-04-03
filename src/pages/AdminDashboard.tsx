
import React from 'react';
import { ViewState } from '../types';
import { MOCK_USERS, SYSTEM_STATS, MOCK_ALERTS } from '../data/mockData';
import { Users, LayoutDashboard, ShieldAlert, BarChart3, Settings, Trash2, Edit } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const AdminDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900">Admin Control Panel</h1>
            <p className="text-gray-500 font-medium font-mono text-sm uppercase tracking-widest mt-1">System Monitoring & Analytics</p>
          </div>
          <div className="flex space-x-3">
            <button className="bg-white p-3 rounded-xl border border-gray-200 shadow-sm hover:bg-gray-50 transition-all">
                <Settings size={20} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Figure 1: Caption Placeholder */}
        <p className="text-[10px] text-gray-400 font-bold mb-4 uppercase">Figure 1: Admin dashboard showing system monitoring and analytics.</p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard icon={<Users className="text-blue-500" />} label="Active Trekkers" value={SYSTEM_STATS.activeUsers.toString()} />
          <StatCard icon={<LayoutDashboard className="text-purple-500" />} label="Avg. Trip Rating" value="4.8/5" />
          <StatCard icon={<ShieldAlert className="text-red-500" />} label="Active Alerts" value={MOCK_ALERTS.length.toString()} />
          <StatCard icon={<BarChart3 className="text-green-500" />} label="Total Revenue" value="$14,500" />
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-10">
            {/* User Management Table */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
              <h2 className="text-xl font-black mb-8 border-b-2 border-blue-500 inline-block pb-1 uppercase tracking-tighter">Manage Users</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-50">
                      <th className="pb-4 text-[10px] font-black uppercase text-gray-400 tracking-widest">User</th>
                      <th className="pb-4 text-[10px] font-black uppercase text-gray-400 tracking-widest">Role</th>
                      <th className="pb-4 text-[10px] font-black uppercase text-gray-400 tracking-widest">Status</th>
                      <th className="pb-4 text-[10px] font-black uppercase text-gray-400 tracking-widest">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_USERS.map(user => (
                      <tr key={user.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                        <td className="py-5">
                          <div className="flex items-center space-x-3">
                            <img src={user.avatar} className="w-10 h-10 rounded-xl bg-gray-100" />
                            <div>
                                <p className="font-bold text-gray-900 text-sm">{user.name}</p>
                                <p className="text-[10px] text-gray-400 uppercase font-bold">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-5">
                          <span className={`px-3 py-1 rounded-lg text-[10px] font-black ${user.role === 'ADMIN' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                              {user.role}
                          </span>
                        </td>
                        <td className="py-5 text-xs font-bold text-green-500">Active</td>
                        <td className="py-5">
                          <div className="flex space-x-2">
                             <button className="p-2 text-gray-400 hover:text-blue-500"><Edit size={16} /></button>
                             <button className="p-2 text-gray-400 hover:text-red-500"><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Revenue Chart */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
              <h2 className="text-xl font-black mb-1 border-b-2 border-green-500 inline-block pb-1 uppercase tracking-tighter">System Revenue</h2>
              <p className="text-[10px] text-gray-400 font-bold mb-10 uppercase">Figure 8: Analytics dashboard showing system usage and insights.</p>
              <div className="h-64 mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={SYSTEM_STATS.revenue}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                    <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                    <Bar dataKey="amount" fill="#3B82F6" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-10">
             {/* Popular Treks Distribution */}
             <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
                <h2 className="text-lg font-black mb-8 border-b-2 border-purple-500 inline-block pb-1 uppercase tracking-tighter">Popular Treks</h2>
                <div className="space-y-6">
                    {SYSTEM_STATS.popularTreks.map((trek, idx) => (
                        <div key={trek.name}>
                            <div className="flex justify-between items-end mb-2">
                                <span className="text-sm font-bold text-gray-700">{trek.name}</span>
                                <span className="text-[10px] font-black text-gray-400">{trek.count} Bookings</span>
                            </div>
                            <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden">
                                <div 
                                    className={`h-full rounded-full ${idx === 0 ? 'bg-blue-500' : idx === 1 ? 'bg-purple-500' : 'bg-green-500'}`} 
                                    style={{ width: `${(trek.count / 450) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
             </div>

             {/* System Alerts Activity */}
             <div className="bg-black text-white rounded-3xl p-8">
                <h2 className="text-lg font-black mb-6 flex items-center"><ShieldAlert className="mr-3 text-red-500" /> Active Alerts Activity</h2>
                <div className="space-y-4">
                   {MOCK_ALERTS.map(alert => (
                       <div key={alert.id} className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                           <p className="text-[10px] font-black text-red-400 uppercase tracking-widest mb-1">{alert.type} ALERT</p>
                           <p className="text-xs font-medium leading-relaxed">{alert.message}</p>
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

const StatCard = ({ icon, label, value }: any) => (
  <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex items-center space-x-5">
    <div className="p-4 bg-gray-50 rounded-2xl">{icon}</div>
    <div>
      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}</p>
      <p className="text-2xl font-black text-gray-900">{value}</p>
    </div>
  </div>
);

export default AdminDashboard;
