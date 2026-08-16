import React, { useState, useEffect } from 'react';
import {
  Search, Plus, Trash2, Pencil, X, Save, CheckCircle,
  ChevronLeft, ChevronRight, Heart, MapPin, Activity
} from 'lucide-react';

const AdminHiddenGems: React.FC = () => {
  const [gems, setGems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Add modal
  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState({ title: '', location: '', author: '', experience: '', image: '', date_posted: '', altitude: '', badge: 'Rare', difficulty: 'MODERATE' });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const pageSize = 12;
  const [addImagePreview, setAddImagePreview] = useState('');
  const [editImagePreview, setEditImagePreview] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');

  // Edit modal
  const [editingGem, setEditingGem] = useState<any>(null);
  const [editForm, setEditForm] = useState<any>({});
  const [editSaving, setEditSaving] = useState(false);
  const [editMsg, setEditMsg] = useState('');

  // Delete confirm
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const fetchGems = (page: number = 1) => {
    setLoading(true);
    fetch(`http://localhost:5001/api/gems?page=${page}&limit=${pageSize}&q=${search}&status=all`)
      .then(res => res.json())
      .then(data => {
        // Backend returns either the array directly or a paginated object
        if (Array.isArray(data)) {
          setGems(data);
          setTotalItems(data.length); 
        } else {
          setGems(data.rows || data.gems || []);
          setTotalItems(data.total || 0);
          setCurrentPage(data.page || page);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => { fetchGems(currentPage); }, [currentPage]);
  
  // Re-fetch when search changes, reset to page 1
  useEffect(() => {
    if (currentPage === 1) fetchGems(1);
    else setCurrentPage(1);
  }, [search]);

  const filtered = gems.filter(g =>
    (g.title?.toLowerCase() || '').includes(search.toLowerCase()) ||
    (g.location?.toLowerCase() || '').includes(search.toLowerCase())
  );

  // ── Add ─────────────────────────────────────────────────────────────────────
  const handleAdd = async () => {
    if (!addForm.title) { setSaveMsg('Title is required!'); return; }
    setSaving(true); setSaveMsg('');
    try {
      const res = await fetch('http://localhost:5001/api/gems', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(addForm)
      });
      const data = await res.json();
      if (data.success) {
        setSaveMsg('Hidden Gem added!');
        fetchGems();
        setTimeout(() => { setShowAdd(false); setAddForm({ title: '', location: '', author: '', experience: '', image: '', date_posted: '', altitude: '', badge: 'Rare', difficulty: 'MODERATE' }); setAddImagePreview(''); setSaveMsg(''); }, 800);
      } else {
        setSaveMsg(data.error || 'Error adding gem');
      }
    } catch { setSaveMsg('Server connection failed.'); }
    finally { setSaving(false); }
  };

  // ── Edit ────────────────────────────────────────────────────────────────────
  const openEdit = (gem: any) => { setEditingGem(gem); setEditForm({ ...gem }); setEditImagePreview(gem.image || ''); setEditMsg(''); };

  const handleAddImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setAddImagePreview(result);
      setAddForm(f => ({ ...f, image: result }));
    };
    reader.readAsDataURL(file);
  };

  const handleEditImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setEditImagePreview(result);
      setEditForm((f: any) => ({ ...f, image: result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveEdit = async () => {
    setEditSaving(true); setEditMsg('');
    try {
      const res = await fetch(`http://localhost:5001/api/gems/${editForm.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm)
      });
      const data = await res.json();
      if (data.success) { 
        setEditMsg('Saved!'); 
        fetchGems(); 
        setTimeout(() => { setEditingGem(null); setEditMsg(''); }, 700); 
      }
      else {
        setEditMsg(data.error || 'Error saving.');
        console.error('Save error:', data);
      }
    } catch (err) { 
      setEditMsg('Server error.'); 
      console.error('Fetch error:', err);
    }
    finally { setEditSaving(false); }
  };

  const handleStatusUpdate = async (id: number, newStatus: string) => {
    try {
      const res = await fetch(`http://localhost:5001/api/gems/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (data.success) {
        setGems(prev => prev.map(g => g.id === id ? { ...g, status: newStatus } : g));
      }
    } catch (e) { console.error('Status update failed:', e); }
  };

  // ── Delete 
  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:5001/api/gems/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) setGems(prev => prev.filter(g => g.id !== id));
    } catch(e) { console.error(e); }
    finally { setDeletingId(null); }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter mb-2">Hidden Gems</h1>
          <p className="text-gray-400 font-medium tracking-tight">{gems.length} gem locations found</p>
        </div>
        <button onClick={() => { setShowAdd(true); setSaveMsg(''); }}
          className="bg-[#E94E4E] text-white px-8 py-4 rounded-2xl text-sm font-black uppercase tracking-widest shadow-xl shadow-[#E94E4E]/20 hover:scale-105 transition-all flex items-center space-x-2">
          <Plus size={18} /><span>Add Gem</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
        <div className="relative w-96">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search gems..." className="w-full bg-gray-50 border-none rounded-xl py-3 pl-12 pr-4 text-sm font-medium" />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-8 py-6 text-[10px] font-black uppercase text-gray-400 tracking-widest">ID</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase text-gray-400 tracking-widest">Title</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase text-gray-400 tracking-widest">Location</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase text-gray-400 tracking-widest">Author</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase text-gray-400 tracking-widest">Likes</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase text-gray-400 tracking-widest">Date</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase text-gray-400 tracking-widest">Status</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase text-gray-400 tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan={8} className="py-20 text-center text-gray-400 font-bold text-sm">Loading...</td></tr>
              ) : (filtered || []).length === 0 ? (
                <tr><td colSpan={8} className="py-20 text-center text-gray-400 font-bold text-sm">No gems found</td></tr>
              ) : (filtered || []).map((gem) => (
                <tr key={gem.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-8 py-5"><span className="text-xs font-bold text-gray-400">GEM-{String(gem.id).padStart(3,'0')}</span></td>
                  <td className="px-8 py-5"><p className="text-sm font-black text-gray-900">{gem.title}</p></td>
                  <td className="px-8 py-5">
                    <div className="flex items-center space-x-1 text-sm font-bold text-gray-500">
                      <MapPin size={13} className="text-[#E94E4E]" /><span>{gem.location}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-sm font-bold text-gray-500">{gem.author}</td>
                  <td className="px-8 py-5">
                    <div className="flex items-center space-x-1 text-sm font-bold text-gray-500">
                      <Heart size={13} className="text-[#E94E4E]" /><span>{gem.likes ?? 0}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-sm font-bold text-gray-400">{gem.date_posted || '—'}</td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black ${
                      gem.status === 'Approved' ? 'bg-green-50 text-green-600' :
                      gem.status === 'Rejected' ? 'bg-red-50 text-red-600' :
                      'bg-orange-50 text-orange-600'}`}>
                      {gem.status || 'Pending'}
                    </span>
                  </td>
                   <td className="px-8 py-5">
                    <div className="flex items-center space-x-1">
                      {gem.status !== 'Approved' && (
                        <button 
                          onClick={() => handleStatusUpdate(gem.id, 'Approved')}
                          className="flex items-center space-x-1 px-3 py-1.5 bg-green-50 text-green-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-green-100 transition-all border border-green-100"
                          title="Approve Gem"
                        >
                          <CheckCircle size={12} /><span>Approve</span>
                        </button>
                      )}
                      {gem.status !== 'Pending' && (
                        <button 
                          onClick={() => handleStatusUpdate(gem.id, 'Pending')}
                          className="flex items-center space-x-1 px-3 py-1.5 bg-orange-50 text-orange-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-orange-100 transition-all border border-orange-100"
                          title="Set to Pending"
                        >
                          <Activity size={12} /><span>Pending</span>
                        </button>
                      )}
                      {gem.status !== 'Rejected' && (
                        <button 
                          onClick={() => handleStatusUpdate(gem.id, 'Rejected')}
                          className="flex items-center space-x-1 px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-red-100 transition-all border border-red-100"
                          title="Reject Gem"
                        >
                          <X size={12} /><span>Reject</span>
                        </button>
                      )}
                      <button onClick={() => openEdit(gem)}
                        className="flex items-center space-x-1 px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-100 transition-all">
                        <Pencil size={13} /><span>Edit</span>
                      </button>
                      <button onClick={() => setDeletingId(gem.id)}
                        className="flex items-center space-x-1 px-4 py-2 bg-red-50 text-red-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-100 transition-all">
                        <Trash2 size={13} /><span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-8 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs font-bold text-gray-400">
             Showing {(currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, totalItems || gems.length)} of {totalItems || gems.length} gems
          </span>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 text-gray-300 hover:text-gray-900 disabled:opacity-30 cursor-pointer">
              <ChevronLeft size={20} />
            </button>
            
            {Array.from({ length: Math.ceil((totalItems || gems.length) / pageSize) }, (_, i) => i + 1).map(p => (
              <button 
                key={p} 
                onClick={() => setCurrentPage(p)}
                className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${p === currentPage ? 'bg-[#E94E4E] text-white shadow-lg' : 'text-gray-400 hover:bg-gray-50'}`}>
                {p}
              </button>
            ))}
            
            <button 
              onClick={() => setCurrentPage(p => Math.min(Math.ceil((totalItems || gems.length) / pageSize), p + 1))}
              disabled={currentPage >= Math.ceil((totalItems || gems.length) / pageSize)}
              className="p-2 text-gray-300 hover:text-gray-900 disabled:opacity-30 cursor-pointer">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* ── Add Gem Modal ─────────────────────────────────────────────────────── */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto">
            <div className="p-10">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-black text-gray-900">Add Hidden Gem</h2>
                <button onClick={() => setShowAdd(false)} className="p-2 text-gray-400 hover:text-gray-900"><X size={20} /></button>
              </div>
              <div className="space-y-5">
                <GemInput label="Title *" name="title" value={addForm.title} onChange={e => setAddForm({ ...addForm, [e.target.name]: e.target.value })} placeholder="e.g. Pangboche Hidden Valley" />
                <GemInput label="Location" name="location" value={addForm.location} onChange={e => setAddForm({ ...addForm, [e.target.name]: e.target.value })} placeholder="e.g. Khumbu, Nepal" />
                <GemInput label="Author / Submitted By" name="author" value={addForm.author} onChange={e => setAddForm({ ...addForm, [e.target.name]: e.target.value })} placeholder="e.g. Admin" />
                <div className="grid grid-cols-2 gap-4">
                  <GemInput label="Altitude" name="altitude" value={addForm.altitude} onChange={e => setAddForm({ ...addForm, altitude: e.target.value })} placeholder="e.g. 4,500m" />
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Badge</label>
                    <select name="badge" value={addForm.badge} onChange={e => setAddForm({ ...addForm, badge: e.target.value })}
                      className="w-full bg-gray-50 rounded-xl py-3 px-5 text-sm font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#E94E4E]/20 border-none appearance-none cursor-pointer">
                      <option value="Rare">Rare</option>
                      <option value="Off-Beat">Off-Beat</option>
                      <option value="Sacred">Sacred</option>
                      <option value="Secret View">Secret View</option>
                      <option value="Hidden">Hidden</option>
                      <option value="Restricted">Restricted</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Difficulty</label>
                    <select name="difficulty" value={addForm.difficulty} onChange={e => setAddForm({ ...addForm, difficulty: e.target.value })}
                      className="w-full bg-gray-50 rounded-xl py-3 px-5 text-sm font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#E94E4E]/20 border-none appearance-none cursor-pointer">
                      <option value="EASY">Easy</option>
                      <option value="MODERATE">Moderate</option>
                      <option value="HARD">Hard</option>
                      <option value="EXTREME">Extreme</option>
                    </select>
                  </div>
                </div>
                <GemInput label="Date Posted" name="date_posted" value={addForm.date_posted} onChange={e => setAddForm({ ...addForm, [e.target.name]: e.target.value })} placeholder="e.g. April 2025" />

                {/* Image Upload from device */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Cover Image</label>
                  <label className="flex flex-col items-center justify-center w-full h-44 border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer hover:border-[#E94E4E]/40 transition-all bg-gray-50 hover:bg-red-50/20 overflow-hidden relative">
                    {addImagePreview ? (
                      <img src={addImagePreview} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center p-4">
                        <span className="text-3xl mb-2">📷</span>
                        <p className="text-sm font-bold text-gray-400">Click to upload image from device</p>
                        <p className="text-[10px] font-bold text-gray-300 mt-1 uppercase tracking-widest">JPG, PNG, WEBP</p>
                      </div>
                    )}
                    <input type="file" accept="image/*" className="hidden" onChange={handleAddImageUpload} />
                  </label>
                  {addImagePreview && (
                    <button onClick={() => { setAddImagePreview(''); setAddForm(f => ({ ...f, image: '' })); }}
                      className="text-[10px] font-black text-red-400 hover:text-red-600 uppercase tracking-widest">
                      ✕ Remove image
                    </button>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Experience / Description</label>
                  <textarea name="experience" value={addForm.experience} onChange={e => setAddForm({ ...addForm, experience: e.target.value })} rows={4}
                    placeholder="Describe the experience of this hidden gem..."
                    className="w-full bg-gray-50 rounded-xl py-3 px-5 text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#E94E4E]/20 border-none resize-none" />
                </div>
              </div>
              {saveMsg && (
                <div className={`mt-4 p-3 rounded-xl flex items-center space-x-2 ${saveMsg.includes('!') && saveMsg !== 'Hidden Gem added!' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                  {saveMsg === 'Hidden Gem added!' && <CheckCircle size={16} />}
                  <span className="text-xs font-bold">{saveMsg}</span>
                </div>
              )}
              <div className="flex justify-end space-x-4 mt-8 pt-6 border-t border-gray-100">
                <button onClick={() => setShowAdd(false)} className="px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest text-gray-400 hover:text-gray-900">Cancel</button>
                <button onClick={handleAdd} disabled={saving}
                  className="bg-[#E94E4E] text-white px-10 py-3 rounded-xl text-xs font-black uppercase tracking-widest flex items-center space-x-2 shadow-lg shadow-[#E94E4E]/20 hover:scale-105 transition-all disabled:opacity-50">
                  <Save size={15} /><span>{saving ? 'Saving...' : 'Add Gem'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Edit Gem Modal ────────────────────────────────────────────────────── */}
      {editingGem && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto">
            <div className="p-10">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-black text-gray-900">Edit Hidden Gem</h2>
                <button onClick={() => setEditingGem(null)} className="p-2 text-gray-400 hover:text-gray-900"><X size={20} /></button>
              </div>
              <div className="space-y-5">
                <GemInput label="Title *" name="title" value={editForm.title} onChange={e => setEditForm({ ...editForm, [e.target.name]: e.target.value })} placeholder="e.g. Pangboche Hidden Valley" />
                <GemInput label="Location" name="location" value={editForm.location || ''} onChange={e => setEditForm({ ...editForm, [e.target.name]: e.target.value })} placeholder="e.g. Khumbu, Nepal" />
                <GemInput label="Author" name="author" value={editForm.author || ''} onChange={e => setEditForm({ ...editForm, [e.target.name]: e.target.value })} placeholder="e.g. Admin" />
                <div className="grid grid-cols-2 gap-4">
                  <GemInput label="Altitude" name="altitude" value={editForm.altitude || ''} onChange={e => setEditForm({ ...editForm, altitude: e.target.value })} placeholder="e.g. 4,500m" />
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Badge</label>
                    <select name="badge" value={editForm.badge || 'Rare'} onChange={e => setEditForm({ ...editForm, badge: e.target.value })}
                      className="w-full bg-gray-50 rounded-xl py-3 px-5 text-sm font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#E94E4E]/20 border-none appearance-none cursor-pointer">
                      <option value="Rare">Rare</option>
                      <option value="Off-Beat">Off-Beat</option>
                      <option value="Sacred">Sacred</option>
                      <option value="Secret View">Secret View</option>
                      <option value="Hidden">Hidden</option>
                      <option value="Restricted">Restricted</option>
                    </select>
                  </div>
                  <GemInput label="Date Posted" name="date_posted" value={editForm.date_posted || ''} onChange={e => setEditForm({ ...editForm, [e.target.name]: e.target.value })} placeholder="e.g. April 2024" />
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Difficulty</label>
                    <select name="difficulty" value={editForm.difficulty || 'MODERATE'} onChange={e => setEditForm({ ...editForm, difficulty: e.target.value })}
                      className="w-full bg-gray-50 rounded-xl py-3 px-5 text-sm font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#E94E4E]/20 border-none appearance-none cursor-pointer">
                      <option value="EASY">Easy</option>
                      <option value="MODERATE">Moderate</option>
                      <option value="HARD">Hard</option>
                      <option value="EXTREME">Extreme</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Status</label>
                    <select 
                      name="status" 
                      value={editForm.status || 'Approved'} 
                      onChange={e => setEditForm({ ...editForm, status: e.target.value })}
                      className="w-full bg-gray-50 rounded-xl py-3 px-5 text-sm font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#E94E4E]/20 border-none appearance-none cursor-pointer"
                    >
                      <option value="Approved">Approved</option>
                      <option value="Pending">Pending</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>
                </div>

                {/* Image Upload from device */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Cover Image</label>
                  <label className="flex flex-col items-center justify-center w-full h-72 border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer hover:border-[#E94E4E]/40 transition-all bg-gray-50 hover:bg-red-50/20 overflow-hidden relative">
                    {editImagePreview ? (
                      <img src={editImagePreview} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center p-4">
                        <span className="text-3xl mb-2">📷</span>
                        <p className="text-sm font-bold text-gray-400">Click to upload image from device</p>
                        <p className="text-[10px] font-bold text-gray-300 mt-1 uppercase tracking-widest">JPG, PNG, WEBP</p>
                      </div>
                    )}
                    <input type="file" accept="image/*" className="hidden" onChange={handleEditImageUpload} />
                  </label>
                  {editImagePreview && (
                    <button onClick={() => { setEditImagePreview(''); setEditForm((f: any) => ({ ...f, image: '' })); }}
                      className="text-[10px] font-black text-red-400 hover:text-red-600 uppercase tracking-widest">
                      ✕ Remove image
                    </button>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Experience</label>
                  <textarea name="experience" value={editForm.experience || ''} onChange={e => setEditForm({ ...editForm, experience: e.target.value })} rows={4}
                    className="w-full bg-gray-50 rounded-xl py-3 px-5 text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#E94E4E]/20 border-none resize-none" />
                </div>
              </div>
              {editMsg && <p className={`mt-4 text-xs font-black ${editMsg === 'Saved!' ? 'text-green-500' : 'text-red-500'}`}>{editMsg}</p>}
              <div className="flex justify-end space-x-4 mt-8 pt-6 border-t border-gray-100">
                <button onClick={() => setEditingGem(null)} className="px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest text-gray-400 hover:text-gray-900">Cancel</button>
                <button onClick={handleSaveEdit} disabled={editSaving}
                  className="bg-[#E94E4E] text-white px-10 py-3 rounded-xl text-xs font-black uppercase tracking-widest flex items-center space-x-2 shadow-lg shadow-[#E94E4E]/20 hover:scale-105 transition-all disabled:opacity-50">
                  <Save size={15} /><span>{editSaving ? 'Saving...' : 'Save Changes'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Confirm Modal ───────────────────────────────────────────────── */}
      {deletingId !== null && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-[2.5rem] shadow-2xl p-10 max-w-sm w-full text-center">
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trash2 size={28} className="text-[#E94E4E]" />
            </div>
            <h2 className="text-xl font-black text-gray-900 mb-2">Delete Hidden Gem?</h2>
            <p className="text-sm text-gray-400 font-medium mb-8">This will permanently remove this gem from the database.</p>
            <div className="flex justify-center space-x-4">
              <button onClick={() => setDeletingId(null)} className="px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest text-gray-400 hover:text-gray-900 border border-gray-200">Cancel</button>
              <button onClick={() => handleDelete(deletingId!)}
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

const GemInput = ({ label, name, placeholder, value, onChange }: any) => (
  <div className="space-y-2">
    {label && <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">{label}</label>}
    <input name={name} placeholder={placeholder} value={value} onChange={onChange}
      className="w-full bg-gray-50 rounded-xl py-3 px-5 text-sm font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#E94E4E]/20 border-none" />
  </div>
);

export default AdminHiddenGems;
