
import React, { useState, useEffect } from 'react';
import { Hotel } from '../../constants/hotelData';
import { 
    Bed, Plus, Trash2, Edit3, Image as ImageIcon, 
    MapPin, DollarSign, Search, Check, X, Loader2, Save, Upload
} from 'lucide-react';

const API_BASE = 'http://localhost:5001/api/admin/hotels';

interface AdminHotel extends Hotel {
    id?: number;
}

const AdminHotels: React.FC = () => {
    const [hotels, setHotels] = useState<AdminHotel[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingHotel, setEditingHotel] = useState<AdminHotel | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState('');
    const [imagePreview, setImagePreview] = useState('');

    const [form, setForm] = useState<AdminHotel>({
        name: '',
        location: '',
        region: '',
        price: 'USD 15/night',
        image: ''
    });

    const fetchHotels = async () => {
        setLoading(true);
        try {
            const res = await fetch(API_BASE);
            const data = await res.json();
            setHotels(data || []);
        } catch (err) {
            console.error('Fetch error:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHotels();
    }, []);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            const result = ev.target?.result as string;
            setImagePreview(result);
            setForm(f => ({ ...f, image: result }));
        };
        reader.readAsDataURL(file);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            const url = editingHotel ? `${API_BASE}/${editingHotel.id}` : API_BASE;
            const method = editingHotel ? 'PUT' : 'POST';
            
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            
            const data = await res.json();
            if (data.success) {
                setMessage(editingHotel ? 'Property updated successfully!' : 'Property registered successfully!');
                setShowModal(false);
                setEditingHotel(null);
                setForm({ name: '', location: '', region: '', price: 'USD 15/night', image: '' });
                setImagePreview('');
                fetchHotels();
                setTimeout(() => setMessage(''), 3000);
            }
        } catch (err) {
            console.error('Save error:', err);
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = async (id: number, name: string) => {
        if (window.confirm(`Are you sure you want to remove ${name}?`)) {
            try {
                const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
                const data = await res.json();
                if (data.success) {
                    setHotels(hotels.filter(h => h.id !== id));
                    setMessage('Property removed from database.');
                    setTimeout(() => setMessage(''), 3000);
                }
            } catch (err) {
                console.error('Delete error:', err);
            }
        }
    };

    const openEdit = (hotel: AdminHotel) => {
        setEditingHotel(hotel);
        setForm({ ...hotel });
        setImagePreview(hotel.image || '');
        setShowModal(true);
    };

    const openAdd = () => {
        setEditingHotel(null);
        setForm({ name: '', location: '', region: '', price: 'USD 15/night', image: '' });
        setImagePreview('');
        setShowModal(true);
    };

    const closeForm = () => {
        setShowModal(false);
        setEditingHotel(null);
        setImagePreview('');
        setForm({ name: '', location: '', region: '', price: 'USD 15/night', image: '' });
    };

    const filteredHotels = hotels.filter(h => 
        h.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        h.region.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-8 space-y-8">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight flex items-center">
                        <Bed className="mr-4 text-[#E94E4E]" size={40} /> Accommodation
                    </h1>
                    <p className="text-gray-400 font-medium tracking-tight mt-1">{hotels.length} verified properties in system</p>
                </div>
                <button 
                    onClick={openAdd}
                    className="bg-[#E94E4E] text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-[#E94E4E]/20 hover:scale-[1.05] active:scale-95 transition-all flex items-center space-x-2"
                >
                    <Plus size={18} />
                    <span>Add Property</span>
                </button>
            </div>

            {/* Alert Message */}
            {message && (
                <div className="bg-green-50 border border-green-100 p-6 rounded-[2rem] animate-in fade-in slide-in-from-top-4 flex items-center text-green-600 font-bold text-sm shadow-sm">
                    <Check className="mr-3" size={18} /> {message}
                </div>
            )}

            {/* Inventory List with Search */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            placeholder="Search properties, regions, locations..."
                            className="w-full bg-gray-50 border-none rounded-xl py-3.5 pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-[#E94E4E]/10 outline-none transition-all"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="py-20 text-center">
                            <Loader2 className="mx-auto text-gray-200 animate-spin mb-4" size={40} />
                            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Synchronizing Database...</p>
                        </div>
                    ) : (
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50/50">
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">ID</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Property Details</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Region</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Rate</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filteredHotels.map((hotel) => (
                                    <tr key={hotel.id} className="hover:bg-gray-50/30 transition-colors group">
                                        <td className="px-8 py-6">
                                            <span className="text-xs font-bold text-gray-400 uppercase">H-{String(hotel.id).padStart(3,'0')}</span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-gray-100 shadow-sm relative group-hover:shadow-md transition-all">
                                                    <img src={hotel.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={hotel.name} />
                                                </div>
                                                <div>
                                                    <p className="font-black text-gray-900 text-sm group-hover:text-[#E94E4E] transition-colors">{hotel.name}</p>
                                                    <div className="flex items-center text-xs font-bold text-gray-400 mt-1 uppercase tracking-tight">
                                                        <MapPin size={12} className="mr-1 text-[#E94E4E]" /> {hotel.location}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black uppercase tracking-widest border border-blue-100">
                                                {hotel.region}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="font-black text-gray-900 text-sm">{hotel.price}</p>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button 
                                                    onClick={() => openEdit(hotel)}
                                                    className="px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-100 transition-all flex items-center space-x-1"
                                                >
                                                    <Edit3 size={13} /> <span>Edit</span>
                                                </button>
                                                <button 
                                                    onClick={() => hotel.id && handleDelete(hotel.id, hotel.name)}
                                                    className="px-4 py-2 bg-red-50 text-red-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-100 transition-all flex items-center space-x-1"
                                                >
                                                    <Trash2 size={13} /> <span>Delete</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {!loading && filteredHotels.length === 0 && (
                    <div className="py-24 text-center">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-200 mb-6 border border-dashed border-gray-200">
                            <Bed size={40} />
                        </div>
                        <h3 className="text-xl font-black text-gray-400 uppercase tracking-tighter">No Properties Found</h3>
                        <p className="text-gray-300 font-bold mt-1 text-sm">Maybe try a different region or search term?</p>
                    </div>
                )}
            </div>

            {/* MODAL DESIGN (Similar to Hidden Gems) */}
            {showModal && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
                    <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-300">
                        <div className="p-10">
                            <div className="flex justify-between items-center mb-10">
                                <div>
                                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">{editingHotel ? 'Edit Property' : 'Add Property'}</h2>
                                    <p className="text-gray-400 font-medium text-xs mt-1">Official registry for Himalayan accommodations</p>
                                </div>
                                <button onClick={closeForm} className="p-3 bg-gray-50 text-gray-400 hover:text-gray-900 rounded-2xl transition-all">
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleSave} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Lodge / Hotel Name *</label>
                                    <div className="relative">
                                        <Bed className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                        <input 
                                            required
                                            value={form.name}
                                            onChange={e => setForm({...form, name: e.target.value})}
                                            placeholder="e.g. Everest Summit Lodge"
                                            className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-14 pr-6 font-bold text-gray-900 focus:ring-2 focus:ring-[#E94E4E]/10 outline-none transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Region</label>
                                        <select 
                                            required
                                            value={form.region}
                                            onChange={e => setForm({...form, region: e.target.value})}
                                            className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 font-bold text-gray-900 focus:ring-2 focus:ring-[#E94E4E]/10 outline-none transition-all appearance-none cursor-pointer"
                                        >
                                            <option value="">Select Region</option>
                                            <option value="Everest">Everest</option>
                                            <option value="Annapurna">Annapurna</option>
                                            <option value="Manaslu">Manaslu</option>
                                            <option value="Mustang">Mustang</option>
                                            <option value="Langtang">Langtang</option>
                                            <option value="Kathmandu">Kathmandu</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Location</label>
                                        <div className="relative">
                                            <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                            <input 
                                                required
                                                value={form.location}
                                                onChange={e => setForm({...form, location: e.target.value})}
                                                placeholder="e.g. Namche Village"
                                                className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-14 pr-6 font-bold text-gray-900 focus:ring-2 focus:ring-[#E94E4E]/10 outline-none transition-all"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Nightly Rate (Pricing)</label>
                                    <div className="relative">
                                        <DollarSign className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                        <input 
                                            required
                                            value={form.price}
                                            onChange={e => setForm({...form, price: e.target.value})}
                                            placeholder="USD 25/night"
                                            className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-14 pr-6 font-bold text-gray-900 focus:ring-2 focus:ring-[#E94E4E]/10 outline-none transition-all"
                                        />
                                    </div>
                                </div>

                                {/* Image Upload Component */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Property Visuals</label>
                                    <label className="flex flex-col items-center justify-center w-full h-56 border-2 border-dashed border-gray-100 rounded-[2rem] cursor-pointer hover:border-[#E94E4E]/30 transition-all bg-gray-50/50 hover:bg-white overflow-hidden relative group">
                                        {imagePreview ? (
                                            <>
                                                <img src={imagePreview} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                                                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                                                    <div className="flex items-center space-x-2 text-white font-black text-[10px] uppercase tracking-widest">
                                                        <Upload size={14} /> <span>Change Image</span>
                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="flex flex-col items-center justify-center text-center p-8">
                                                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-gray-300 mb-4">
                                                    <ImageIcon size={30} />
                                                </div>
                                                <p className="text-sm font-bold text-gray-500">Upload Property Photo</p>
                                                <p className="text-[10px] font-black text-gray-300 mt-1 uppercase tracking-widest">Click or drag to upload from device</p>
                                            </div>
                                        )}
                                        <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                                    </label>
                                    {imagePreview && (
                                        <button onClick={() => { setImagePreview(''); setForm(f => ({ ...f, image: '' })); }}
                                            className="text-[10px] font-black text-red-400 hover:text-red-600 uppercase tracking-[0.2em] mt-2 flex items-center space-x-1 pl-2">
                                            <X size={12} /> <span>Remove Image</span>
                                        </button>
                                    )}
                                </div>

                                <div className="flex justify-end space-x-4 pt-6 mt-4 border-t border-gray-50">
                                    <button 
                                        type="button"
                                        onClick={closeForm}
                                        className="px-10 py-4 rounded-2xl text-xs font-black uppercase tracking-widest text-gray-400 hover:text-gray-900 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        disabled={isSaving}
                                        className="bg-[#E94E4E] text-white px-12 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-[#E94E4E]/20 hover:scale-[1.05] active:scale-95 transition-all flex items-center space-x-2 disabled:opacity-50"
                                    >
                                        {isSaving ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
                                        <span>{isSaving ? 'Synchronizing...' : (editingHotel ? 'Save Changes' : 'Register Property')}</span>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminHotels;
