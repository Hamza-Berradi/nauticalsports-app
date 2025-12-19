"use client";
import { useEffect, useState } from 'react';
import api, { unwrap } from '@/lib/api';
import DashboardLayout from '@/components/DashboardLayout';
import Link from 'next/link';
import { Users, Anchor, Calendar, FileText, CheckCircle, XCircle, TrendingUp, Loader2 } from 'lucide-react';


export const dynamic = 'force-dynamic';
interface AdminStats {
    totalUsers: number;
    totalActivities: number;
    totalBookings: number;
    bookingsGrowth: string | number;
    pendingApprovals: number;
}

interface PendingUser {
    id: string;
    name: string | null;
    email: string;
    role: string;
    providerProfile?: {
        companyName: string | null;
    };
}

export default function AdminDashboardPage() {
    const [stats, setStats] = useState<AdminStats | null>(null);
    const [pendingApprovals, setPendingApprovals] = useState<PendingUser[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch stats
                const statsData = await api.get('/analytics/admin').then(res => unwrap<AdminStats>(res));
                setStats(statsData);

                // Fetch pending approvals (providers who are not approved)
                // Assuming UsersController has a way to filter, or we use a specific endpoint
                // For MVP reuse the existing users endpoint if it supports filtering
                const usersData = await api.get('/users?role=provider&approved=false').then(res => unwrap<PendingUser[]>(res));
                setPendingApprovals(usersData);
            } catch (err: any) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleApprove = async (id: string) => {
        try {
            await api.put(`/users/${id}`, { providerProfile: { update: { isApproved: true } } });
            // Refresh
            const usersData = await api.get('/users?role=provider&approved=false').then(res => unwrap<PendingUser[]>(res));
            setPendingApprovals(usersData);
        } catch (e: any) {
            console.error(e);
        }
    };

    const handleReject = async (id: string) => {
        // Logic to reject (e.g. delete or flag)
        if (!confirm("Rejecting and removing this user?")) return;
        try {
            await api.delete(`/users/${id}`);
            const usersData = await api.get('/users?role=provider&approved=false').then(res => unwrap<PendingUser[]>(res));
            setPendingApprovals(usersData);
        } catch (e: any) { console.error(e); }
    };

    if (loading) return (
        <DashboardLayout role="admin">
            <div className="flex h-96 items-center justify-center">
                <Loader2 className="animate-spin text-cyan-500" size={48} />
            </div>
        </DashboardLayout>
    );

    return (
        <DashboardLayout role="admin">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                <div>
                    <span className="text-cyan-600 dark:text-cyan-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-2 block">Admin Console</span>
                    <h1 className="text-4xl font-black text-navy-900 dark:text-white tracking-tight">System Status</h1>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider hidden md:block">Server Health:</span>
                    <span className="bg-green-100 text-green-600 border border-green-200 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-green-400 animate-pulse"></span> Operational
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                <div className="bg-white dark:bg-[#0f172a]/80 backdrop-blur-xl p-6 rounded-3xl border border-slate-200 dark:border-white/5 relative overflow-hidden group shadow-sm">
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Users size={50} className="text-cyan-600 dark:text-cyan-400" />
                    </div>
                    <div className="text-cyan-600 dark:text-cyan-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Total Users</div>
                    <div className="text-4xl font-black text-navy-900 dark:text-white mb-2">{stats?.totalUsers || 0}</div>
                    <div className="text-slate-500 dark:text-slate-400 text-[10px] font-bold">across all roles</div>
                </div>

                <div className="bg-white dark:bg-[#0f172a]/80 backdrop-blur-xl p-6 rounded-3xl border border-slate-200 dark:border-white/5 relative overflow-hidden group shadow-sm">
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Anchor size={50} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Activities</div>
                    <div className="text-4xl font-black text-navy-900 dark:text-white mb-2">{stats?.totalActivities || 0}</div>
                    <div className="text-slate-500 dark:text-slate-400 text-[10px] font-bold">live on platform</div>
                </div>

                <div className="bg-white dark:bg-[#0f172a]/80 backdrop-blur-xl p-6 rounded-3xl border border-slate-200 dark:border-white/5 relative overflow-hidden group shadow-sm">
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Calendar size={50} className="text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="text-purple-600 dark:text-purple-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Bookings</div>
                    <div className="text-4xl font-black text-navy-900 dark:text-white mb-2">{stats?.totalBookings || 0}</div>
                    <div className="text-green-600 dark:text-green-400 text-[10px] font-bold flex items-center gap-1"><TrendingUp size={10} /> +{stats?.bookingsGrowth || '0'}%</div>
                </div>

                <div className="bg-orange-50 dark:bg-orange-500/10 backdrop-blur-xl p-6 rounded-3xl border border-orange-200 dark:border-orange-500/20 relative overflow-hidden group shadow-sm">
                    <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                        <FileText size={50} className="text-orange-600 dark:text-orange-400" />
                    </div>
                    <div className="text-orange-600 dark:text-orange-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Approval Queue</div>
                    <div className="text-4xl font-black text-orange-600 dark:text-orange-500 mb-2">{stats?.pendingApprovals || 0}</div>
                    <div className="text-orange-600/60 dark:text-orange-400/60 text-[10px] font-bold">Needs Attention</div>
                </div>
            </div>

            <div className="bg-white dark:bg-[#0f172a]/80 backdrop-blur-xl rounded-3xl border border-slate-200 dark:border-white/5 overflow-hidden shadow-sm">
                <div className="p-8 border-b border-slate-200 dark:border-white/5 flex justify-between items-center bg-slate-50 dark:bg-white/5">
                    <h3 className="text-xl font-bold text-navy-900 dark:text-white tracking-tight flex items-center gap-2"><FileText className="text-orange-600 dark:text-orange-400" size={20} /> Pending Approvals</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-100 dark:bg-[#020617]/50 text-slate-500 uppercase font-black text-[10px] tracking-widest">
                            <tr>
                                <th className="px-8 py-5">User / Company</th>
                                <th className="px-6 py-5">Type</th>
                                <th className="px-6 py-5">Email</th>
                                <th className="px-8 py-5 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                            {pendingApprovals.length === 0 ? (
                                <tr><td colSpan={4} className="px-8 py-6 text-center text-slate-500">No pending approvals.</td></tr>
                            ) : pendingApprovals.map((u: PendingUser) => (
                                <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                                    <td className="px-8 py-6">
                                        <span className="block font-bold text-navy-900 dark:text-white text-base mb-1">{u.name || 'Unknown'}</span>
                                        <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1"><Users size={12} /> {u.providerProfile?.companyName || 'No Company'}</span>
                                    </td>
                                    <td className="px-6 py-6"><span className="bg-orange-100 text-orange-600 border border-orange-200 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-500/20 px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider">{u.role}</span></td>
                                    <td className="px-6 py-6 text-slate-500 dark:text-slate-400 text-xs font-mono">{u.email}</td>
                                    <td className="px-8 py-6 text-right space-x-3">
                                        <button onClick={() => handleApprove(u.id)} className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 transition-colors p-2 bg-green-100 dark:bg-green-500/10 rounded-lg hover:bg-green-200 dark:hover:bg-green-500/20"><CheckCircle size={18} /></button>
                                        <button onClick={() => handleReject(u.id)} className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors p-2 bg-red-100 dark:bg-red-500/10 rounded-lg hover:bg-red-200 dark:hover:bg-red-500/20"><XCircle size={18} /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </DashboardLayout>
    );
}

