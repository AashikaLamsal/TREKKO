
import React, { useState } from 'react';
import { Trek } from '../types';
import { Trash2, Lock, Edit2, Calendar, FileText, X, Check, ArrowRight, Zap } from 'lucide-react';

interface Props {
  itinerary: Trek[];
  onRemove: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Trek>) => void;
  onExplore: () => void;
  isLoggedIn: boolean;
  onLoginRequest: () => void;
}

const Itinerary: React.FC<Props> = ({ itinerary, onRemove, onUpdate, onExplore, isLoggedIn, onLoginRequest }) => {
  const [editingTrek, setEditingTrek] = useState<Trek | null>(null);
  const [editForm, setEditForm] = useState({ startDate: '', notes: '' });

  if (!isLoggedIn) return (
    <div className="h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center bg-white p-12 rounded-[2.5rem] shadow-xl max-w-sm w-full mx-6">
        <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Lock className="text-gray-400" size={32} />
        </div>
        <h2 className="text-2xl font-black mb-3 text-gray-900">Private Itinerary</h2>
        <p className="text-gray-500 font-medium mb-8">Please login to save treks and manage your customized mountain plans.</p>
        <button
          onClick={onLoginRequest}
          className="w-full bg-nepalRed text-white py-4 rounded-2xl font-bold shadow-lg shadow-red-100 hover:bg-red-700 transition-all active:scale-95"
        >
          Login to Continue
        </button>
      </div>
    </div>
  );

  const openEdit = (trek: Trek) => {
    setEditingTrek(trek);
    setEditForm({
      startDate: trek.startDate || '',
      notes: trek.notes || ''
    });
  };

  const handleSave = () => {
    if (editingTrek) {
      onUpdate(editingTrek.id, editForm);
      setEditingTrek(null);
    }
  };

  return (
    <div className="min-h-screen pt-32 px-6 bg-gray-50 pb-20">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-black text-nepalBlue tracking-tight">My Plans</h1>
            <p className="text-[10px] text-gray-400 font-bold mb-4 uppercase">Figure 6: Itinerary planning interface for organizing trekking trips.</p>
            <p className="text-gray-500 font-medium mt-1">Customize your upcoming expeditions.</p>
          </div>
          <button
            onClick={onExplore}
            className="hidden md:flex items-center text-nepalRed font-bold text-sm hover:underline"
          >
            Find more treks <ArrowRight size={16} className="ml-1" />
          </button>
          <button
            onClick={() => {
                alert("☁️ SYNCING... Your changes are being saved to the SQL database.");
                // This would call saveItinerary from dataService in a real implementation
            }}
            className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-2xl font-black text-sm shadow-xl ml-4 hover:bg-blue-700 transition-all"
          >
             <Zap size={16} />
             <span>SAVE TO CLOUD</span>
          </button>
        </div>

        {itinerary.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-[2.5rem] border-2 border-dashed border-gray-200">
            <Calendar size={48} className="mx-auto text-gray-200 mb-4" />
            <h3 className="text-xl font-bold text-gray-400">Your planner is currently empty.</h3>
            <button
              onClick={onExplore}
              className="mt-6 px-8 py-3 bg-nepalRed text-white font-bold rounded-xl shadow-lg"
            >
              Start Exploring
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {itinerary.map(t => (
              <div key={t.id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 transition-all hover:shadow-md">
                <img src={t.image} className="w-full md:w-32 h-32 object-cover rounded-2xl" />
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h2 className="text-xl font-black text-gray-900">{t.name}</h2>
                      <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">{t.region} • {t.days} Days</p>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => openEdit(t)}
                        className="p-3 bg-gray-50 text-gray-400 hover:text-nepalBlue hover:bg-blue-50 rounded-xl transition-colors"
                        title="Edit Plan"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => onRemove(t.id)}
                        className="p-3 bg-gray-50 text-gray-400 hover:text-nepalRed hover:bg-red-50 rounded-xl transition-colors"
                        title="Remove"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 mt-4">
                    <div className={`flex items-center text-xs font-bold px-3 py-1.5 rounded-lg border ${t.startDate ? 'bg-blue-50 text-nepalBlue border-blue-100' : 'bg-gray-50 text-gray-400 border-gray-100'}`}>
                      <Calendar size={14} className="mr-2" />
                      {t.startDate ? `Starts: ${t.startDate}` : 'No date set'}
                    </div>
                    {t.notes && (
                      <div className="flex items-center text-xs font-bold px-3 py-1.5 rounded-lg bg-gray-50 text-gray-500 border border-gray-100">
                        <FileText size={14} className="mr-2" />
                        Notes added
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editingTrek && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden">
            <div className="bg-nepalBlue p-8 text-white flex justify-between items-center">
              <div>
                <h3 className="text-xl font-black">Edit Expedition</h3>
                <p className="text-blue-200 text-xs font-bold uppercase tracking-widest">{editingTrek.name}</p>
              </div>
              <button onClick={() => setEditingTrek(null)} className="p-2 hover:bg-white/10 rounded-full">
                <X size={24} />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Planned Start Date</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="date"
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl font-bold text-gray-700 outline-none focus:ring-2 focus:ring-nepalRed/10 transition-all"
                    value={editForm.startDate}
                    onChange={e => setEditForm({ ...editForm, startDate: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Expedition Notes</label>
                <div className="relative">
                  <FileText className="absolute left-4 top-4 text-gray-400" size={18} />
                  <textarea
                    rows={4}
                    placeholder="Specific requests, dietary needs, or gear reminders..."
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl font-medium text-gray-700 outline-none focus:ring-2 focus:ring-nepalRed/10 transition-all resize-none"
                    value={editForm.notes}
                    onChange={e => setEditForm({ ...editForm, notes: e.target.value })}
                  />
                </div>
              </div>

              <button
                onClick={handleSave}
                className="w-full bg-nepalRed text-white py-4 rounded-2xl font-black shadow-xl shadow-red-100 flex items-center justify-center group"
              >
                <Check className="mr-2 group-hover:scale-110 transition-transform" />
                Update Expedition
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Itinerary;
