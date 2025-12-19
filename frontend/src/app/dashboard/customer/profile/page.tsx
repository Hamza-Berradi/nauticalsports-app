"use client";
import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useAuthStore } from '@/store/auth';
import { User, Mail, Save, Camera } from 'lucide-react';

export const dynamic = 'force-dynamic';
export default function ProfilePage() {
    const { user } = useAuthStore();

    // In a real app we would fetch full profile from API. 
    // For MVP validation we just show user object from store.

    if (!user) return null;

    const u = user as any;

    return (
        <DashboardLayout role="customer">
            <h1 className="text-3xl font-black text-navy-900 dark:text-white mb-6">My Profile</h1>

            <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Left Col - Avatar */}
                    <div className="md:col-span-1">
                        <div className="bg-[#0f172a]/80 backdrop-blur-xl p-8 rounded-3xl border border-white/5 text-center relative overflow-hidden">
                            <div className="relative inline-block mb-6 group">
                                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white font-black text-4xl shadow-2xl relative z-10">
                                    {(u?.name || u?.username || 'U').charAt(0).toUpperCase()}
                                </div>
                                <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-xl -z-10 group-hover:blur-2xl transition-all"></div>
                            </div>

                            <h2 className="text-xl font-black text-white mb-1">{u?.name || u?.username || 'User Name'}</h2>
                            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400 text-[10px] font-bold uppercase tracking-widest">{u?.role?.name || 'Customer'}</span>
                        </div>
                    </div>

                    {/* Right Col - Form */}
                    <div className="md:col-span-2">
                        <div className="bg-[#0f172a]/80 backdrop-blur-xl p-8 rounded-3xl border border-white/5">
                            <h3 className="text-lg font-bold text-white mb-8 border-b border-white/5 pb-4">Account Details</h3>

                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Full Name</label>
                                        <div className="relative group">
                                            <User className="absolute left-4 top-3.5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" size={18} />
                                            <input
                                                type="text"
                                                defaultValue={u?.name || u?.username}
                                                readOnly
                                                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-400 outline-none cursor-not-allowed font-medium"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Email</label>
                                        <div className="relative group">
                                            <Mail className="absolute left-4 top-3.5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" size={18} />
                                            <input
                                                type="email"
                                                defaultValue={u?.email}
                                                readOnly
                                                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-400 outline-none cursor-not-allowed font-medium"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
