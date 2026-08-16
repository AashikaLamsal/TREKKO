import React, { useEffect, useMemo, useState } from 'react';
import { Trek, ViewState } from '../../types';
import { createBooking, createHotelBooking, fetchGuidesPorters, fetchHotels, fetchTreks, GuidePorter } from '../../services/dataService';
import { BedDouble, Loader2, MailCheck, MapPin, Mountain, UserCheck } from 'lucide-react';

interface BookingServicesProps {
  itinerary: Trek[];
  user: any;
  setView: (view: ViewState) => void;
}

type BookingTab = 'hub' | 'guide' | 'hotel';

// import { hotelData } from '../../constants/hotelData';

const BookingServices: React.FC<BookingServicesProps> = ({ itinerary, user, setView }) => {
  const [tab, setTab] = useState<BookingTab>('hub');
  const [guides, setGuides] = useState<GuidePorter[]>([]);
  const [hotels, setHotels] = useState<any[]>([]);
  const [allTreks, setAllTreks] = useState<Trek[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const [guideForm, setGuideForm] = useState({
    fullName: '',
    email: user?.email || '',
    phone: '',
    nationality: '',
    trekId: itinerary[0]?.id || '',
    startDate: '',
    endDate: '',
    groupSize: 1,
    specialRequests: '',
    guideId: 0,
  });

  const totalPrice = useMemo(() => {
    return guideForm.groupSize * 100; // $100 per person
  }, [guideForm.groupSize]);

  const [hotelForm, setHotelForm] = useState({
    fullName: '',
    email: user?.email || '',
    location: '',
    checkIn: '',
    checkOut: '',
    guests: '1',
    type: 'Any',
    specialRequests: '',
  });

  useEffect(() => {
    const loadData = async () => {
      const [guideData, hotelData, trekData] = await Promise.all([
        fetchGuidesPorters(),
        fetchHotels(),
        fetchTreks()
      ]);
      
      const onlyGuides = guideData.filter((s) => String(s.role).toLowerCase().includes('guide'));
      setGuides(onlyGuides);
      setHotels(hotelData);
      setAllTreks(trekData);
      
      if (onlyGuides.length > 0) {
        setGuideForm((prev) => ({ ...prev, guideId: onlyGuides[0].id }));
      }
    };
    loadData();
  }, []);

  const selectedGuide = useMemo(
    () => guides.find((g) => g.id === guideForm.guideId) || guides[0] || null,
    [guides, guideForm.guideId]
  );

  const selectedTrek = useMemo(
    () => itinerary.find((t) => t.id === guideForm.trekId) || itinerary[0] || null,
    [itinerary, guideForm.trekId]
  );

  if (!user) {
    return (
      <div className="min-h-screen pt-28 px-6 pb-20 bg-gray-50">
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-10 border border-gray-100 text-center">
          <h1 className="text-3xl font-black text-gray-900">Bookings</h1>
          <p className="text-gray-500 font-medium mt-4 mb-8">Please login to continue with guide or accommodation booking.</p>
          <button onClick={() => setView(ViewState.LOGIN)} className="bg-nepalRed text-white px-8 py-3 rounded-xl font-bold">
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const submitGuideBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    if (!selectedGuide || !selectedTrek || !guideForm.startDate) {
      setMessage('Please select guide, route and start date.');
      return;
    }
    setIsSubmitting(true);
    const result = await createBooking({
      trekId: selectedTrek.id,
      userId: String(user.id),
      staffId: selectedGuide.id,
      bookingDate: guideForm.startDate,
      endDate: guideForm.endDate,
      groupSize: guideForm.groupSize,
      totalPrice: totalPrice,
      explorerEmail: guideForm.email || user.email,
      staffName: selectedGuide.name,
      trekName: selectedTrek.name,
    });
    setIsSubmitting(false);
    setMessage(
      result.success
        ? `Guide booking confirmed (ID: ${result.bookingId}). Confirmation sent to ${guideForm.email || user.email}.`
        : result.message || 'Guide booking failed.'
    );
  };

  const submitHotelBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    if (!hotelForm.location || !hotelForm.checkIn || !hotelForm.checkOut) {
      setMessage('Please provide location, check-in and check-out dates.');
      return;
    }
    
    setIsSubmitting(true);
    const result = await createHotelBooking({
      userId: String(user.id),
      fullName: hotelForm.fullName,
      email: hotelForm.email || user.email,
      location: hotelForm.location,
      checkIn: hotelForm.checkIn,
      checkOut: hotelForm.checkOut,
      guests: hotelForm.guests,
      type: hotelForm.type,
      specialRequests: hotelForm.specialRequests
    });
    
    setIsSubmitting(false);
    setMessage(
      result.success 
        ? `Lodge booking request received! We have sent a confirmation to ${hotelForm.email || user.email}.` 
        : result.message || 'Lodge booking failed.'
    );
  };

  return (
    <div className="min-h-screen pt-20 bg-[#f7f9fc]">
      <div className="max-w-6xl mx-auto px-6 pb-10">
        {tab === 'hub' && (
          <div className="py-12">
            <p className="text-center text-[11px] font-black uppercase tracking-widest text-nepalRed">Bookings</p>
            <h1 className="text-center text-5xl font-black text-gray-900 mt-2">What Would You Like to Book?</h1>
            <p className="text-center text-sm text-gray-500 mt-3">Choose a service below to get started</p>
            <div className="grid md:grid-cols-2 gap-4 mt-10">
              <button onClick={() => setTab('guide')} className="bg-white border border-red-100 rounded-2xl p-6 text-left hover:shadow-sm transition-all">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-nepalRed flex items-center justify-center"><UserCheck size={18} /></div>
                <h3 className="text-3xl font-black text-gray-900 mt-4">Guide Booking</h3>
                <p className="text-gray-500 text-sm mt-2">Browse certified local guides for every route.</p>
                <p className="text-nepalRed text-sm font-black mt-4">Book a Guide &rarr;</p>
              </button>
              <button onClick={() => setTab('hotel')} className="bg-white border border-blue-100 rounded-2xl p-6 text-left hover:shadow-sm transition-all">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-nepalBlue flex items-center justify-center"><BedDouble size={18} /></div>
                <h3 className="text-3xl font-black text-gray-900 mt-4">Hotel & Lodge Booking</h3>
                <p className="text-gray-500 text-sm mt-2">Teahouses, guesthouses, and hotels along every trail.</p>
                <p className="text-nepalBlue text-sm font-black mt-4">Find Accommodation &rarr;</p>
              </button>
            </div>
          </div>
        )}

        {tab === 'guide' && (
          <div className="py-8">
            <button onClick={() => setTab('hub')} className="text-xs font-black text-gray-500 mb-4">&larr; Back to Booking Services</button>
            <div className="h-36 rounded-2xl bg-[url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1400')] bg-cover bg-center mb-8" />
            <h2 className="text-2xl font-black text-gray-900 mb-4">Our Expert Guides</h2>
            <div className="grid md:grid-cols-4 gap-3 mb-10">
              {guides.slice(0, 4).map((g) => (
                <button key={g.id} onClick={() => setGuideForm((p) => ({ ...p, guideId: g.id }))} className={`bg-white border rounded-xl p-4 text-left ${guideForm.guideId === g.id ? 'border-nepalRed' : 'border-gray-100'}`}>
                  <img src={g.photo || 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=300'} className="w-12 h-12 rounded-full object-cover mb-2" />
                  <p className="font-black text-sm">{g.name}</p>
                  <p className="text-xs text-gray-500">⭐ {g.rating || 4.8}</p>
                  <p className="text-xs text-gray-500">Exp: {g.experience_years || 6} years</p>
                </button>
              ))}
            </div>

            <h3 className="text-2xl font-black text-gray-900 mb-4">Request A Guide</h3>
            <form onSubmit={submitGuideBooking} className="max-w-3xl bg-white border border-gray-100 rounded-2xl p-5 space-y-3">
              <div className="grid md:grid-cols-2 gap-3">
                <Input label="Full Name" value={guideForm.fullName} onChange={(v) => setGuideForm({ ...guideForm, fullName: v })} />
                <Input label="Email" value={guideForm.email} onChange={(v) => setGuideForm({ ...guideForm, email: v })} />
                <Input label="Phone" value={guideForm.phone} onChange={(v) => setGuideForm({ ...guideForm, phone: v })} />
                <Input label="Nationality" value={guideForm.nationality} onChange={(v) => setGuideForm({ ...guideForm, nationality: v })} />
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {allTreks.length > 0 ? (
                  <Select
                    label="Trek Route"
                    value={guideForm.trekId || allTreks[0]?.id || ''}
                    onChange={(v) => setGuideForm({ ...guideForm, trekId: v })}
                    options={allTreks.map((t) => ({ label: t.name, value: t.id }))}
                  />
                ) : (
                  <div className="p-3 border border-red-100 bg-red-50 rounded-lg">
                    <p className="text-[10px] uppercase font-black text-nepalRed mb-1">Trek Route</p>
                    <p className="text-xs font-bold text-red-900">Loading routes...</p>
                  </div>
                )}
                <Select
                  label="Preferred Guide"
                  value={String(guideForm.guideId || selectedGuide?.id || '')}
                  onChange={(v) => setGuideForm({ ...guideForm, guideId: Number(v) })}
                  options={guides.map((g) => ({ label: g.name, value: String(g.id) }))}
                />
                <Input 
                  label="Start Date" 
                  type="date" 
                  value={guideForm.startDate} 
                  onChange={(v) => setGuideForm({ ...guideForm, startDate: v })}
                  min={new Date().toISOString().split('T')[0]}
                />
                <Input 
                  label="End Date" 
                  type="date" 
                  value={guideForm.endDate} 
                  onChange={(v) => setGuideForm({ ...guideForm, endDate: v })}
                  min={guideForm.startDate || new Date().toISOString().split('T')[0]}
                />
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                   <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-2">Group Size (Guests)</label>
                   <div className="flex items-center space-x-4">
                      <button 
                        type="button" 
                        onClick={() => setGuideForm(p => ({ ...p, groupSize: Math.max(1, p.groupSize - 1) }))}
                        className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center font-black hover:bg-red-50 hover:text-nepalRed transition-colors shadow-sm"
                      >
                        -
                      </button>
                      <span className="text-xl font-black text-gray-900 w-8 text-center">{guideForm.groupSize}</span>
                      <button 
                        type="button" 
                        onClick={() => setGuideForm(p => ({ ...p, groupSize: p.groupSize + 1 }))}
                        className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center font-black hover:bg-red-50 hover:text-nepalRed transition-colors shadow-sm"
                      >
                        +
                      </button>
                   </div>
                </div>

                <div className="text-right">
                   <p className="text-[10px] uppercase tracking-widest font-black text-gray-400 mb-1">Total Expedition Fee</p>
                   <p className="text-4xl font-black text-gray-900 leading-none">
                     <span className="text-xl text-nepalRed mr-1">$</span>
                     {totalPrice}
                   </p>
                   <p className="text-[10px] font-bold text-gray-400 mt-1">Inclusive of all local taxes</p>
                </div>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest font-black text-gray-400">Special Requests</label>
                <textarea value={guideForm.specialRequests} onChange={(e) => setGuideForm({ ...guideForm, specialRequests: e.target.value })} rows={3} className="w-full mt-1 border border-gray-200 rounded-lg p-3 text-sm" />
              </div>
              <button disabled={isSubmitting} className="w-full bg-nepalRed text-white py-3 rounded-full font-black text-sm flex items-center justify-center">
                {isSubmitting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null} Submit Booking Request
              </button>
            </form>
          </div>
        )}

        {tab === 'hotel' && (
          <div className="py-8">
            <button onClick={() => setTab('hub')} className="text-xs font-black text-gray-500 mb-4">← Back to Booking Services</button>
            <div className="h-36 rounded-2xl bg-[url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1400')] bg-cover bg-center mb-8" />
            <h2 className="text-2xl font-black text-gray-900 mb-4">Featured Accommodations</h2>
            <div className="grid md:grid-cols-3 gap-4 mb-10">
              {hotels.map((h) => (
                <div 
                  key={h.id || h.name} 
                  onClick={() => {
                    setHotelForm({ ...hotelForm, location: `${h.name} - ${h.location}` });
                    document.getElementById('hotel-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer hover:scale-[1.02] active:scale-95 group"
                >
                  <div className="h-32 w-full bg-gray-100 overflow-hidden relative">
                    <img src={h.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={h.name} />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                  </div>
                  <div className="p-3">
                    <p className="font-black text-sm truncate group-hover:text-nepalRed transition-colors">{h.name}</p>
                    <p className="text-xs text-gray-500 truncate">{h.location}</p>
                    <p className="text-xs mt-2 text-nepalRed font-black">{h.price}</p>
                  </div>
                </div>
              ))}
            </div>
            <h3 id="hotel-form" className="text-2xl font-black text-gray-900 mb-4">Request A Hotel Booking</h3>
            <form onSubmit={submitHotelBooking} className="max-w-3xl bg-white border border-gray-100 rounded-2xl p-5 space-y-3">
              <div className="grid md:grid-cols-2 gap-3">
                <Input label="Full Name" value={hotelForm.fullName} onChange={(v) => setHotelForm({ ...hotelForm, fullName: v })} />
                <Input label="Email" value={hotelForm.email} onChange={(v) => setHotelForm({ ...hotelForm, email: v })} />
              </div>
              <Input label="Preferred Location / Lodge" value={hotelForm.location} onChange={(v) => setHotelForm({ ...hotelForm, location: v })} />
              <div className="grid md:grid-cols-2 gap-3">
                <Input 
                  label="Check-in Date" 
                  type="date" 
                  value={hotelForm.checkIn} 
                  onChange={(v) => setHotelForm({ ...hotelForm, checkIn: v })} 
                  min={new Date().toISOString().split('T')[0]}
                />
                <Input 
                  label="Check-out Date" 
                  type="date" 
                  value={hotelForm.checkOut} 
                  onChange={(v) => setHotelForm({ ...hotelForm, checkOut: v })} 
                  min={hotelForm.checkIn || new Date().toISOString().split('T')[0]}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                <Input label="Number of Guests" value={hotelForm.guests} onChange={(v) => setHotelForm({ ...hotelForm, guests: v })} />
                <Select label="Accommodation Type" value={hotelForm.type} onChange={(v) => setHotelForm({ ...hotelForm, type: v })} options={[{ label: 'Any', value: 'Any' }, { label: 'Teahouse', value: 'Teahouse' }, { label: 'Guesthouse', value: 'Guesthouse' }, { label: 'Hotel', value: 'Hotel' }]} />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest font-black text-gray-400">Special Requests</label>
                <textarea value={hotelForm.specialRequests} onChange={(e) => setHotelForm({ ...hotelForm, specialRequests: e.target.value })} rows={3} className="w-full mt-1 border border-gray-200 rounded-lg p-3 text-sm" />
              </div>
              <button disabled={isSubmitting} className="w-full bg-nepalBlue text-white py-3 rounded-full font-black text-sm flex items-center justify-center">
                {isSubmitting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null} Submit Booking Request
              </button>
            </form>
          </div>
        )}

        {message && (
          <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-900 font-medium flex items-start max-w-3xl">
            <MailCheck className="w-4 h-4 mr-2 mt-0.5" />
            <span>{message}</span>
          </div>
        )}
      </div>

      <footer className="mt-14 bg-[#0B3A92] text-white">
        <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <div className="flex items-center font-black text-lg"><Mountain size={18} className="mr-2" /> TREKKO</div>
            <p className="text-white/70 mt-3 text-xs leading-relaxed">Nepal's smartest trekking companion - guide booking, permits, gear and hidden gems in one place.</p>
          </div>
          <div>
            <p className="font-black text-xs uppercase tracking-widest mb-3">Navigate</p>
            <p className="text-white/80 text-xs mb-1">Explore Routes</p>
            <p className="text-white/80 text-xs mb-1">Trip Planner</p>
            <p className="text-white/80 text-xs">Hidden Gems</p>
          </div>
          <div>
            <p className="font-black text-xs uppercase tracking-widest mb-3">Services</p>
            <p className="text-white/80 text-xs mb-1">Guide Booking</p>
            <p className="text-white/80 text-xs mb-1">Hotel Booking</p>
            <p className="text-white/80 text-xs">Permit Info</p>
          </div>
          <div>
            <p className="font-black text-xs uppercase tracking-widest mb-3">Contact</p>
            <p className="text-white/80 text-xs mb-1 flex items-center"><MapPin size={12} className="mr-1.5" /> Thamel, Kathmandu, Nepal</p>
            <p className="text-white/80 text-xs mb-1">+977-1-4123456</p>
            <p className="text-white/80 text-xs">info@trekko.app</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const Input = ({ label, value, onChange, type = 'text', min }: { label: string; value: string; onChange: (v: string) => void; type?: string; min?: string }) => (
  <div>
    <label className="text-[10px] uppercase tracking-widest font-black text-gray-400">{label}</label>
    <input type={type} value={value} onChange={(e) => onChange(e.target.value)} min={min} className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm" />
  </div>
);

const Select = ({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: Array<{ label: string; value: string }> }) => (
  <div>
    <label className="text-[10px] uppercase tracking-widest font-black text-gray-400">{label}</label>
    <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white">
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  </div>
);

export default BookingServices;
