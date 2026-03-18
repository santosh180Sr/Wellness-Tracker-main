import React, { useState } from 'react';
import { Heart, User, ShieldCheck, Mail, Lock, ChevronRight } from 'lucide-react';
import { UserRole, UserData } from '../types';

interface LoginScreenProps {
    onLogin: (role: UserRole, data: UserData) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
    const [role, setRole] = useState<UserRole>('student');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        const userData: UserData = {
            email,
            name: name || (role === 'admin' ? 'Admin User' : 'Wellness Member'),
        };

        onLogin(role, userData);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 animate-fade-in">
            <div className="max-w-[480px] w-full premium-card p-10 bg-white">
                <div className="flex flex-col items-center mb-10">
                    <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-emerald-100">
                        <Heart className="fill-current" size={32} />
                    </div>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">WellnessCenter</h1>
                    <p className="text-slate-500 mt-2 font-medium">Your sanctuary for health & balance</p>
                </div>

                <div className="flex bg-slate-100/80 p-1.5 rounded-2xl mb-10 border border-slate-200/50">
                    <button
                        onClick={() => setRole('student')}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all duration-300 ${role === 'student' ? 'bg-white shadow-md text-emerald-600 scale-[1.02]' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <User size={18} />
                        Student
                    </button>
                    <button
                        onClick={() => setRole('admin')}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all duration-300 ${role === 'admin' ? 'bg-white shadow-md text-emerald-600 scale-[1.02]' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <ShieldCheck size={18} />
                        Admin
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Full Name</label>
                        <div className="relative group">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
                            <input
                                type="text"
                                placeholder="Alexander Morgan"
                                className="input-style pl-12"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">University Email</label>
                        <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
                            <input
                                type="email"
                                placeholder="alex@campus.edu"
                                className="input-style pl-12"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Secure Password</label>
                        <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="input-style pl-12"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            className="btn-primary w-full py-4 text-base"
                        >
                            Enter Platform
                            <ChevronRight size={20} className="ml-1" />
                        </button>
                    </div>
                </form>

                <div className="mt-12 text-center">
                    <p className="text-slate-400 text-sm font-medium">
                        Access is managed by <span className="text-emerald-500 font-bold">University Security</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginScreen;
