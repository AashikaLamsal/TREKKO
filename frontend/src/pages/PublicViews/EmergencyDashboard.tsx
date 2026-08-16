
import React, { useState, useEffect } from 'react';
import { Trek, ViewState } from '../../types';
import {
    ShieldAlert, Phone, MapPin, Activity, Clock,
    MessageCircle, Heart, Navigation, ArrowLeft,
    CheckCircle2, AlertTriangle, Radio
} from 'lucide-react';
import TrekMap from '../../components/MapWidgets/TrekMap';
import { formatTime } from '../../utils/formatters';

interface Props {
    trek: Trek;
    onBack: () => void;
}

const EmergencyDashboard: React.FC<Props> = ({ trek, onBack }) => {
    const [elapsedTime, setElapsedTime] = useState(0);
    const [rescueSteps, setRescueSteps] = useState([
        { id: 1, status: 'SOS RECEIVED', detail: 'Signal captured by Lukla Satellite Node', time: 'T+0m', completed: true },
        { id: 2, status: 'BASE CONTACTED', detail: 'Emergency dispatch confirmed with Heli-Base', time: 'T+4m', completed: false },
        { id: 3, status: 'HELI DISPATCH', detail: 'AS350 B3e clear for takeoff from KTM', time: 'EST T+12m', completed: false },
        { id: 4, status: 'SEARCH ACTIVE', detail: 'Scanning coordinated grid A-14', time: 'EST T+25m', completed: false }
    ]);

    useEffect(() => {
        const timer = setInterval(() => {
            setElapsedTime(prev => prev + 1);
        }, 1000);

        // Simulate step completion
        const stepTimer = setInterval(() => {
            setRescueSteps(prev => {
                const next = [...prev];
                const pendingIdx = next.findIndex(s => !s.completed);
                if (pendingIdx !== -1 && Math.random() > 0.7) {
                    next[pendingIdx].completed = true;
                }
                return next;
            });
        }, 8000);

        return () => {
            clearInterval(timer);
            clearInterval(stepTimer);
        };
    }, []);

    return (
        <div className="min-h-screen bg-red-50/30 pt-32 pb-24 px-6">
            <div className="max-w-7xl mx-auto">

                {/* Urgent Header */}
                <div className="bg-red-600 rounded-[3rem] p-10 md:p-14 text-white shadow-2xl shadow-red-200 mb-10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-20 opacity-10">
                        <Radio className="w-64 h-64 animate-ping" />
                    </div>

                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                        <div>
                            <div className="inline-flex items-center px-4 py-2 bg-white/20 rounded-xl text-xs font-black uppercase tracking-widest mb-6 backdrop-blur-md border border-white/20">
                                <Radio size={16} className="mr-2 animate-pulse" /> Live SOS Transmission Active
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4 leading-tight">
                                Emergency Rescue <br /> Tracking Dashboard
                            </h1>
                            <p className="text-red-100 font-bold text-lg max-w-xl">
                                A rescue mission has been initiated for your location near {trek.name}. Keep your device on and stay in a visible, safe area.
                            </p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 text-center min-w-[200px]">
                            <p className="text-[10px] font-black uppercase tracking-widest text-red-200 mb-2">SOS Active Duration</p>
                            <p className="text-5xl font-black tracking-tighter">{formatTime(elapsedTime)}</p>
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-10">

                    {/* Left Column: Rescue Progress */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-white rounded-[2.5rem] p-10 border border-red-100 shadow-xl shadow-red-50/50">
                            <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight mb-8 flex items-center">
                                <Clock className="mr-3 text-red-600" /> Mission Status
                            </h3>

                            <div className="space-y-8 relative">
                                {/* Timeline Connector Line */}
                                <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-gray-100"></div>

                                {rescueSteps.map((step) => (
                                    <div key={step.id} className={`relative z-10 flex gap-6 transition-opacity ${step.completed ? 'opacity-100' : 'opacity-40'}`}>
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-lg ${step.completed ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                                            {step.completed ? <CheckCircle2 size={20} /> : <div className="w-2 h-2 bg-gray-300 rounded-full" />}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-3 mb-1">
                                                <p className="text-xs font-black text-gray-900 uppercase tracking-tight">{step.status}</p>
                                                <span className="text-[10px] font-bold text-gray-400">{step.time}</span>
                                            </div>
                                            <p className="text-[11px] font-medium text-gray-500 leading-relaxed">{step.detail}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={() => window.location.href = 'tel:1144'}
                            className="w-full bg-gray-900 hover:bg-black text-white p-8 rounded-[2.5rem] flex items-center justify-between shadow-2xl transition-all hover:scale-[1.02] active:scale-95 group"
                        >
                            <div className="text-left">
                                <p className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-1">Satellite Direct</p>
                                <p className="text-xl font-black">Rescue Hotline</p>
                            </div>
                            <div className="bg-red-600 p-4 rounded-2xl group-hover:animate-bounce">
                                <Phone size={24} />
                            </div>
                        </button>
                    </div>

                    {/* Middle Column: Location Tracking */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-gray-900 rounded-[3rem] h-[500px] overflow-hidden border-8 border-white shadow-2xl relative group">
                            <TrekMap lat={trek.coordinates.lat} lng={trek.coordinates.lng} name={trek.name} />

                            {/* UI Overlay */}
                            <div className="absolute inset-0 bg-red-600/5 pointer-events-none border-[12px] border-red-600/20 animate-pulse"></div>

                            <div className="absolute top-8 left-8 bg-black/60 backdrop-blur-xl p-5 rounded-2xl border border-white/10 text-white shadow-2xl">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-red-400">Locked Coordinates</p>
                                </div>
                                <p className="font-black font-mono text-lg">{trek.coordinates.lat.toFixed(6)}° N, {trek.coordinates.lng.toFixed(6)}° E</p>
                            </div>

                            <div className="absolute bottom-8 right-8 bg-white p-6 rounded-3xl shadow-2xl flex items-center gap-6">
                                <div className="text-center">
                                    <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Elevation</p>
                                    <p className="text-2xl font-black text-gray-900">{trek.maxAltitude}m</p>
                                </div>
                                <div className="w-px h-10 bg-gray-100"></div>
                                <div className="text-center">
                                    <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Accuracy</p>
                                    <p className="text-2xl font-black text-nepalBlue">±3m</p>
                                </div>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-orange-50 rounded-[2.5rem] p-8 border border-orange-100 flex items-start gap-6">
                                <div className="bg-orange-100 p-4 rounded-2xl text-orange-600">
                                    <AlertTriangle size={24} />
                                </div>
                                <div>
                                    <h4 className="font-black text-orange-900 uppercase tracking-tight text-sm mb-2">Staying Safe</h4>
                                    <ul className="text-xs font-bold text-orange-800/70 space-y-2 list-disc list-inside">
                                        <li>Conserve device battery</li>
                                        <li>Seek visible high ground</li>
                                        <li>Use bright gear for signaling</li>
                                        <li>Stay hydrated & warm</li>
                                    </ul>
                                </div>
                            </div>

                            <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 flex items-center justify-between">
                                <div>
                                    <h4 className="font-black text-gray-900 uppercase tracking-tight text-sm mb-1">Need to Cancel?</h4>
                                    <p className="text-xs font-medium text-gray-500">If you are safe, please notify base.</p>
                                </div>
                                <button
                                    onClick={onBack}
                                    className="bg-gray-100 hover:bg-gray-200 text-gray-900 px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all"
                                >
                                    False Alarm
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default EmergencyDashboard;
