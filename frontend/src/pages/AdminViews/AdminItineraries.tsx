import React, { useState, useEffect } from 'react';
import {
  Search, MapPin, Clock, Users, Plus, Edit2, Eye,
  Trash2, X, Save, CheckCircle, ChevronDown, ChevronUp, Star,
  ArrowUpRight, Activity as ActivityIcon
} from 'lucide-react';

interface Activity {
  time: string;
  description: string;
  location?: string;
  altitude?: string;
  distance?: string;
  elevationGain?: string;
  accommodation?: string;
}

interface DayPlan {
  day: number;
  date: string;
  activities: Activity[];
}

interface ItineraryForm {
  groupName: string;
  destination: string;
  arrival: string;
  departure: string;
  difficulty: string;
  guide: string;
  emergencyInfo: string;
  days: DayPlan[];
}

const emptyDay = (day: number): DayPlan => ({
  day,
  date: '',
  activities: [{ 
    time: '08:00', 
    description: '',
    location: '',
    altitude: '',
    distance: '',
    elevationGain: '',
    accommodation: ''
  }]
});

import { ViewState } from '../../types';

interface Props {
  setView: (view: ViewState) => void;
}

const AdminItineraries: React.FC<Props> = ({ setView }) => {
  const [itineraries, setItineraries] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');
  const [viewingItinerary, setViewingItinerary] = useState<any>(null);
  const [editingItinerary, setEditingItinerary] = useState<any>(null);
  const [expandedDay, setExpandedDay] = useState<number | null>(0);
  const [search, setSearch] = useState('');

  const [form, setForm] = useState<ItineraryForm>({
    groupName: '',
    destination: '',
    arrival: '',
    departure: '',
    difficulty: 'Moderate',
    guide: '',
    emergencyInfo: '',
    days: [emptyDay(1)],
  });

  useEffect(() => {
    fetch('http://localhost:5001/api/admin/itineraries')
      .then(res => res.json())
      .then(data => setItineraries(data))
      .catch(console.error);
  }, []);

  // ── form helpers ────────────────────────────────────────────────────────────
  const updateField = (key: keyof ItineraryForm, val: string) =>
    setForm(f => ({ ...f, [key]: val }));

  const addDay = () =>
    setForm(f => ({ ...f, days: [...f.days, emptyDay(f.days.length + 1)] }));

  const removeDay = (idx: number) =>
    setForm(f => ({ ...f, days: f.days.filter((_, i) => i !== idx).map((d, i) => ({ ...d, day: i + 1 })) }));

  const updateDay = (dayIdx: number, key: keyof DayPlan, val: string) =>
    setForm(f => {
      const days = [...f.days];
      (days[dayIdx] as any)[key] = val;
      return { ...f, days };
    });

  const addActivity = (dayIdx: number) =>
    setForm(f => {
      const days = [...f.days];
      days[dayIdx].activities.push({ time: '', description: '' });
      return { ...f, days };
    });

  const removeActivity = (dayIdx: number, actIdx: number) =>
    setForm(f => {
      const days = [...f.days];
      days[dayIdx].activities = days[dayIdx].activities.filter((_, i) => i !== actIdx);
      return { ...f, days };
    });

  const updateActivity = (dayIdx: number, actIdx: number, key: keyof Activity, val: string) =>
    setForm(f => {
      const days = [...f.days];
      days[dayIdx].activities[actIdx] = { ...days[dayIdx].activities[actIdx], [key]: val };
      return { ...f, days };
    });

  const resetForm = () => {
    setForm({ groupName: '', destination: '', arrival: '', departure: '', difficulty: 'Moderate', guide: '', emergencyInfo: '', days: [emptyDay(1)] });
    setEditingItinerary(null);
    setExpandedDay(0);
    setSaveMsg('');
  };

  const handleEdit = (it: any) => {
    setEditingItinerary(it);
    setForm({
      groupName: it.name || '',
      destination: it.region || '',
      arrival: it.arrival || '',
      departure: it.departure || '',
      difficulty: it.difficulty || 'Moderate',
      guide: it.guide || '',
      emergencyInfo: it.emergencyInfo || '',
      days: it.dayPlans || [emptyDay(1)],
    });
    setExpandedDay(0);
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.groupName || !form.destination) { setSaveMsg('Group name and destination are required!'); return; }
    setSaving(true);
    setSaveMsg('');
    const payload = {
      id: editingItinerary ? editingItinerary.id : Date.now(),
      name: form.groupName,
      region: form.destination,
      days: form.days.length,
      difficulty: form.difficulty,
      guide: form.guide,
      arrival: form.arrival,
      departure: form.departure,
      emergency_info: form.emergencyInfo,
      day_plans_json: form.days,
    };

    try {
      const res = await fetch('http://localhost:5001/api/admin/itineraries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setSaveMsg(editingItinerary ? 'Itinerary updated!' : 'Itinerary created!');
        // Refresh list
        const updated = await fetch('http://localhost:5001/api/admin/itineraries');
        const list = await updated.json();
        setItineraries(list);
        setTimeout(() => { setShowModal(false); resetForm(); }, 900);
      }
    } catch (err) {
      setSaveMsg('Failed to save itinerary');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this itinerary?')) return;
    try {
      const res = await fetch(`http://localhost:5001/api/admin/itineraries/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setItineraries(itineraries.filter(it => it.id !== id));
      }
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter mb-2">Itineraries</h1>
          <p className="text-gray-400 font-medium tracking-tight">Manage day-wise trek plans</p>
        </div>
        <button onClick={() => { setShowModal(true); resetForm(); }}
          className="bg-[#E94E4E] text-white px-8 py-4 rounded-2xl text-sm font-black uppercase tracking-widest shadow-xl shadow-[#E94E4E]/20 hover:scale-105 transition-all flex items-center space-x-2">
          <Plus size={18} />
          <span>New Itinerary</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex flex-wrap items-center justify-between gap-6">
        <div className="relative w-96">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search itineraries..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-gray-50 border-none rounded-xl py-3 pl-12 pr-4 text-sm font-medium" 
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
        {itineraries.filter(it => 
          (it.name?.toLowerCase() || '').includes(search.toLowerCase()) || 
          (it.region?.toLowerCase() || '').includes(search.toLowerCase())
        ).map((it, idx) => (
          <div key={it.id ?? idx} className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="flex justify-between items-start mb-6">
              <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${it.isNew || idx % 2 === 0 ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                {it.isNew || idx % 2 === 0 ? 'Active' : 'Draft'}
              </span>
              <span className="text-[10px] font-black text-red-600 uppercase tracking-widest bg-red-50 px-3 py-1 rounded-lg">{it.difficulty}</span>
            </div>
            <h4 className="text-lg font-black text-gray-900 mb-2">{it.name}</h4>
            <div className="flex items-center space-x-2 text-xs font-bold text-[#E94E4E] mb-8">
              <MapPin size={14} /><span>{it.region}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <InfoItem icon={<Clock size={14} />} text={`${it.days} days`} />
              <InfoItem icon={<Users size={14} />} text={it.guide || 'Tenzing Sherpa'} />
            </div>
            <div className="flex items-center space-x-3 mt-4">
              <button 
                onClick={() => handleEdit(it)}
                className="flex-1 flex items-center justify-center space-x-2 py-3 bg-[#FFEAEA] text-[#E94E4E] rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#E94E4E] hover:text-white transition-all">
                <Edit2 size={14} /><span>Edit</span>
              </button>
              <button onClick={() => setViewingItinerary(it)}
                className="flex-1 flex items-center justify-center space-x-2 py-3 border border-gray-100 text-gray-400 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 transition-all">
                <Eye size={14} /><span>View</span>
              </button>
              <button onClick={() => handleDelete(it.id)}
                className="p-3 border border-gray-100 text-gray-300 rounded-xl hover:text-red-600 hover:border-red-100 transition-all">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ── View Itinerary Modal ──────────────────────────────────────────────── */}
      {viewingItinerary && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl my-8 overflow-hidden">

            {/* Dark Header */}
            <div className="bg-[#2D2D4E] px-12 py-10 text-center relative">
              <button onClick={() => setViewingItinerary(null)} className="absolute right-6 top-6 text-white/50 hover:text-white">
                <X size={22} />
              </button>
              <p className="text-white/50 text-xs font-black uppercase tracking-[0.3em] mb-1">Trek Itinerary</p>
              <h2 className="text-3xl font-black text-white">{viewingItinerary.name}</h2>
            </div>

            <div className="p-10 space-y-6">
              {/* Info rows */}
              <div className="grid grid-cols-2 gap-0 border border-gray-100 rounded-2xl overflow-hidden text-sm">
                <div className="bg-[#2D2D4E] text-white text-[10px] font-black uppercase tracking-widest px-6 py-4 flex items-center">Destination</div>
                <div className="px-6 py-4 font-bold text-gray-700 border-b border-gray-100">{viewingItinerary.region}</div>
                <div className="bg-[#2D2D4E] text-white text-[10px] font-black uppercase tracking-widest px-6 py-4 flex items-center">Arrival</div>
                <div className="px-6 py-4 font-bold text-gray-700 border-b border-gray-100">{viewingItinerary.arrival || '—'}</div>
                <div className="bg-[#2D2D4E] text-white text-[10px] font-black uppercase tracking-widest px-6 py-4 flex items-center">Duration</div>
                <div className="px-6 py-4 font-bold text-gray-700 border-b border-gray-100">{viewingItinerary.days} days</div>
                <div className="bg-[#2D2D4E] text-white text-[10px] font-black uppercase tracking-widest px-6 py-4 flex items-center">Difficulty</div>
                <div className="px-6 py-4 font-bold text-gray-700 border-b border-gray-100">{viewingItinerary.difficulty}</div>
                <div className="bg-[#2D2D4E] text-white text-[10px] font-black uppercase tracking-widest px-6 py-4 flex items-center">Lead Guide</div>
                <div className="px-6 py-4 font-bold text-gray-700">{viewingItinerary.guide || 'Tenzing Sherpa'}</div>
              </div>

              {/* Day-by-Day — only shown if it has dayPlans stored */}
              {viewingItinerary.dayPlans && viewingItinerary.dayPlans.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-widest text-gray-900">Day-by-Day Plan</h3>
                  {viewingItinerary.dayPlans.map((d: any) => (
                    <div key={d.day} className="flex border border-gray-100 rounded-2xl overflow-hidden">
                      <div className="w-20 bg-[#2D2D4E] flex flex-col items-center justify-center py-4 flex-shrink-0">
                        <span className="text-[8px] font-black uppercase text-white/50 tracking-widest">DAY</span>
                        <span className="text-2xl font-black text-white leading-none">{String(d.day).padStart(2,'0')}</span>
                        {d.date && <span className="text-[8px] text-white/40 mt-1">{d.date}</span>}
                      </div>
                      <div className="flex-1 p-5 space-y-2">
                        {d.activities.map((act: any, i: number) => (
                          <div key={i} className="space-y-1 mb-4 last:mb-0">
                            <div className="flex items-start space-x-3 text-sm">
                                <span className="text-[#E94E4E] flex-shrink-0">★</span>
                                <span className="font-black text-gray-500 w-12 flex-shrink-0">{act.time}</span>
                                <span className="text-gray-700 font-medium">{act.description}</span>
                            </div>
                            <div className="ml-20 flex flex-wrap gap-4 text-[9px] font-black uppercase tracking-widest text-[#E94E4E]">
                                {act.location && <span className="flex items-center"><MapPin size={10} className="mr-1" /> {act.location}</span>}
                                {act.altitude && <span className="flex items-center"><ArrowUpRight size={10} className="mr-1" /> {act.altitude}m</span>}
                                {act.distance && <span className="flex items-center"><ActivityIcon size={10} className="mr-1" /> {act.distance}km</span>}
                                {act.accommodation && <span className="flex items-center"><Star size={10} className="mr-1" /> {act.accommodation}</span>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Important info */}
              {viewingItinerary.emergencyInfo && (
                <div className="bg-gray-50 rounded-2xl p-6">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">⚠️ Important Information</p>
                  <p className="text-sm font-medium text-gray-600 leading-relaxed whitespace-pre-wrap">{viewingItinerary.emergencyInfo}</p>
                </div>
              )}

              <div className="flex justify-between items-center pt-4 border-t border-gray-100 print:hidden">
                <button 
                  onClick={() => window.print()}
                  className="bg-nepalBlue text-white px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-blue-100 hover:scale-105 transition-all">
                  Export PDF
                </button>
                <button onClick={() => setViewingItinerary(null)}
                  className="bg-[#E94E4E] text-white px-10 py-3 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-[#E94E4E]/20 hover:scale-105 transition-all">
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Full Itinerary Builder Modal ─────────────────────────────────────── */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-3xl my-8">

            {/* Modal Header — mimics the template header */}
            <div className="bg-[#2D2D4E] rounded-t-[2.5rem] px-12 py-10 text-center relative">
              <button onClick={() => setShowModal(false)} className="absolute right-6 top-6 text-white/50 hover:text-white transition-colors">
                <X size={22} />
              </button>
              <p className="text-white/50 text-xs font-black uppercase tracking-[0.3em] mb-3">{editingItinerary ? 'Edit' : 'Trek'} Itinerary Planner</p>
              <input
                value={form.groupName}
                onChange={e => updateField('groupName', e.target.value)}
                placeholder="Group / Family Name"
                className="w-full bg-transparent text-white text-3xl font-black text-center placeholder-white/30 focus:outline-none border-b border-white/20 pb-2"
              />
            </div>

            <div className="p-10 space-y-8">

              {/* Trip Info */}
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2 space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 pl-1">Destination</label>
                  <input value={form.destination} onChange={e => updateField('destination', e.target.value)}
                    placeholder='e.g. Everest Base Camp, Khumbu, Nepal'
                    className="w-full bg-[#F3F4F6] rounded-xl py-3 px-5 text-sm font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#E94E4E]/20 border-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 pl-1">Arrival Date</label>
                  <input type="date" value={form.arrival} onChange={e => updateField('arrival', e.target.value)}
                    className="w-full bg-[#F3F4F6] rounded-xl py-3 px-5 text-sm font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#E94E4E]/20 border-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 pl-1">Departure Date</label>
                  <input type="date" value={form.departure} onChange={e => updateField('departure', e.target.value)}
                    className="w-full bg-[#F3F4F6] rounded-xl py-3 px-5 text-sm font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#E94E4E]/20 border-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 pl-1">Lead Guide</label>
                  <input value={form.guide} onChange={e => updateField('guide', e.target.value)}
                    placeholder="e.g. Tenzing Sherpa"
                    className="w-full bg-[#F3F4F6] rounded-xl py-3 px-5 text-sm font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#E94E4E]/20 border-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 pl-1">Difficulty</label>
                  <div className="flex gap-2">
                    {['Easy', 'Moderate', 'Hard', 'Expert'].map(d => (
                      <button key={d} onClick={() => updateField('difficulty', d)}
                        className={`flex-1 py-2 rounded-xl text-[9px] font-black transition-all ${form.difficulty === d ? 'bg-[#E94E4E] text-white shadow-lg' : 'bg-gray-100 text-gray-400'}`}>
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Day-by-Day Planner */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest">Day-by-Day Plan</h3>
                  <button onClick={addDay}
                    className="flex items-center space-x-1 text-[10px] font-black text-[#E94E4E] uppercase tracking-widest hover:underline">
                    <Plus size={13} /><span>Add Day</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {form.days.map((dayPlan, dayIdx) => (
                    <div key={dayIdx} className="border border-gray-100 rounded-2xl overflow-hidden">
                      {/* Day Header */}
                      <div
                        className="flex items-center justify-between p-4 cursor-pointer select-none bg-gray-50/50 hover:bg-gray-50 transition-colors"
                        onClick={() => setExpandedDay(expandedDay === dayIdx ? null : dayIdx)}>
                        <div className="flex items-center space-x-4">
                          <div className="w-14 h-14 bg-[#2D2D4E] text-white rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                            <span className="text-[8px] font-black uppercase tracking-widest text-white/60">DAY</span>
                            <span className="text-xl font-black leading-none">{String(dayPlan.day).padStart(2, '0')}</span>
                          </div>
                          <div>
                            <input
                              type="date"
                              value={dayPlan.date}
                              onClick={e => e.stopPropagation()}
                              onChange={e => updateDay(dayIdx, 'date', e.target.value)}
                              className="bg-transparent text-xs font-bold text-gray-400 focus:outline-none border-none"
                            />
                            <p className="text-xs font-bold text-gray-500">{dayPlan.activities.length} activities</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          {form.days.length > 1 && (
                            <button onClick={e => { e.stopPropagation(); removeDay(dayIdx); }}
                              className="p-1.5 text-gray-300 hover:text-red-500 transition-colors">
                              <Trash2 size={14} />
                            </button>
                          )}
                          {expandedDay === dayIdx ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
                        </div>
                      </div>

                      {/* Activities */}
                      {expandedDay === dayIdx && (
                        <div className="p-5 space-y-3 border-t border-gray-100">
                          {dayPlan.activities.map((act, actIdx) => (
                            <div key={actIdx} className="flex items-start space-x-3 group">
                              <Star size={12} className="text-[#E94E4E] mt-3 flex-shrink-0" />
                              <input
                                value={act.time}
                                onChange={e => updateActivity(dayIdx, actIdx, 'time', e.target.value)}
                                placeholder="08:00"
                                className="w-16 bg-gray-50 rounded-lg py-2 px-2 text-xs font-black text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#E94E4E]/20 border-none flex-shrink-0 text-center"
                              />
                              <div className="flex-1 space-y-2">
                                <input
                                  value={act.description}
                                  onChange={e => updateActivity(dayIdx, actIdx, 'description', e.target.value)}
                                  placeholder="Describe this activity…"
                                  className="w-full bg-gray-50 rounded-lg py-2 px-3 text-xs font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#E94E4E]/20 border-none"
                                />
                                <div className="grid grid-cols-5 gap-2">
                                  <input value={act.location} onChange={e => updateActivity(dayIdx, actIdx, 'location', e.target.value)} placeholder="Loc" className="bg-white border border-gray-100 rounded-lg py-1 px-2 text-[9px] focus:outline-none" />
                                  <input value={act.altitude} onChange={e => updateActivity(dayIdx, actIdx, 'altitude', e.target.value)} placeholder="Alt" className="bg-white border border-gray-100 rounded-lg py-1 px-2 text-[9px] focus:outline-none" />
                                  <input value={act.distance} onChange={e => updateActivity(dayIdx, actIdx, 'distance', e.target.value)} placeholder="Dist" className="bg-white border border-gray-100 rounded-lg py-1 px-2 text-[9px] focus:outline-none" />
                                  <input value={act.elevationGain} onChange={e => updateActivity(dayIdx, actIdx, 'elevationGain', e.target.value)} placeholder="Elev" className="bg-white border border-gray-100 rounded-lg py-1 px-2 text-[9px] focus:outline-none" />
                                  <input value={act.accommodation} onChange={e => updateActivity(dayIdx, actIdx, 'accommodation', e.target.value)} placeholder="Acc" className="bg-white border border-gray-100 rounded-lg py-1 px-2 text-[9px] focus:outline-none" />
                                </div>
                              </div>
                              {dayPlan.activities.length > 1 && (
                                <button onClick={() => removeActivity(dayIdx, actIdx)}
                                  className="p-2 text-gray-200 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                                  <X size={13} />
                                </button>
                              )}
                            </div>
                          ))}
                          <button onClick={() => addActivity(dayIdx)}
                            className="ml-8 flex items-center space-x-1 text-[10px] font-black text-gray-400 hover:text-[#E94E4E] uppercase tracking-widest transition-colors mt-1">
                            <Plus size={12} /><span>Add Activity</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Important Information */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 pl-1">⚠️ Important Information</label>
                <textarea
                  value={form.emergencyInfo}
                  onChange={e => updateField('emergencyInfo', e.target.value)}
                  rows={4}
                  placeholder="Emergency contacts, permit info, key phrases, must-try dishes, insurance details…"
                  className="w-full bg-[#F3F4F6] rounded-xl py-3 px-5 text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#E94E4E]/20 border-none resize-none"
                />
              </div>

              {saveMsg && (
                <div className={`p-3 rounded-xl flex items-center space-x-2 ${saveMsg.includes('!') && saveMsg !== 'Itinerary created!' && saveMsg !== 'Itinerary updated!' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                  {(saveMsg === 'Itinerary created!' || saveMsg === 'Itinerary updated!') && <CheckCircle size={16} />}
                  <span className="text-xs font-bold">{saveMsg}</span>
                </div>
              )}

              <div className="flex justify-end space-x-4 pt-4 border-t border-gray-100">
                <button onClick={() => setShowModal(false)} className="px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest text-gray-400 hover:text-gray-900 transition-colors">
                  Cancel
                </button>
                <button onClick={handleSave} disabled={saving}
                  className="bg-[#E94E4E] text-white px-10 py-3 rounded-xl text-xs font-black uppercase tracking-widest flex items-center space-x-2 shadow-lg shadow-[#E94E4E]/20 hover:scale-105 transition-all disabled:opacity-50">
                  <Save size={15} />
                  <span>{saving ? (editingItinerary ? 'Saving...' : 'Creating...') : (editingItinerary ? 'Save Changes' : 'Create Itinerary')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const InfoItem = ({ icon, text }: any) => (
  <div className="flex items-center space-x-2 text-[10px] font-bold text-gray-400">
    {icon}<span>{text}</span>
  </div>
);

export default AdminItineraries;
