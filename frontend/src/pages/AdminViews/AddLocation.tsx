import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Save, RotateCcw, CheckCircle, Upload, Image } from 'lucide-react';

const STEPS = ['Basic Details', 'Route Details', 'Safety Info', 'Media', 'SEO & Discovery'];

const AddLocation: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [imagePreview, setImagePreview] = useState<string>('');

  const [formData, setFormData] = useState({
    // Step 1: Basic Details
    name: '',
    baseVillage: '',
    altitude: '',
    distance: '',
    duration: '',
    country: 'Nepal',
    region: '',
    type: '',
    difficulty: 'Easy',
    // Step 2: Route Details
    startPoint: '',
    endPoint: '',
    trailType: '',
    bestSeason: '',
    maxGroupSize: '',
    routeDescription: '',
    // Step 3: Safety Info
    nearestHospital: '',
    emergencyContact: '',
    rescueService: '',
    permitRequired: '',
    safetyNotes: '',
    weatherAlert: '',
    hazards: [] as {title: string, level: string, description: string}[],
    currentWeather: {
      temp: 18,
      condition: 'Sunny',
      humidity: 65,
      windSpeed: 12,
      visibility: 8,
      uvIndex: 6,
      feelsLike: 14
    },
    // Step 4: Media
    image: '',
    galleryImages: '',
    videoUrl: '',
    // Step 5: SEO & Discovery
    tags: '',
    highlights: '',
    seoTitle: '',
    seoDescription: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDifficulty = (diff: string) => {
    setFormData({ ...formData, difficulty: diff });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const result = ev.target?.result as string;
        setImagePreview(result);
        setFormData({ ...formData, image: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const calculateCompletion = () => {
    const fields = Object.values(formData).filter(v => v !== '');
    return Math.round((fields.length / Object.keys(formData).length) * 100);
  };

  const handleReset = () => {
    setFormData({
      name: '', baseVillage: '', altitude: '', distance: '', duration: '',
      country: 'Nepal', region: '', type: '', difficulty: 'Easy',
      startPoint: '', endPoint: '', trailType: '', bestSeason: '', maxGroupSize: '', routeDescription: '',
      nearestHospital: '', emergencyContact: '', rescueService: '', permitRequired: '', safetyNotes: '', weatherAlert: '', hazards: [],
      currentWeather: { temp: 18, condition: 'Sunny', humidity: 65, windSpeed: 12, visibility: 8, uvIndex: 6, feelsLike: 14 },
      image: '', galleryImages: '', videoUrl: '',
      tags: '', highlights: '', seoTitle: '', seoDescription: '',
    });
    setImagePreview('');
    setSuccess(false);
    setError('');
    setCurrentStep(0);
  };

  const handleSave = async () => {
    if (!formData.name) { setError('Location name is required'); return; }

    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const payload = {
        name: formData.name,
        region: formData.region || formData.baseVillage || 'Unknown',
        days: parseInt(formData.duration) || 0,
        difficulty: formData.difficulty,
        maxAltitude: parseInt(formData.altitude) || 0,
        description: formData.routeDescription || `${formData.type} trek starting from ${formData.baseVillage}`,
        image: formData.image || 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80',
        lat: 28.3949,
        lng: 83.9836,
        amenities: formData.highlights,
        safety_hospital: formData.nearestHospital,
        safety_contact: formData.emergencyContact,
        weatherAlert: formData.weatherAlert,
        hazards: formData.hazards,
        currentWeather: formData.currentWeather
      };

      const res = await fetch('http://localhost:5001/api/treks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        handleReset();
      } else {
        setError(data.error || 'Failed to save location');
      }
    } catch (err) {
      setError('Server connection failed. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-4xl font-black text-gray-900 tracking-tighter mb-2">Add Trek Location</h1>
        <p className="text-gray-400 font-medium tracking-tight">Create and manage trekking destinations</p>
      </div>

      {/* Steps Bar */}
      <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-center justify-between overflow-x-auto">
        {STEPS.map((step, i) => (
          <React.Fragment key={step}>
            <div className="flex items-center space-x-3 flex-shrink-0 cursor-pointer" onClick={() => setCurrentStep(i)}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all
                ${i < currentStep ? 'bg-green-500 text-white' : i === currentStep ? 'bg-[#E94E4E] text-white shadow-lg shadow-[#E94E4E]/20' : 'bg-gray-100 text-gray-400'}`}>
                {i < currentStep ? '✓' : i + 1}
              </div>
              <span className={`text-xs font-black uppercase tracking-tight whitespace-nowrap ${i === currentStep ? 'text-gray-900' : 'text-gray-400'}`}>{step}</span>
            </div>
            {i < STEPS.length - 1 && <div className="flex-1 h-px bg-gray-100 mx-4" />}
          </React.Fragment>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Form Panel */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/20 p-12">

          {success && (
            <div className="mb-8 p-4 bg-green-50 border border-green-100 rounded-xl flex items-center text-green-700">
              <CheckCircle size={20} className="mr-3" />
              <span className="text-sm font-bold">Trek saved to MySQL database successfully!</span>
            </div>
          )}
          {error && (
            <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm font-bold">{error}</div>
          )}

          {/* ── STEP 1: Basic Details ── */}
          {currentStep === 0 && (
            <>
              <SectionHeader icon="i" label="Basic Details" color="orange" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <InputField label="Location Name *" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Everest Base Camp" />
                <InputField label="Base Village" name="baseVillage" value={formData.baseVillage} onChange={handleChange} placeholder="e.g. Lukla" />
                <InputField label="Altitude (m)" name="altitude" value={formData.altitude} onChange={handleChange} placeholder="e.g. 5364" />
                <InputField label="Total Distance (km)" name="distance" value={formData.distance} onChange={handleChange} placeholder="e.g. 130" />
                <InputField label="Estimated Duration (days)" name="duration" value={formData.duration} onChange={handleChange} placeholder="e.g. 14" />
                <InputField label="Country" name="country" value={formData.country} onChange={handleChange} placeholder="Nepal" />

                <InputField label="Region" name="region" value={formData.region} onChange={handleChange} placeholder="e.g. Khumbu" />
                <InputField label="Trek Type" name="type" value={formData.type} onChange={handleChange} placeholder="e.g. Teahouse, Camping" />
              </div>
              <div className="space-y-4 mb-16">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Difficulty Level</label>
                <div className="flex flex-wrap gap-3">
                  {['Easy', 'Moderate', 'Hard', 'Expert'].map(d => (
                    <button key={d} onClick={() => handleDifficulty(d)}
                      className={`px-8 py-3 rounded-xl text-xs font-black ${formData.difficulty === d ? 'bg-[#E94E4E] text-white shadow-lg shadow-[#E94E4E]/20' : 'bg-white border border-gray-100 text-gray-400'}`}>
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ── STEP 2: Route Details ── */}
          {currentStep === 1 && (
            <>
              <SectionHeader icon="🗺" label="Route Details" color="blue" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <InputField label="Start Point" name="startPoint" value={formData.startPoint} onChange={handleChange} placeholder="e.g. Kathmandu" />
                <InputField label="End Point" name="endPoint" value={formData.endPoint} onChange={handleChange} placeholder="e.g. Lukla" />
                <SelectField label="Trail Type" name="trailType" value={formData.trailType} onChange={handleChange} options={['Loop', 'Out-and-Back', 'Point-to-Point']} />
                <SelectField label="Best Season" name="bestSeason" value={formData.bestSeason} onChange={handleChange} options={['Spring (Mar-May)', 'Autumn (Sep-Nov)', 'Both', 'Year-Round']} />
                <InputField label="Max Group Size" name="maxGroupSize" value={formData.maxGroupSize} onChange={handleChange} placeholder="e.g. 12" />
              </div>
              <div className="space-y-3 mb-12">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Route Description</label>
                <textarea name="routeDescription" value={formData.routeDescription} onChange={handleChange}
                  placeholder="Describe the trekking route in detail…"
                  rows={5}
                  className="w-full bg-[#F3F4F6] border-none rounded-xl py-4 px-6 text-sm font-medium text-gray-900 focus:ring-2 focus:ring-[#E94E4E]/20 transition-all resize-none" />
              </div>
            </>
          )}

          {/* ── STEP 3: Safety Info ── */}
          {currentStep === 2 && (
            <>
              <SectionHeader icon="🛡" label="Safety Information" color="red" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <InputField label="Nearest Hospital" name="nearestHospital" value={formData.nearestHospital} onChange={handleChange} placeholder="e.g. Namche Hospital" />
                <InputField label="Emergency Contact" name="emergencyContact" value={formData.emergencyContact} onChange={handleChange} placeholder="e.g. +977-9841XXXXXX" />
                <InputField label="Rescue Service" name="rescueService" value={formData.rescueService} onChange={handleChange} placeholder="e.g. Himalayan Rescue Association" />
                <SelectField label="Permit Required" name="permitRequired" value={formData.permitRequired} onChange={handleChange} options={['Yes - TIMS only', 'Yes - National Park + TIMS', 'Yes - Special Permit', 'No']} />
              </div>
              <div className="space-y-3 mb-12">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Safety Notes</label>
                <textarea name="safetyNotes" value={formData.safetyNotes} onChange={handleChange}
                  placeholder="Any important safety warnings or notes for trekkers…"
                  rows={5}
                  className="w-full bg-[#F3F4F6] border-none rounded-xl py-4 px-6 text-sm font-medium text-gray-900 focus:ring-2 focus:ring-[#E94E4E]/20 transition-all resize-none" />
              </div>
              <div className="space-y-3 mb-8">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Recent Trail Alert / Weather Advisory</label>
                <InputField label="" name="weatherAlert" value={formData.weatherAlert} onChange={handleChange} placeholder="e.g. Snow accumulation reported near high pass..." />
              </div>

              <div className="space-y-6 mb-12">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Real-Time Weather Settings</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Temp (°C)</label>
                    <input type="number" 
                      value={formData.currentWeather.temp}
                      onChange={(e) => setFormData({...formData, currentWeather: {...formData.currentWeather, temp: parseInt(e.target.value) || 0}})}
                      className="w-full bg-white border-none rounded-xl py-3 px-4 text-sm font-bold text-gray-900" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Feels Like</label>
                    <input type="number" 
                      value={formData.currentWeather.feelsLike}
                      onChange={(e) => setFormData({...formData, currentWeather: {...formData.currentWeather, feelsLike: parseInt(e.target.value) || 0}})}
                      className="w-full bg-white border-none rounded-xl py-3 px-4 text-sm font-bold text-gray-900" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Condition</label>
                    <select 
                      value={formData.currentWeather.condition}
                      onChange={(e) => setFormData({...formData, currentWeather: {...formData.currentWeather, condition: e.target.value}})}
                      className="w-full bg-white border-none rounded-xl py-3 px-4 text-sm font-bold text-gray-500"
                    >
                      <option>Sunny</option>
                      <option>Cloudy</option>
                      <option>Rainy</option>
                      <option>Snowy</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Humidity (%)</label>
                    <input type="number" 
                      value={formData.currentWeather.humidity}
                      onChange={(e) => setFormData({...formData, currentWeather: {...formData.currentWeather, humidity: parseInt(e.target.value) || 0}})}
                      className="w-full bg-white border-none rounded-xl py-3 px-4 text-sm font-bold text-gray-900" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Wind (km/h)</label>
                    <input type="number" 
                      value={formData.currentWeather.windSpeed}
                      onChange={(e) => setFormData({...formData, currentWeather: {...formData.currentWeather, windSpeed: parseInt(e.target.value) || 0}})}
                      className="w-full bg-white border-none rounded-xl py-3 px-4 text-sm font-bold text-gray-900" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Visibility (km)</label>
                    <input type="number" 
                      value={formData.currentWeather.visibility}
                      onChange={(e) => setFormData({...formData, currentWeather: {...formData.currentWeather, visibility: parseInt(e.target.value) || 0}})}
                      className="w-full bg-white border-none rounded-xl py-3 px-4 text-sm font-bold text-gray-900" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">UV Index</label>
                    <input type="number" 
                      value={formData.currentWeather.uvIndex}
                      onChange={(e) => setFormData({...formData, currentWeather: {...formData.currentWeather, uvIndex: parseInt(e.target.value) || 0}})}
                      className="w-full bg-white border-none rounded-xl py-3 px-4 text-sm font-bold text-gray-900" 
                    />
                  </div>
                </div>
              </div>
              
              <div className="space-y-4 mb-12">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Potential Hazards</label>
                  <button 
                    onClick={() => setFormData({...formData, hazards: [...formData.hazards, {title: '', level: 'Moderate', description: ''}] })}
                    className="text-xs font-bold text-[#E94E4E] hover:underline"
                  >
                    + Add Hazard
                  </button>
                </div>
                {formData.hazards.map((hazard, index) => (
                  <div key={index} className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <div className="flex-1 space-y-3">
                      <input 
                        type="text" 
                        placeholder="Hazard Title" 
                        value={hazard.title}
                        onChange={(e) => {
                          const newHazards = [...formData.hazards];
                          newHazards[index].title = e.target.value;
                          setFormData({...formData, hazards: newHazards});
                        }}
                        className="w-full bg-white border-none rounded-lg py-2 px-4 text-sm font-bold text-gray-900"
                      />
                      <input 
                        type="text" 
                        placeholder="Description (e.g. Mild symptoms above 2000m...)" 
                        value={hazard.description}
                        onChange={(e) => {
                          const newHazards = [...formData.hazards];
                          newHazards[index].description = e.target.value;
                          setFormData({...formData, hazards: newHazards});
                        }}
                        className="w-full bg-white border-none rounded-lg py-2 px-4 text-sm font-medium text-gray-900"
                      />
                    </div>
                    <select 
                      value={hazard.level}
                      onChange={(e) => {
                        const newHazards = [...formData.hazards];
                        newHazards[index].level = e.target.value;
                        setFormData({...formData, hazards: newHazards});
                      }}
                      className="bg-white border-none rounded-lg py-2 px-4 text-sm font-bold text-gray-500 w-32"
                    >
                      <option>Low Risk</option>
                      <option>Moderate</option>
                      <option>High Risk</option>
                    </select>
                    <button 
                      onClick={() => {
                        const newHazards = formData.hazards.filter((_, i) => i !== index);
                        setFormData({...formData, hazards: newHazards});
                      }}
                      className="text-red-400 hover:text-red-600 font-bold px-2 py-2"
                    >×</button>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* ── STEP 4: Media ── */}
          {currentStep === 3 && (
            <>
              <SectionHeader icon="🖼" label="Media Upload" color="purple" />
              <div className="space-y-8 mb-12">
                <div className="space-y-3">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Cover Image</label>
                  <label className="flex flex-col items-center justify-center w-full h-52 border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer hover:border-[#E94E4E]/40 transition-all bg-gray-50 hover:bg-red-50/30 overflow-hidden relative">
                    {imagePreview ? (
                      <img src={imagePreview} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center p-6">
                        <Upload size={32} className="text-gray-300 mb-3" />
                        <p className="text-sm font-bold text-gray-400">Click to upload cover image</p>
                        <p className="text-[10px] font-bold text-gray-300 mt-1 uppercase tracking-widest">JPG, PNG, WEBP — Max 5MB</p>
                      </div>
                    )}
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  </label>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Image URL (Alternative)</label>
                  <InputField label="" name="image" value={formData.image} onChange={handleChange} placeholder="https://images.unsplash.com/..." />
                </div>

                <InputField label="Video URL (optional)" name="videoUrl" value={formData.videoUrl} onChange={handleChange} placeholder="https://youtube.com/watch?v=..." />
              </div>
            </>
          )}

          {/* ── STEP 5: SEO & Discovery ── */}
          {currentStep === 4 && (
            <>
              <SectionHeader icon="🔍" label="SEO & Discovery" color="green" />
              <div className="space-y-8 mb-12">
                <InputField label="Tags (comma-separated)" name="tags" value={formData.tags} onChange={handleChange} placeholder="e.g. himalaya, high-altitude, classic" />
                <InputField label="SEO Title" name="seoTitle" value={formData.seoTitle} onChange={handleChange} placeholder="e.g. Everest Base Camp Trek | 14 Days" />
                <div className="space-y-3">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Trek Highlights</label>
                  <textarea name="highlights" value={formData.highlights} onChange={handleChange}
                    placeholder="List 3-5 key highlights of this trek…"
                    rows={4}
                    className="w-full bg-[#F3F4F6] border-none rounded-xl py-4 px-6 text-sm font-medium text-gray-900 focus:ring-2 focus:ring-[#E94E4E]/20 transition-all resize-none" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Meta Description</label>
                  <textarea name="seoDescription" value={formData.seoDescription} onChange={handleChange}
                    placeholder="A short, compelling summary for search engines (150-160 chars)…"
                    rows={3}
                    className="w-full bg-[#F3F4F6] border-none rounded-xl py-4 px-6 text-sm font-medium text-gray-900 focus:ring-2 focus:ring-[#E94E4E]/20 transition-all resize-none" />
                </div>
              </div>
            </>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between pt-10 border-t border-gray-100">
            <div className="flex items-center space-x-4">
              {currentStep > 0 && (
                <button onClick={() => setCurrentStep(currentStep - 1)}
                  className="flex items-center space-x-2 text-xs font-black text-gray-400 hover:text-gray-900 transition-colors">
                  <ChevronLeft size={18} />
                  <span className="uppercase tracking-widest">Back</span>
                </button>
              )}
              <button onClick={handleReset} className="flex items-center space-x-2 text-xs font-black text-gray-400 hover:text-gray-900 transition-colors">
                <RotateCcw size={18} />
                <span className="uppercase tracking-widest">Reset</span>
              </button>
            </div>

            {currentStep < STEPS.length - 1 ? (
              <button onClick={() => { setError(''); setCurrentStep(currentStep + 1); }}
                className="bg-[#E94E4E] text-white px-10 py-4 rounded-2xl text-sm font-black uppercase tracking-widest shadow-xl shadow-[#E94E4E]/20 hover:scale-105 transition-all flex items-center space-x-3">
                <span>Next</span>
                <ChevronRight size={18} />
              </button>
            ) : (
              <button onClick={handleSave} disabled={loading}
                className="bg-[#E94E4E] text-white px-10 py-4 rounded-2xl text-sm font-black uppercase tracking-widest shadow-xl shadow-[#E94E4E]/20 hover:scale-105 transition-all flex items-center space-x-3 disabled:opacity-50">
                <Save size={18} />
                <span>{loading ? 'Saving...' : 'Save Trek Location'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Sidebar: Live Preview */}
        <div className="space-y-6">
          <div className="p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm sticky top-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-black text-xs">@</div>
              <h2 className="text-xl font-black text-gray-900">Live Preview</h2>
            </div>

            <div className="bg-gray-50 rounded-[2rem] overflow-hidden border border-gray-100 mb-6">
              <div className="h-40 overflow-hidden flex items-center justify-center bg-orange-100">
                {imagePreview ? (
                  <img src={imagePreview} alt="Trek Cover" className="w-full h-full object-cover" />
                ) : formData.image ? (
                  <img src={formData.image} alt="Trek Cover" className="w-full h-full object-cover" onError={(e: any) => (e.target.style.display='none')} />
                ) : (
                  <Image size={32} className="text-orange-200" />
                )}
              </div>
              <div className="p-6">
                <h4 className="text-lg font-black text-gray-900 mb-1">{formData.name || 'Trek Location Name'}</h4>
                <p className="text-xs font-bold text-gray-400">{formData.region || 'Region'}, {formData.country}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {formData.altitude && <span className="text-[10px] bg-white border border-gray-200 px-2 py-1 rounded font-bold text-gray-500">⛰ {formData.altitude}m</span>}
                  {formData.duration && <span className="text-[10px] bg-white border border-gray-200 px-2 py-1 rounded font-bold text-gray-500">📅 {formData.duration}d</span>}
                  <span className={`text-[10px] px-2 py-1 rounded font-bold ${formData.difficulty === 'Easy' ? 'bg-green-100 text-green-700' : formData.difficulty === 'Moderate' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                    {formData.difficulty}
                  </span>
                </div>
              </div>
            </div>

            {/* Progress */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Completion</span>
                <span className="text-xs font-black text-gray-900">{calculateCompletion()}%</span>
              </div>
              <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#E94E4E] transition-all duration-500" style={{ width: `${calculateCompletion()}%` }}></div>
              </div>
            </div>

            {/* Step Indicator */}
            <div className="mt-6 pt-6 border-t border-gray-100">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Current Step</p>
              <p className="text-sm font-black text-gray-900">{currentStep + 1} / {STEPS.length} — {STEPS[currentStep]}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Sub-components ───────────────────────────────────────────────────────────

const SectionHeader = ({ icon, label, color }: { icon: string; label: string; color: string }) => {
  const colors: Record<string, string> = {
    orange: 'bg-orange-100 text-orange-600',
    blue: 'bg-blue-100 text-blue-600',
    red: 'bg-red-100 text-red-600',
    purple: 'bg-purple-100 text-purple-600',
    green: 'bg-green-100 text-green-600'
  };
  return (
    <div className="flex items-center space-x-3 mb-10">
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs ${colors[color]}`}>{icon}</div>
      <h2 className="text-xl font-black text-gray-900">{label}</h2>
    </div>
  );
};

const InputField = ({ label, name, placeholder, value, onChange }: any) => (
  <div className="space-y-3">
    {label && <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">{label}</label>}
    <input
      type="text"
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full bg-[#F3F4F6] border-none rounded-xl py-4 px-6 text-sm font-bold text-gray-900 focus:ring-2 focus:ring-[#E94E4E]/20 transition-all"
    />
  </div>
);

const SelectField = ({ label, name, value, onChange, options }: any) => (
  <div className="space-y-3">
    <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">{label}</label>
    <select name={name} value={value} onChange={onChange}
      className="w-full bg-[#F3F4F6] border-none rounded-xl py-4 px-6 text-sm font-bold text-gray-500 focus:ring-2 focus:ring-[#E94E4E]/20 transition-all">
      <option value="">Select...</option>
      {options.map((o: string) => <option key={o} value={o}>{o}</option>)}
    </select>
  </div>
);

export default AddLocation;
