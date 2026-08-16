import React, { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  Download,
  Plus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Trash2,
  X,
  Save,
  Upload
} from 'lucide-react';

import { ViewState } from '../../types';

interface Props {
  setView: (view: ViewState) => void;
}

const AdminLocations: React.FC<Props> = ({ setView }) => {
  const [treks, setTreks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const pageSize = 10;

  // Edit modal state
  const [editingTrek, setEditingTrek] = useState<any>(null);
  const [editForm, setEditForm] = useState<any>({});
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');

  // Delete confirm state
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchTreks = (page: number = 1) => {
    setLoading(true);
    fetch(`http://localhost:5001/api/treks?page=${page}&limit=${pageSize}&q=${search}`)
      .then(res => res.json())
      .then(data => { 
        // Backend returns { treks, total, page, limit }
        const treksArray = Array.isArray(data.treks) ? data.treks : Array.isArray(data) ? data : [];
        setTreks(treksArray); 
        setTotalItems(data.total || treksArray.length);
        setCurrentPage(data.page || page);
        setLoading(false); 
      })
      .catch((err) => {
        console.error('Error fetching treks:', err);
        setLoading(false);
      });
  };

  useEffect(() => { fetchTreks(currentPage); }, [currentPage]);
  
  // Re-fetch when search changes (reset to page 1)
  useEffect(() => { if (currentPage === 1) fetchTreks(1); else setCurrentPage(1); }, [search]);

  const filtered = treks.filter(t =>
    t.name?.toLowerCase().includes(search.toLowerCase()) ||
    t.region?.toLowerCase().includes(search.toLowerCase())
  );

  // ─── Edit ───────────────────────────────────────────────────────────────────
  const openEdit = (trek: any) => {
    setEditingTrek(trek);
    setEditForm({ ...trek });
    setSaveMsg('');
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const result = ev.target?.result as string;
        setEditForm({ ...editForm, image: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveEdit = async () => {
    setSaving(true);
    setSaveMsg('');
    try {
      const res = await fetch(`http://localhost:5001/api/treks/${editForm.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm)
      });
      const data = await res.json();
      if (data.success) {
        setSaveMsg('Saved!');
        fetchTreks();
        setTimeout(() => setEditingTrek(null), 800);
      } else {
        setSaveMsg('Error saving. Try again.');
      }
    } catch {
      setSaveMsg('Server error.');
    } finally {
      setSaving(false);
    }
  };

  // ─── Delete ──────────────────────────────────────────────────────────────────
  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`http://localhost:5001/api/treks/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setTreks(prev => prev.filter(t => t.id !== id));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter mb-2">Location Management</h1>
          <p className="text-gray-400 font-medium tracking-tight">{treks.length} trek locations found</p>
        </div>
        <button
          onClick={() => setView(ViewState.ADMIN_ADD_LOCATION)}
          className="bg-[#E94E4E] text-white px-8 py-4 rounded-2xl text-sm font-black uppercase tracking-widest shadow-xl shadow-[#E94E4E]/20 hover:scale-105 transition-all flex items-center space-x-2">
          <Plus size={18} />
          <span>Add Location</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex flex-wrap items-center justify-between gap-6">
        <div className="relative w-96">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search locations..."
            className="w-full bg-gray-50 border-none rounded-xl py-3 pl-12 pr-4 text-sm font-medium"
          />
        </div>
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 px-6 py-3 border border-gray-200 rounded-xl text-xs font-black uppercase tracking-widest text-gray-600 hover:bg-gray-50">
            <Download size={16} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mb-10">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-8 py-6 text-[10px] font-black uppercase text-gray-400 tracking-widest">ID</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase text-gray-400 tracking-widest">Name</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase text-gray-400 tracking-widest">Region</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase text-gray-400 tracking-widest">Difficulty</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase text-gray-400 tracking-widest">Altitude</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase text-gray-400 tracking-widest">Duration</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase text-gray-400 tracking-widest">Status</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase text-gray-400 tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan={8} className="py-20 text-center text-gray-400 font-bold text-sm">Loading...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={8} className="py-20 text-center text-gray-400 font-bold text-sm">No locations found</td></tr>
              ) : filtered.map((trek, idx) => (
                <tr key={trek.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-8 py-5">
                    <span className="text-xs font-bold text-gray-400">TRK-{trek.id.toString().padStart(3, '0')}</span>
                  </td>
                  <td className="px-8 py-5">
                    <p className="text-sm font-black text-gray-900">{trek.name}</p>
                  </td>
                  <td className="px-8 py-5 text-sm font-bold text-gray-500">{trek.region}</td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black ${
                      trek.difficulty === 'Hard' || trek.difficulty === 'Expert' ? 'bg-red-50 text-red-600' :
                      trek.difficulty === 'Moderate' ? 'bg-orange-50 text-orange-600' :
                      'bg-green-50 text-green-600'}`}>
                      {trek.difficulty}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-sm font-bold text-gray-900">{trek.maxAltitude ? `${trek.maxAltitude}m` : '-'}</td>
                  <td className="px-8 py-5 text-sm font-bold text-gray-500">{trek.days} days</td>
                  <td className="px-8 py-5">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 size={16} className="text-green-500" />
                      <span className="text-xs font-bold text-green-600">Published</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center space-x-2">
                      {/* Edit Button */}
                      <button
                        onClick={() => openEdit(trek)}
                        className="flex items-center space-x-1 px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-100 transition-all"
                      >
                        <Pencil size={13} />
                        <span>Edit</span>
                      </button>
                      {/* Delete Button */}
                      <button
                        onClick={() => setDeletingId(trek.id)}
                        className="flex items-center space-x-1 px-4 py-2 bg-red-50 text-red-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-100 transition-all"
                      >
                        <Trash2 size={13} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-8 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs font-bold text-gray-400">
            Showing {(currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, totalItems)} of {totalItems} locations
          </span>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 text-gray-300 hover:text-gray-900 disabled:opacity-30 cursor-pointer">
              <ChevronLeft size={20} />
            </button>
            
            {Array.from({ length: Math.ceil(totalItems / pageSize) }, (_, i) => i + 1).map(p => (
              <button 
                key={p} 
                onClick={() => setCurrentPage(p)}
                className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${p === currentPage ? 'bg-[#E94E4E] text-white shadow-lg shadow-[#E94E4E]/20' : 'text-gray-400 hover:bg-gray-50'}`}>
                {p}
              </button>
            ))}
            
            <button 
              onClick={() => setCurrentPage(p => Math.min(Math.ceil(totalItems / pageSize), p + 1))}
              disabled={currentPage >= Math.ceil(totalItems / pageSize)}
              className="p-2 text-gray-300 hover:text-gray-900 disabled:opacity-30 cursor-pointer">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* ── Edit Modal ─────────────────────────────────────────────────────────── */}
      {editingTrek && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-10">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-black text-gray-900">Edit Location</h2>
                <button onClick={() => setEditingTrek(null)} className="p-2 text-gray-400 hover:text-gray-900">
                  <X size={20} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <EditInput label="Name" name="name" value={editForm.name} onChange={handleEditChange} />
                <EditInput label="Region" name="region" value={editForm.region} onChange={handleEditChange} />
                <EditInput label="Max Altitude (m)" name="maxAltitude" value={editForm.maxAltitude} onChange={handleEditChange} />
                <EditInput label="Days" name="days" value={editForm.days} onChange={handleEditChange} />
                <div className="space-y-2 md:col-span-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Difficulty</label>
                  <div className="flex gap-3">
                    {['Easy', 'Moderate', 'Hard', 'Expert'].map(d => (
                      <button key={d} onClick={() => setEditForm({ ...editForm, difficulty: d })}
                        className={`px-5 py-2 rounded-xl text-[10px] font-black ${editForm.difficulty === d ? 'bg-[#E94E4E] text-white shadow-lg' : 'bg-gray-100 text-gray-400'}`}>
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Cover Image</label>
                  <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer hover:border-[#E94E4E]/40 transition-all bg-gray-50 relative overflow-hidden group">
                     {editForm.image ? (
                       <>
                         <img src={editForm.image} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                           <div className="bg-white/20 backdrop-blur-md p-3 rounded-full">
                             <Upload className="text-white" size={24} />
                           </div>
                         </div>
                       </>
                     ) : (
                       <div className="flex flex-col items-center justify-center text-center p-6">
                         <Upload size={28} className="text-gray-300 mb-2" />
                         <p className="text-xs font-bold text-gray-400">Click to upload new image</p>
                       </div>
                     )}
                     <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  </label>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Description</label>
                  <textarea name="description" value={editForm.description || ''} onChange={(e: any) => setEditForm({ ...editForm, description: e.target.value })}
                    rows={3}
                    className="w-full bg-gray-50 rounded-xl py-3 px-5 text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#E94E4E]/20 border-none resize-none" />
                </div>
              </div>

              {saveMsg && (
                <p className={`mt-4 text-xs font-black ${saveMsg === 'Saved!' ? 'text-green-500' : 'text-red-500'}`}>{saveMsg}</p>
              )}

              <div className="flex justify-end space-x-4 mt-8 pt-6 border-t border-gray-100">
                <button onClick={() => setEditingTrek(null)} className="px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest text-gray-400 hover:text-gray-900 transition-colors">
                  Cancel
                </button>
                <button onClick={handleSaveEdit} disabled={saving}
                  className="bg-[#E94E4E] text-white px-10 py-3 rounded-xl text-xs font-black uppercase tracking-widest flex items-center space-x-2 shadow-lg shadow-[#E94E4E]/20 hover:scale-105 transition-all disabled:opacity-50">
                  <Save size={15} />
                  <span>{saving ? 'Saving...' : 'Save Changes'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Confirm Modal ───────────────────────────────────────────────── */}
      {deletingId && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-[2.5rem] shadow-2xl p-10 max-w-sm w-full text-center">
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trash2 size={28} className="text-[#E94E4E]" />
            </div>
            <h2 className="text-xl font-black text-gray-900 mb-2">Delete Location?</h2>
            <p className="text-sm text-gray-400 font-medium mb-8">This will permanently remove this trek from the database. This action cannot be undone.</p>
            <div className="flex justify-center space-x-4">
              <button onClick={() => setDeletingId(null)} className="px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest text-gray-400 hover:text-gray-900 border border-gray-200">
                Cancel
              </button>
              <button onClick={() => handleDelete(deletingId)}
                className="bg-[#E94E4E] text-white px-10 py-3 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-[#E94E4E]/20 hover:scale-105 transition-all">
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const EditInput = ({ label, name, value, onChange }: any) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">{label}</label>
    <input name={name} value={value ?? ''} onChange={onChange}
      className="w-full bg-gray-50 rounded-xl py-3 px-5 text-sm font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#E94E4E]/20 border-none" />
  </div>
);

const FilterSelect = ({ label }: any) => (
  <button className="px-6 py-3 bg-gray-50 rounded-xl text-xs font-black text-gray-700 hover:bg-gray-100 transition-all">
    {label}
  </button>
);

export default AdminLocations;
