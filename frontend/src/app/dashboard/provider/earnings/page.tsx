"use client";
import { useEffect, useState } from 'react';
import api, { unwrap } from '@/lib/api';
import DashboardLayout from '@/components/DashboardLayout';
import { TrendingUp, DollarSign, Calendar, ArrowUpRight } from 'lucide-react';


export const dynamic = 'force-dynamic';
export default function EarningsPage() {
    const [stats, setStats] = useState({ bookings: 0, revenue: 0, activeListings: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/bookings/stats/provider');
                setStats(unwrap(res.data));
            } catch (err: any) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return (
        <DashboardLayout role="provider">
            <div className="flex items-center justify-center h-[calc(100vh-100px)]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
            </div>
        </DashboardLayout>
    );

    return (
        <DashboardLayout role="provider">
            <div className="mb-10">
                <span className="text-green-600 dark:text-green-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-2 block">Finance</span>
                <h1 className="text-4xl font-black text-navy-900 dark:text-white tracking-tight">Earnings & Payouts</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl p-8 text-white shadow-xl shadow-green-500/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-20">
                        <DollarSign size={80} />
                    </div>
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 opacity-80">Total Revenue</div>
                    <div className="text-5xl font-black mb-2">€{stats.revenue}</div>
                    <div className="text-xs font-bold opacity-80 flex items-center gap-2">
                        <span className="bg-white/20 px-2 py-0.5 rounded flex items-center gap-1">+24%</span> vs last month
                    </div>
                </div>

                <div className="bg-white dark:bg-[#0f172a]/80 backdrop-blur-xl rounded-3xl p-8 border border-slate-200 dark:border-white/5 shadow-sm">
                    <div className="text-slate-500 dark:text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Pending Payout</div>
                    <div className="text-5xl font-black text-navy-900 dark:text-white mb-2">€{stats.revenue > 0 ? (stats.revenue * 0.9).toFixed(2) : '0'}</div>
                    <div className="text-xs font-bold text-slate-400">Processing next Tuesday</div>
                </div>

                <div className="bg-white dark:bg-[#0f172a]/80 backdrop-blur-xl rounded-3xl p-8 border border-slate-200 dark:border-white/5 shadow-sm">
                    <div className="text-slate-500 dark:text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Commission Paid</div>
                    <div className="text-5xl font-black text-navy-900 dark:text-white mb-2">€{stats.revenue > 0 ? (stats.revenue * 0.1).toFixed(2) : '0'}</div>
                    <div className="text-xs font-bold text-slate-400">10% Platform Fee</div>
                </div>
            </div>

            <div className="bg-white dark:bg-[#0f172a]/80 backdrop-blur-xl rounded-3xl p-8 border border-slate-200 dark:border-white/5">
                <div className="flex justify-between items-center mb-8">
                    <h3 className="text-xl font-black text-navy-900 dark:text-white tracking-tight">Recent Transactions</h3>
                    <button className="text-green-600 dark:text-green-400 text-xs font-bold uppercase tracking-widest hover:underline">Download CSV</button>
                </div>

                {stats.bookings > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-white/5">
                                    <th className="pb-4 pl-4">Booking ID</th>
                                    <th className="pb-4">Date</th>
                                    <th className="pb-4">Amount</th>
                                    <th className="pb-4">Fee</th>
                                    <th className="pb-4">Net</th>
                                    <th className="pb-4 text-right pr-4">Status</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm font-bold text-navy-900 dark:text-white">
                                {/* Mock rows based on stats count since we don't have transaction api yet */}
                                {[...Array(Math.min(5, stats.bookings))].map((_, i) => (
                                    <tr key={i} className="border-b border-slate-50 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                                        <td className="py-4 pl-4 font-mono text-xs text-slate-500">#{Math.random().toString(36).substr(2, 9).toUpperCase()}</td>
                                        <td className="py-4 text-slate-500">{new Date().toLocaleDateString()}</td>
                                        <td className="py-4">€{(stats.revenue / (stats.bookings || 1)).toFixed(2)}</td>
                                        <td className="py-4 text-red-400">-€{((stats.revenue / (stats.bookings || 1)) * 0.1).toFixed(2)}</td>
                                        <td className="py-4 text-green-600 dark:text-green-400 font-black">+€{((stats.revenue / (stats.bookings || 1)) * 0.9).toFixed(2)}</td>
                                        <td className="py-4 text-right pr-4">
                                            <span className="bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400 px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider">Paid</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="text-center py-12 border-2 border-dashed border-slate-200 dark:border-white/5 rounded-2xl bg-slate-50 dark:bg-white/5">
                        <p className="text-slate-500 font-medium text-sm">No transactions yet.</p>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}

