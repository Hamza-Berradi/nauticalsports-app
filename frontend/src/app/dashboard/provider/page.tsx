"use client";
import { useEffect, useState } from 'react';
import { api, unwrap } from '@/lib/api';
import DashboardLayout from '@/components/DashboardLayout';
import Link from 'next/link';
import { Plus, ArrowUpRight, TrendingUp, Users, ShoppingBag, QrCode, Loader2 } from 'lucide-react';

export const dynamic = 'force-dynamic';

interface ProviderStats {
    bookings: number;
    revenue: number;
    activeListings: number;
}

export default function ProviderDashboardPage() {
    // const [activities, setActivities] = useState([]); // Removed unused

    const [stats, setStats] = useState<ProviderStats>({ bookings: 0, revenue: 0, activeListings: 0 });
    const [profile, setProfile] = useState<any>(null);
    const [profileMissing, setProfileMissing] = useState(false);
    const [profileData, setProfileData] = useState({ businessName: '', bio: '' });
    const [profileLoading, setProfileLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            const token = localStorage.getItem('strapi_jwt');
            if (!token) return;
            
            try {
                // Fetch stats
                const statsRes = await api.get('/bookings/stats/provider', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setStats(unwrap<ProviderStats>(statsRes.data));

                // Fetch Profile
                const profileRes = await api.get('/providers/profile', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (!profileRes.data) {
                    setProfileMissing(true);
                } else {
                    setProfile(profileRes.data);
                }

            } catch (err: any) {
                console.warn("Failed to fetch provider data:", err);
                if (err.response?.status === 404 || !err.response) {
                    // Assuming profile missing if 404
                    // Actually API returns 404 if endpoint not found or resource not found?
                    // Let's assume logic: if fetch profile fails with specific error or returns null
                }
                // Fallback for demo
                // setStats({ bookings: 12, revenue: 4500, activeListings: 3 });
            }
        };
        fetchData();
    }, []);

    const handleCreateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        setProfileLoading(true);
        try {
            await api.post('/providers/profile', profileData);
            window.location.reload();
        } catch (error: any) {
            console.error(error);
        } finally {
            setProfileLoading(false);
        }
    }

    if (profileMissing) {
         return (
             <DashboardLayout role="provider">
                  <div className="max-w-xl mx-auto mt-20 p-8 bg-[#0f172a]/80 backdrop-blur-xl rounded-3xl border border-white/5 shadow-2xl">
                      <div className="text-center mb-8">
                          <h1 className="text-3xl font-black text-white mb-2">Setup Your School Profile</h1>
                          <p className="text-slate-400">Enter your business details to start listing activities.</p>
                      </div>
                      
                      <form onSubmit={handleCreateProfile} className="space-y-6">
                          <div>
                              <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Business Name</label>
                              <input 
                                 className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-400 outline-none"
                                 value={profileData.businessName}
                                 onChange={e => setProfileData({...profileData, businessName: e.target.value})}
                                 required
                              />
                          </div>
                          <div>
                              <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Short Bio</label>
                              <textarea 
                                 className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-400 outline-none h-32"
                                 value={profileData.bio}
                                 onChange={e => setProfileData({...profileData, bio: e.target.value})}
                              />
                          </div>
                          
                          <button disabled={profileLoading} className="w-full bg-cyan-500 hover:bg-cyan-400 text-[#050A1B] font-black uppercase tracking-widest py-4 rounded-xl transition-all flex justify-center">
                              {profileLoading ? <Loader2 className="animate-spin" /> : 'Create Profile'}
                          </button>
                      </form>
                  </div>
             </DashboardLayout>
         )
    }

    return (
        <DashboardLayout role="provider">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                <div>
                    <span className="text-cyan-600 dark:text-cyan-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-2 block">Provider Console</span>
                    <h1 className="text-4xl font-black text-navy-900 dark:text-white tracking-tight">Mission Control</h1>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider hidden md:block">Status:</span>
                    {profile?.isApproved ? (
                        <span className="bg-green-100 text-green-600 border border-green-200 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-green-400 animate-pulse"></span> Verified
                        </span>
                    ) : (
                        <span className="bg-orange-100 text-orange-600 border border-orange-200 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-500/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 dark:bg-orange-400 animate-pulse"></span> Pending
                        </span>
                    )}
                </div>
            </div>

            {profile && !profile.isApproved && (
                <div className="mb-10 p-6 bg-orange-500/10 border border-orange-500/20 rounded-2xl backdrop-blur-md">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-orange-500 font-bold uppercase tracking-widest text-xs mb-2">Account Status: Pending Review</h3>
                            <p className="text-sm text-slate-300 mb-4 max-w-xl">Please complete your profile to start accepting bookings. You need to upload insurance documents and add at least one instructor.</p>
                        </div>
                        <Link href="/dashboard/provider/settings" className="text-xs font-bold bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-400 transition-colors uppercase tracking-wide">
                            Complete Onboarding
                        </Link>
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full bg-white/10 h-2 rounded-full mb-2">
                        <div className="bg-orange-500 h-2 rounded-full transition-all duration-1000" style={{ width: `${(profile.onboardingStep / 8) * 100}%` }}></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400 uppercase font-bold">
                        <span>Step {profile.onboardingStep} of 8</span>
                        <span>{profile.onboardingStep < 8 ? 'In Progress' : 'Under Review'}</span>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="bg-[#0f172a]/80 backdrop-blur-xl p-8 rounded-3xl border border-white/5 relative overflow-hidden group shadow-sm hover:shadow-lg transition-shadow">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Users size={60} className="text-cyan-400" />
                    </div>
                    <div className="text-cyan-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Total Bookings</div>
                    <div className="text-5xl font-black text-white mb-2">{stats.bookings}</div>
                    <div className="text-slate-400 text-xs font-bold flex items-center gap-2">
                        <span className="text-green-400 bg-green-500/10 px-1.5 py-0.5 rounded flex items-center gap-1"><TrendingUp size={10} /> +2</span>
                        this week
                    </div>
                </div>

                <div className="bg-[#0f172a]/80 backdrop-blur-xl p-8 rounded-3xl border border-white/5 relative overflow-hidden group shadow-sm hover:shadow-lg transition-shadow">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                        <span className="text-6xl font-black text-green-400">€</span>
                    </div>
                    <div className="text-green-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Gross Revenue</div>
                    <div className="text-5xl font-black text-white mb-2">€{stats.revenue}</div>
                    <div className="text-slate-400 text-xs font-bold flex items-center gap-2">
                        <span className="text-green-400 bg-green-500/10 px-1.5 py-0.5 rounded flex items-center gap-1"><TrendingUp size={10} /> +15%</span>
                        vs last month
                    </div>
                </div>

                <div className="bg-[#0f172a]/80 backdrop-blur-xl p-8 rounded-3xl border border-white/5 relative overflow-hidden group shadow-sm hover:shadow-lg transition-shadow">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                        <ShoppingBag size={60} className="text-orange-400" />
                    </div>
                    <div className="text-orange-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Active Listings</div>
                    <div className="text-5xl font-black text-white mb-2">{stats.activeListings}</div>
                    <Link href="/dashboard/provider/activities" className="text-slate-400 text-xs font-bold hover:text-white transition-colors flex items-center gap-1 mt-2 group-hover:underline">
                        Manage Listings <ArrowUpRight size={12} />
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-[#0f172a]/80 backdrop-blur-xl p-8 rounded-3xl border border-white/5 flex flex-col h-full shadow-sm">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-black text-white tracking-tight">Recent Bookings</h3>
                        <Link href="/dashboard/provider/bookings" className="text-cyan-400 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors">View All</Link>
                    </div>
                    <div className="flex-1 flex items-center justify-center py-12 border-2 border-dashed border-white/5 rounded-2xl bg-white/5">
                        <p className="text-slate-500 text-sm font-medium">No pending requests.</p>
                    </div>
                </div>

                <div className="bg-[#0f172a]/80 backdrop-blur-xl p-8 rounded-3xl border border-white/5 shadow-sm">
                    <h3 className="text-xl font-black text-white tracking-tight mb-8">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <Link href="/dashboard/provider/scan" className="col-span-2 flex items-center justify-between p-6 bg-teal-500/10 border border-teal-500/20 rounded-2xl hover:bg-teal-500/20 transition-all group cursor-pointer md:hidden">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-teal-500 text-[#050A1B] flex items-center justify-center">
                                    <QrCode size={20} />
                                </div>
                                <div className="text-left">
                                    <div className="text-sm font-black text-white uppercase tracking-wider">Scan Ticket</div>
                                    <div className="text-[10px] text-teal-400 font-bold">Check-in Guest</div>
                                </div>
                            </div>
                            <ArrowUpRight size={16} className="text-teal-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Link>

                        <Link href="/dashboard/provider/activities/new" className="flex flex-col items-center justify-center p-8 bg-white/5 rounded-2xl hover:bg-cyan-500/10 transition-all border border-white/5 hover:border-cyan-500/30 group cursor-pointer h-40">
                            <div className="w-12 h-12 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-4 text-2xl font-black group-hover:scale-110 transition-transform shadow-lg shadow-cyan-500/10 group-hover:shadow-cyan-500/20 ring-1 ring-cyan-500/30">
                                <Plus size={24} />
                            </div>
                            <span className="font-bold text-white text-sm group-hover:text-cyan-400 transition-colors uppercase tracking-wide">Add Activity</span>
                        </Link>
                        <Link href="/dashboard/provider/inventory/new" className="flex flex-col items-center justify-center p-8 bg-white/5 rounded-2xl hover:bg-orange-500/10 transition-all border border-white/5 hover:border-orange-500/30 group cursor-pointer h-40">
                            <div className="w-12 h-12 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center mb-4 text-2xl font-black group-hover:scale-110 transition-transform shadow-lg shadow-orange-500/10 group-hover:shadow-orange-500/20 ring-1 ring-orange-500/30">
                                <Plus size={24} />
                            </div>
                            <span className="font-bold text-white text-sm group-hover:text-orange-400 transition-colors uppercase tracking-wide">Sell Gear</span>
                        </Link>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}

