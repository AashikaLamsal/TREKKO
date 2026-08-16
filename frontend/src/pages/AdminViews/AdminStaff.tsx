import React, { useEffect, useMemo, useState } from 'react';
import { Plus, RefreshCw, Save, Trash2, UserCheck, X } from 'lucide-react';
import { GuidePorter } from '../../services/dataService';

const API = 'http://localhost:5001/api/admin/guides-porters';

const defaultForm = {
  name: '',
  role: 'Guide',
  experience_years: 5,
  language: 'English, Nepali',
  phone: '',
  photo: '',
  rating: 4.8,
  specialtiesText: 'Route planning, Altitude safety',
  historyText: '5+ years in mountain expeditions\nSupports safe pacing',
  story: '',
};

const AdminStaff: React.FC = () => {
  const [staff, setStaff] = useState<GuidePorter[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(defaultForm);

  const fetchStaff = async () => {
    setLoading(true);
    try {
      // Use the public API for GET since there isn't a specific admin GET route
      const res = await fetch('http://localhost:5001/api/guides-porters');
      const data = await res.json();
      setStaff(data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  const summary = useMemo(() => {
    const guides = staff.filter((s) => String(s.role).toLowerCase().includes('guide')).length;
    const porters = staff.filter((s) => String(s.role).toLowerCase().includes('porter')).length;
    return { guides, porters };
  }, [staff]);

  const openCreate = () => {
    setEditingId(null);
    setForm(defaultForm);
    setShowModal(true);
  };

  const openEdit = (s: GuidePorter) => {
    setEditingId(s.id);
    setForm({
      name: s.name || '',
      role: String(s.role || 'Guide'),
      experience_years: s.experience_years || 5,
      language: s.language || '',
      phone: s.phone || '',
      photo: s.photo || '',
      rating: s.rating || 4.8,
      specialtiesText: (s.specialties || []).join(', '),
      historyText: (s.history || []).join('\n'),
      story: s.story || '',
    });
    setShowModal(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setForm((f) => ({ ...f, photo: result }));
    };
    reader.readAsDataURL(file);
  };

  const saveStaff = async () => {
    const payload = {
      name: form.name,
      role: form.role,
      experience_years: Number(form.experience_years),
      language: form.language,
      phone: form.phone,
      photo: form.photo,
      rating: Number(form.rating),
      specialties: form.specialtiesText.split(',').map((x) => x.trim()).filter(Boolean),
      history: form.historyText.split('\n').map((x) => x.trim()).filter(Boolean),
      story: form.story,
    };

    const url = editingId ? `${API}/${editingId}` : API;
    const method = editingId ? 'PUT' : 'POST';
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    setShowModal(false);
    fetchStaff();
  };

  const removeStaff = async (id: number) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    fetchStaff();
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-gray-900">Guides & Porters</h1>
          <p className="text-sm text-gray-500 mt-1">Manage profile stories, history and specialties</p>
        </div>
        <div className="flex gap-3">
          <button onClick={fetchStaff} className="px-4 py-2 rounded-xl border border-gray-200 text-sm font-bold flex items-center">
            <RefreshCw size={14} className="mr-2" /> Refresh
          </button>
          <button onClick={openCreate} className="px-5 py-2 rounded-xl bg-nepalRed text-white text-sm font-black flex items-center">
            <Plus size={14} className="mr-2" /> Add Staff
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <StatCard label="Total Staff" value={staff.length} />
        <StatCard label="Guides" value={summary.guides} />
        <StatCard label="Porters" value={summary.porters} />
      </div>

      <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-gray-500">Loading staff...</div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-6 py-4 text-xs text-gray-500 uppercase">Name</th>
                <th className="text-left px-6 py-4 text-xs text-gray-500 uppercase">Role</th>
                <th className="text-left px-6 py-4 text-xs text-gray-500 uppercase">Experience</th>
                <th className="text-left px-6 py-4 text-xs text-gray-500 uppercase">Rating</th>
                <th className="text-left px-6 py-4 text-xs text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {staff.map((s) => (
                <tr key={s.id} className="border-b border-gray-50">
                  <td className="px-6 py-4 font-bold text-gray-900">{s.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{s.role}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{s.experience_years || 0} years</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{s.rating || 0}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(s)} className="px-3 py-1 text-xs font-bold rounded-lg bg-blue-50 text-blue-700">Edit</button>
                      <button onClick={() => removeStaff(s.id)} className="px-3 py-1 text-xs font-bold rounded-lg bg-red-50 text-red-700">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl w-full max-w-2xl p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black text-gray-900">{editingId ? 'Edit Staff Profile' : 'Create Staff Profile'}</h2>
              <button onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
              <Input label="Role (Guide/Porter)" value={form.role} onChange={(v) => setForm({ ...form, role: v })} />
              <Input label="Experience Years" type="number" value={String(form.experience_years)} onChange={(v) => setForm({ ...form, experience_years: Number(v) })} />
              <Input label="Rating" type="number" value={String(form.rating)} onChange={(v) => setForm({ ...form, rating: Number(v) })} />
              <Input label="Language" value={form.language} onChange={(v) => setForm({ ...form, language: v })} />
              <Input label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
            </div>

            {/* Image Upload from device */}
            <div className="mt-4 space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Staff Photo</label>
              <label className="flex flex-col items-center justify-center w-full h-44 border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer hover:border-nepalRed/40 transition-all bg-gray-50 hover:bg-red-50/20 overflow-hidden relative">
                {form.photo ? (
                  <img src={form.photo} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-4">
                    <span className="text-3xl mb-2">📷</span>
                    <p className="text-sm font-bold text-gray-400">Click to upload image from device</p>
                    <p className="text-[10px] font-bold text-gray-300 mt-1 uppercase tracking-widest">JPG, PNG, WEBP</p>
                  </div>
                )}
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
              {form.photo && (
                <button onClick={() => setForm(f => ({ ...f, photo: '' }))}
                  className="text-[10px] font-black text-red-400 hover:text-red-600 uppercase tracking-widest">
                  ✕ Remove image
                </button>
              )}
            </div>
            <div className="mt-4">
              <Input label="Specialties (comma separated)" value={form.specialtiesText} onChange={(v) => setForm({ ...form, specialtiesText: v })} />
            </div>
            <div className="mt-4">
              <label className="block text-xs font-bold uppercase text-gray-500 mb-2">History (one line per item)</label>
              <textarea
                rows={4}
                value={form.historyText}
                onChange={(e) => setForm({ ...form, historyText: e.target.value })}
                className="w-full rounded-xl border border-gray-200 p-3"
              />
            </div>
            <div className="mt-4">
              <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Story</label>
              <textarea
                rows={4}
                value={form.story}
                onChange={(e) => setForm({ ...form, story: e.target.value })}
                className="w-full rounded-xl border border-gray-200 p-3"
              />
            </div>

            <button onClick={saveStaff} className="mt-6 bg-nepalRed text-white px-6 py-3 rounded-xl font-black flex items-center">
              <Save size={14} className="mr-2" /> Save Profile
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ label, value }: { label: string; value: number }) => (
  <div className="bg-white border border-gray-100 rounded-2xl p-5">
    <p className="text-[10px] uppercase tracking-widest font-black text-gray-400">{label}</p>
    <p className="text-2xl font-black text-gray-900 mt-2">{value}</p>
  </div>
);

const Input = ({ label, value, onChange, type = 'text' }: { label: string; value: string; onChange: (v: string) => void; type?: string }) => (
  <div>
    <label className="block text-xs font-bold uppercase text-gray-500 mb-2">{label}</label>
    <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-xl border border-gray-200 p-3" />
  </div>
);

export default AdminStaff;
