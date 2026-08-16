import React, { useState, useEffect } from 'react';
import { Search, MapPin, Calendar, User, Mail, CheckCircle, Clock, XCircle, Filter } from 'lucide-react';

const AdminBookings: React.FC = () => {
    const [trekBookings, setTrekBookings] = useState<any[]>([]);
    const [hotelBookings, setHotelBookings] = useState<any[]>([]);
    const [filter, setFilter] = useState<'all' | 'treks' | 'hotels'>('all');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [tRes, hRes] = await Promise.all([
                    fetch('http://localhost:5001/api/admin/bookings'),
                    fetch('http://localhost:5001/api/admin/hotel-bookings')
                ]);
                const tData = await tRes.json();
                const hData = await hRes.json();
                setTrekBookings(tData);
                setHotelBookings(hData);
            } catch (err) {
                console.error('Error fetching bookings:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const allBookings = [
        ...trekBookings.map(b => ({ ...b, type: 'Trek' })),
        ...hotelBookings.map(b => ({ ...b, type: 'Hotel', trek_name: b.location, explorer_name: b.full_name }))
    ].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    const filtered = allBookings.filter(b => {
        if (filter === 'treks') return b.type === 'Trek';
        if (filter === 'hotels') return b.type === 'Hotel';
        return true;
    });

    const updateStatus = async (type: string, id: number, currentStatus: string) => {
        const newStatus = currentStatus === 'Pending' ? 'Confirmed' : 'Pending';
        const endpoint = type === 'Trek' 
            ? `http://localhost:5001/api/admin/bookings/${id}/status`
            : `http://localhost:5001/api/admin/hotel-bookings/${id}/status`;
            
        try {
            const res = await fetch(endpoint, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });
            if (res.ok) {
                // Refresh local state or re-fetch
                if (type === 'Trek') {
                    setTrekBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus } : b));
                } else {
                    setHotelBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus } : b));
                }
            }
        } catch (err) {
            console.error('Update Status Error:', err);
        }
    };

    if (loading) {
        return <div className="p-10 text-center font-bold text-gray-400">Loading bookings...</div>;
    }

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tighter mb-2">Bookings</h1>
                    <p className="text-gray-400 font-medium tracking-tight">Monitor trek and accommodation requests</p>
                </div>
                <div className="flex bg-gray-100 p-1.5 rounded-2xl">
                    <button onClick={() => setFilter('all')} 
                        className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${filter === 'all' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400'}`}>All</button>
                    <button onClick={() => setFilter('treks')} 
                        className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${filter === 'treks' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400'}`}>Treks</button>
                    <button onClick={() => setFilter('hotels')} 
                        className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${filter === 'hotels' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400'}`}>Hotels</button>
                </div>
            </div>

            <div className="grid gap-6">
                {filtered.map((booking, idx) => (
                    <div key={idx} className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all flex items-center justify-between group">
                        <div className="flex items-center space-x-8 text-left">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${booking.type === 'Trek' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
                                {booking.type === 'Trek' ? <MapPin size={24} /> : <Calendar size={24} />}
                            </div>

                            <div>
                                <div className="flex items-center space-x-3 mb-1">
                                    <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${booking.type === 'Trek' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                                        {booking.type} Request
                                    </span>
                                    <span className="text-[10px] font-bold text-gray-300">
                                        {new Date(booking.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                                <h3 className="text-xl font-black text-gray-900">{booking.trek_name}</h3>
                                <div className="flex items-center space-x-4 mt-2">
                                    <span className="flex items-center text-xs font-bold text-gray-400"><User size={12} className="mr-1.5" /> {booking.explorer_name}</span>
                                    <span className="flex items-center text-xs font-bold text-gray-400"><Mail size={12} className="mr-1.5" /> {booking.email}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center space-x-12">
                            <div className="text-right">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-300 mb-1">Status</p>
                                <button 
                                    onClick={() => updateStatus(booking.type, booking.id, booking.status || 'Pending')}
                                    className={`flex items-center font-black text-xs px-4 py-2 rounded-xl transition-all ${
                                        (booking.status || 'Pending') === 'Confirmed' 
                                            ? 'bg-green-50 text-green-600' 
                                            : 'bg-orange-50 text-orange-600'
                                    }`}>
                                    { (booking.status || 'Pending') === 'Confirmed' ? <CheckCircle size={14} className="mr-1.5" /> : <Clock size={14} className="mr-1.5" /> }
                                    {(booking.status || 'Pending').toUpperCase()}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="bg-white rounded-[3rem] p-20 text-center border border-dashed border-gray-200">
                    <p className="text-gray-400 font-medium">No bookings found for this filter.</p>
                </div>
            )}
        </div>
    );
};

export default AdminBookings;
