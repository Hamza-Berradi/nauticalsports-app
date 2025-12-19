"use client";
import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import Link from 'next/link';
import { Plus, ArrowUpRight, TrendingUp, ShoppingBag, Box, DollarSign, Wallet, CreditCard, Download, Loader2 } from 'lucide-react';
import { api } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default function PartnerDashboardPage() {
    const [stats, setStats] = useState({ orders: 0, revenue: 0, inventory: 0 });
    const [referral, setReferral] = useState<any>(null);
    const [loadingRef, setLoadingRef] = useState(false);
    const [profileMissing, setProfileMissing] = useState(false);
    const [profileData, setProfileData] = useState({ companyName: '', type: 'affiliate', taxId: '' });
    const [profileLoading, setProfileLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch partner dashboard
                const res = await api.get('/partners/dashboard');
                const data = res.data;

                if (data && !data.profile) {
                    setProfileMissing(true);
                } else if (data) {
                    setReferral({
                        // ...
                    });

                    setStats({
                        orders: data.stats.conversions,
                        revenue: data.stats.totalEarnings,
                        inventory: 0
                    });
                }
            } catch (err: any) {
                console.warn("Partner stats fetch failed", err);
                // If 404 or profile missing, show profile form
                // But typically endpoint returns { profile: null } if not found in our service logic
                // Check if our service returns null if not found
                // Yes: if (!profile) return null;
            }
        };

        fetchData();
    }, []);

    const handleCreateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        setProfileLoading(true);
        try {
            await api.post('/partners/profile', profileData);
            window.location.reload(); // Simple reload to init dashboard
        } catch (error: any) {
            console.error(error);
        } finally {
            setProfileLoading(false);
        }
    }

    const generateLink = () => {
        setLoadingRef(true);
        setTimeout(() => {
            // Mock generation
            setReferral({
                code: 'NS-' + Math.random().toString(36).substring(7).toUpperCase(),
                visits: 0,
                conversions: 0,
                bookings: []
            });
            setLoadingRef(false);
        }, 1000);
    };

    if (profileMissing) {
        return (
            <DashboardLayout role="partner">
                <div className="max-w-xl mx-auto mt-20 p-8 bg-[#0f172a]/80 backdrop-blur-xl rounded-3xl border border-white/5 shadow-2xl">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-black text-white mb-2">Complete Your Partner Profile</h1>
                        <p className="text-slate-400">Tell us a bit about your business to start earning.</p>
                    </div>

                    <form onSubmit={handleCreateProfile} className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Company / Brand Name</label>
                            <input
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-teal-400 outline-none"
                                value={profileData.companyName}
                                onChange={e => setProfileData({ ...profileData, companyName: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Partner Type</label>
                            <select
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-teal-400 outline-none [&>option]:text-black"
                                value={profileData.type}
                                onChange={e => setProfileData({ ...profileData, type: e.target.value })}
                            >
                                <option value="affiliate">Affiliate (Influencer/Blogger)</option>
                                <option value="marketing">Marketing Agency</option>
                                <option value="brand">Brand Partner</option>
                                <option value="media">Media Outlet</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Tax ID / ICE (Optional)</label>
                            <input
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-teal-400 outline-none"
                                value={profileData.taxId}
                                onChange={e => setProfileData({ ...profileData, taxId: e.target.value })}
                            />
                        </div>

                        <button disabled={profileLoading} className="w-full bg-teal-500 hover:bg-teal-400 text-[#050A1B] font-black uppercase tracking-widest py-4 rounded-xl transition-all flex justify-center">
                            {profileLoading ? <Loader2 className="animate-spin" /> : 'Activate Dashboard'}
                        </button>
                    </form>
                </div>
            </DashboardLayout>
        )
    }

    // ... rest of the dashboard
    return (
        <DashboardLayout role="partner">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                <div>
                    <span className="text-teal-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-2 block">Partner Console</span>
                    <h1 className="text-4xl font-black text-white tracking-tight">Affiliate Overview</h1>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-slate-400 text-xs font-bold uppercase tracking-wider hidden md:block">Status:</span>
                    <span className="bg-green-500/10 text-green-400 border border-green-500/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span> Active
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                <div className="bg-[#0f172a]/80 backdrop-blur-xl p-8 rounded-3xl border border-white/5 relative overflow-hidden group shadow-sm hover:shadow-lg transition-shadow">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                        <ShoppingBag size={60} className="text-teal-400" />
                    </div>
                    <div className="text-teal-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Total Referrals</div>
                    <div className="text-5xl font-black text-white mb-2">{stats.orders}</div>
                    <div className="text-slate-400 text-xs font-bold flex items-center gap-2">
                        booked via link
                    </div>
                </div>

                <div className="bg-[#0f172a]/80 backdrop-blur-xl p-8 rounded-3xl border border-white/5 relative overflow-hidden group shadow-sm hover:shadow-lg transition-shadow">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                        <DollarSign size={60} className="text-green-400" />
                    </div>
                    <div className="text-green-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Commission</div>
                    <div className="text-5xl font-black text-white mb-2">€{stats.revenue.toFixed(2)}</div>
                    <div className="text-slate-400 text-xs font-bold flex items-center gap-2">
                        estimated (10%)
                    </div>
                </div>

                {/* Referrals Card */}
                <div className="col-span-1 md:col-span-2 bg-gradient-to-br from-teal-600 to-blue-700 text-white p-8 rounded-3xl relative overflow-hidden group shadow-lg shadow-teal-500/20">
                    <div className="relative z-10">
                        <div className="text-teal-200 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Your Referral Link</div>
                        {!referral ? (
                            <div className="flex flex-col items-start gap-4">
                                <p className="text-sm font-medium text-white/80">Generate a unique link to earn commissions.</p>
                                <button
                                    onClick={generateLink}
                                    disabled={loadingRef}
                                    className="px-4 py-2 bg-white text-teal-700 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-slate-100 transition-colors disabled:opacity-50"
                                >
                                    {loadingRef ? 'Generating...' : 'Get Link'}
                                </button>
                            </div>
                        ) : (
                            <div>
                                <div className="flex gap-10 mb-6">
                                    <div>
                                        <div className="text-3xl font-black text-white mb-1">{referral.visits}</div>
                                        <div className="text-teal-200 text-[10px] font-bold uppercase tracking-wider">Link Visits</div>
                                    </div>
                                    <div>
                                        <div className="text-3xl font-black text-white mb-1">{referral.conversions || stats.orders}</div>
                                        <div className="text-teal-200 text-[10px] font-bold uppercase tracking-wider">Conversions</div>
                                    </div>
                                </div>
                                <div className="bg-white/10 p-4 rounded-xl border border-white/20 flex items-center justify-between">
                                    <div>
                                        <div className="text-[9px] text-teal-200 uppercase tracking-widest mb-1">Share Code</div>
                                        <div className="font-mono font-bold text-lg tracking-widest select-all text-white">{referral.code}</div>
                                    </div>
                                    <button onClick={() => navigator.clipboard.writeText(`${typeof window !== 'undefined' ? window.location.origin : ''}?ref=${referral.code}`)} className="text-[10px] font-bold bg-white text-teal-700 px-3 py-1.5 rounded-lg hover:bg-teal-50 transition-colors">
                                        COPY LINK
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-[#0f172a]/80 backdrop-blur-xl p-8 rounded-3xl border border-white/5 shadow-sm">
                    <h3 className="text-xl font-black text-white tracking-tight mb-8">Recent Commissions</h3>
                    <div className="flex-1 overflow-y-auto max-h-[300px] pr-2">
                        {referral?.bookings?.length > 0 ? (
                            <div className="w-full space-y-3">
                                {referral.bookings.map((b: any, i: number) => (
                                    <div key={i} className="flex justify-between items-center p-4 bg-white/5 rounded-xl border border-white/5 hover:border-teal-400/30 transition-colors">
                                        <div>
                                            <div className='font-bold text-white text-sm'>Booking #{b.id.replace('BK-', '')}</div>
                                            <div className='text-xs text-slate-500'>{b.date || 'Today'}</div>
                                        </div>
                                        <div className='text-green-400 font-bold bg-green-500/10 px-3 py-1 rounded-lg'>
                                            +€{b.affiliateEarnings ? Number(b.affiliateEarnings).toFixed(2) : (Number(b.totalPrice) * 0.05).toFixed(2)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="py-12 border-2 border-dashed border-white/5 rounded-2xl bg-white/5 flex flex-col items-center justify-center text-center">
                                <p className="text-slate-500 text-sm font-medium">No recent commissions.</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="bg-[#0f172a]/80 backdrop-blur-xl p-8 rounded-3xl border border-white/5 shadow-sm">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-black text-white tracking-tight">Payouts</h3>
                        <span className="text-xs font-bold text-slate-400 bg-white/5 px-3 py-1 rounded-full">Available: €{stats.revenue.toFixed(2)}</span>
                    </div>

                    <div className="space-y-4">
                        <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/5">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center">
                                    <Wallet size={24} />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-white">Bank Transfer</div>
                                    <div className="text-xs text-slate-400">**** **** **** 4291</div>
                                </div>
                                <div className="ml-auto">
                                    <span className="text-[10px] font-bold bg-green-500/20 text-green-400 px-2 py-1 rounded">VERIFIED</span>
                                </div>
                            </div>
                            <button className="w-full py-3 bg-teal-500 hover:bg-teal-400 text-[#050A1B] font-black uppercase tracking-widest text-xs rounded-xl transition-colors flex items-center justify-center gap-2">
                                <Download size={16} /> Request Withdrawal
                            </button>
                        </div>

                        <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between opacity-50 cursor-not-allowed">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-white/5 text-slate-400 flex items-center justify-center">
                                    <CreditCard size={20} />
                                </div>
                                <div className="text-sm font-bold text-slate-400">PayPal</div>
                            </div>
                            <span className="text-[10px] font-bold text-slate-500">COMING SOON</span>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}

