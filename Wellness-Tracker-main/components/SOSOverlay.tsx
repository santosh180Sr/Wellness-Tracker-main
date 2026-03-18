import React from 'react';
import { X, Phone, ShieldAlert, Heart, MapPin, AlertCircle } from 'lucide-react';

interface SOSOverlayProps {
    onClose: () => void;
}

const SOSOverlay: React.FC<SOSOverlayProps> = ({ onClose }) => {
    return (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-2xl z-[100] flex items-center justify-center p-6 animate-fade-in">
            <div className="max-w-xl w-full text-center relative animate-in zoom-in-95 duration-500">
                <button
                    onClick={onClose}
                    className="absolute -top-16 right-0 p-4 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all backdrop-blur-md border border-white/10"
                >
                    <X size={28} />
                </button>

                <div className="premium-card bg-white p-12 shadow-[0_32px_128px_-16px_rgba(239,68,68,0.2)] overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-red-600"></div>

                    <div className="w-24 h-24 bg-red-50 rounded-[32px] flex items-center justify-center mx-auto mb-10 animate-pulse-soft">
                        <ShieldAlert size={48} className="text-red-600" />
                    </div>

                    <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-4">Emergency Support</h1>
                    <p className="text-slate-500 font-medium mb-12">Immediate connection to campus vital services. Select an option below for instant response.</p>

                    <div className="grid grid-cols-1 gap-6">
                        <a
                            href="tel:911"
                            className="premium-card p-6 bg-red-600 hover:bg-red-700 flex items-center gap-6 group transition-all text-left shadow-lg shadow-red-200"
                        >
                            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                                <Phone size={32} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-white/80 uppercase tracking-widest mb-1">Campus Emergency Dispatch</p>
                                <h3 className="text-2xl font-black text-white">Call (100) / Emergency</h3>
                            </div>
                        </a>

                        <a
                            href="tel:5550123"
                            className="premium-card p-6 bg-white hover:border-red-200 flex items-center gap-6 group transition-all text-left"
                        >
                            <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 group-hover:scale-110 transition-transform">
                                <Heart size={32} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Counseling Support Line</p>
                                <h3 className="text-2xl font-black text-slate-900">Call (555) 012-3456</h3>
                            </div>
                        </a>

                        <div className="premium-card p-6 bg-slate-50 flex items-center gap-6 text-left border-dashed">
                            <div className="w-16 h-16 bg-slate-200 rounded-2xl flex items-center justify-center text-slate-500">
                                <MapPin size={32} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Campus Health Center</p>
                                <h3 className="text-2xl font-black text-slate-900 leading-tight">Main Block • Ground Floor</h3>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 flex items-center justify-center gap-3 text-red-500 font-black text-[10px] uppercase tracking-widest">
                        <AlertCircle size={14} />
                        <span>Geo-location encryption active • Security Alerted</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SOSOverlay;
