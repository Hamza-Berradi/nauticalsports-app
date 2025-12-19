"use client";
import { useState, useEffect } from 'react';
import api from '@/lib/api';
import DashboardLayout from '@/components/DashboardLayout';
import { Save, Loader2, User, Mail, Lock } from 'lucide-react';
import { useAuthStore } from '@/store/auth';

export const dynamic = 'force-dynamic';
export default function SettingsPage() {
    const { user: authUser } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        currentPassword: '',
        newPassword: ''
    });

    useEffect(() => {
        if (authUser) {
            const u = authUser as any;
            setFormData(prev => ({ ...prev, name: u.name || u.username || '', email: u.email || '' }));
        }
    }, [authUser]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulator only for MVP as typical auth endpoints vary
        await new Promise(r => setTimeout(r, 1000));
        alert('Profile updated successfully (Simulation)');
        setLoading(false);
    };

    return (
        <DashboardLayout role="customer">
            <div className="mb-10">
                <span className="text-cyan-600 dark:text-cyan-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-2 block">Account</span>
                <h1 className="text-4xl font-black text-navy-900 dark:text-white tracking-tight">Settings</h1>
            </div>

            <div className="max-w-2xl">
                <form onSubmit={handleSubmit} className="space-y-8 bg-white dark:bg-[#0f172a]/80 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-slate-200 dark:border-white/5 shadow-xl">
                    <div className="flex items-center gap-6 mb-8 border-b border-slate-100 dark:border-white/5 pb-8">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-3xl font-black text-white shadow-lg shadow-cyan-500/30">
                            {(authUser as any)?.name?.charAt(0) || 'U'}
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-navy-900 dark:text-white">{(authUser as any)?.name}</h3>
                            <p className="text-slate-500 text-sm">{authUser?.email}</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-white/5 pb-2">Personal Info</h4>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-4 top-3.5 text-slate-400" size={18} />
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl pl-12 pr-4 py-3 font-bold text-navy-900 dark:text-white outline-none focus:border-cyan-500 transition-colors"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-3.5 text-slate-400" size={18} />
                                <input
                                    type="email"
                                    value={formData.email}
                                    readOnly
                                    className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl pl-12 pr-4 py-3 font-bold text-slate-500 dark:text-slate-400 outline-none cursor-not-allowed"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4 pt-4">
                        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-white/5 pb-2">Security</h4>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">New Password (Optional)</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-3.5 text-slate-400" size={18} />
                                <input
                                    type="password"
                                    value={formData.newPassword}
                                    onChange={e => setFormData({ ...formData, newPassword: e.target.value })}
                                    className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl pl-12 pr-4 py-3 font-bold text-navy-900 dark:text-white outline-none focus:border-cyan-500 transition-colors"
                                    placeholder="Leave blank to keep current"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn bg-cyan-500 hover:bg-cyan-400 text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs shadow-lg shadow-cyan-500/20 transition-all hover:scale-105 disabled:opacity-70 disabled:scale-100 flex items-center gap-2"
                        >
                            {loading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </DashboardLayout>
    );
}
