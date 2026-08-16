import React, { useEffect, useState } from 'react';
import { Award, Calendar, Compass, MapPin, Activity, Zap, TrendingUp, History, User as UserIcon, BedDouble } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface UserProfileProps {
  user: any;
}

const UserProfile: React.FC<UserProfileProps> = ({ user: loggedInUser }) => {
  const [trailHistory, setTrailHistory] = useState<any[]>([]);
  const [userBookings, setUserBookings] = useState<{ treks: any[], hotels: any[] }>({ treks: [], hotels: [] });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // If no user is logged in, we don't need to fetch anything
    if (!loggedInUser) return;
    
    /**
     * FETCH USER DATA
     * We fetch the user's trekking history and their guide/hotel bookings 
     * from our backend API using the user ID.
     */
    const loadAccountData = async () => {
      try {
        // 1. Fetch the user's completed/planned treks
        const historyResponse = await fetch(`http://localhost:5001/api/itinerary/${loggedInUser.id}`);
        const historyData = await historyResponse.json();
        setTrailHistory(historyData || []);

        // 2. Fetch the user's service bookings (Guides, Porters, Hotels)
        const bookingsResponse = await fetch(`http://localhost:5001/api/user-bookings/${loggedInUser.id}`);
        const bookingsData = await bookingsResponse.json();
        setUserBookings(bookingsData);
      } catch (error) {
        console.error('❌ Error loading profile data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadAccountData();
  }, [loggedInUser?.id]);

  if (!loggedInUser) return <div className="pt-32 text-center font-bold text-gray-400">Please login to view profile.</div>;

  const data = [
    { name: 'Completed', value: trailHistory.length },
    { name: 'Planned', value: 5 },
  ];
  const COLORS = ['#3B82F6', '#E5E7EB'];

  return (
    <div className="min-h-screen bg-white pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Profile Sidebar */}
          <div className="space-y-8">
            <div className="bg-gray-50 rounded-[3rem] p-10 text-center border border-gray-100 shadow-sm relative overflow-hidden group">
               <div className="absolute top-0 left-0 w-full h-32 bg-nepalBlue opacity-10 group-hover:opacity-20 transition-opacity"></div>
               <div className="w-32 h-32 rounded-[2rem] mx-auto mb-6 border-4 border-white shadow-xl relative z-10 bg-gray-200 flex items-center justify-center overflow-hidden">
                 <UserIcon size={64} className="text-gray-400" />
               </div>
               <h1 className="text-2xl font-black text-gray-900 mb-1">{loggedInUser.username}</h1>
               <p className="text-xs font-bold text-nepalRed uppercase tracking-widest mb-6">Master Trekker</p>
               <div className="flex justify-center space-x-2">
                 <Badge icon={<Award size={12} />} label="Himalaya Pro" />
                 <Badge icon={<Compass size={12} />} label="Pathfinder" />
               </div>
            </div>

            <div className="bg-black text-white rounded-[3rem] p-10 shadow-2xl shadow-black/20">
               <h3 className="text-xl font-black mb-8 flex items-center border-b border-white/10 pb-4 tracking-tighter uppercase"><Activity size={20} className="mr-3 text-nepalRed" /> Expedition Logs</h3>
               <div className="space-y-6">
                 <StatItem label="TOTAL TREKS" value={trailHistory.length.toString()} />
                 <StatItem label="TOTAL DISTANCE" value={`${trailHistory.length * 42} KM`} />
                 <StatItem label="PEAK ALTITUDE" value="5364 M" />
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
                     <p className="text-2xl font-black text-blue-600">{trailHistory.length}</p>
                     <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Treks Logged</p>
                  </div>
               </div>

               <div className="bg-blue-50/50 rounded-[2.5rem] border border-blue-100/50 p-8 flex flex-col justify-center">
                  <TrendingUp className="text-blue-600 mb-4" size={32} />
                  <h3 className="text-xl font-black text-blue-900 mb-2 italic">Keep Pushing Higher!</h3>
                  <p className="text-sm font-medium text-blue-600 leading-relaxed">You are in the top 5% of explorer activity this month. Log 2 more routes to unlock the "Mountain Goat" badge.</p>
               </div>
            </div>

            {/* Trek History List */}
            <div className="space-y-6">
                <h3 className="text-2xl font-black text-gray-900 flex items-center tracking-tighter uppercase border-b-2 border-nepalRed inline-block pb-1"><History className="mr-3 text-nepalRed" /> Trail History</h3>
                <div className="grid gap-4">
                    {trailHistory.length === 0 ? (
                      <div className="p-10 text-center border border-dashed border-gray-200 rounded-3xl text-gray-400 font-bold">No treks logged yet. Start exploring!</div>
                    ) : trailHistory.map((trek, idx) => (
                        <div key={idx} className="bg-white border border-gray-100 p-6 rounded-[2rem] shadow-sm flex items-center justify-between hover:shadow-md hover:scale-[1.01] transition-all cursor-pointer">
                            <div className="flex items-center space-x-5">
                                <img src={trek.image} className="w-16 h-16 rounded-2xl object-cover shadow-inner" />
                                <div>
                                    <h4 className="font-black text-gray-900 uppercase tracking-tight">{trek.name}</h4>
                                    <div className="flex items-center text-[10px] font-bold text-gray-400 space-x-3 uppercase mt-1">
                                        <span className="flex items-center"><MapPin size={10} className="mr-1" /> {trek.region}</span>
                                        <span className="flex items-center"><Calendar size={10} className="mr-1" /> Logged</span>
                                    </div>
                                </div>
                            </div>
                            <div className="text-right flex flex-col items-end">
                                <span className="text-xs font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">VERIFIED</span>
                                <span className="text-[9px] font-bold text-gray-300 mt-2 uppercase tracking-widest">EXPEDITION COMPLETE</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Service Bookings List */}
            <div className="space-y-6">
                <h3 className="text-2xl font-black text-gray-900 flex items-center tracking-tighter uppercase border-b-2 border-nepalBlue inline-block pb-1"><Zap className="mr-3 text-nepalBlue" /> Service Bookings</h3>
                <div className="grid gap-4">
                    {userBookings.treks.map((b, idx) => (
                        <div key={`t-${idx}`} className="bg-blue-50/30 border border-blue-100/50 p-6 rounded-[2rem] flex items-center justify-between">
                            <div className="flex items-center space-x-5">
                                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm"><UserIcon size={20} /></div>
                                <div>
                                    <h4 className="font-black text-gray-900 uppercase tracking-tight">{b.guide_name} ({b.staff_role})</h4>
                                    <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-0.5">Assigned to: {b.trek_name}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Status</span>
                                <span className="text-[10px] font-black text-green-600 bg-green-50 px-2 py-1 rounded-md uppercase">Confirmed</span>
                            </div>
                        </div>
                    ))}
                    {userBookings.hotels.map((b, idx) => (
                        <div key={`h-${idx}`} className="bg-purple-50/30 border border-purple-100/50 p-6 rounded-[2rem] flex items-center justify-between">
                            <div className="flex items-center space-x-5">
                                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-purple-600 shadow-sm"><BedDouble size={20} /></div>
                                <div>
                                    <h4 className="font-black text-gray-900 uppercase tracking-tight">{b.location} Lodge</h4>
                                    <p className="text-[10px] font-bold text-purple-600 uppercase tracking-widest mt-0.5">{b.accommodation_type} • {b.guests} Guests</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Dates</span>
                                <span className="text-[10px] font-black text-gray-900">{new Date(b.check_in).toLocaleDateString()} - {new Date(b.check_out).toLocaleDateString()}</span>
                            </div>
                        </div>
                    ))}
                    {userBookings.treks.length === 0 && userBookings.hotels.length === 0 && (
                      <div className="p-10 text-center border border-dashed border-gray-200 rounded-3xl text-gray-400 font-bold">No guides or lodges booked.</div>
                    )}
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
