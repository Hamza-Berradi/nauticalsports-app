"use client";
import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import Link from 'next/link';
import { Plus, Search, Wind, Anchor, MoreVertical, Edit, Trash2, Eye } from 'lucide-react';
import api, { unwrap } from '@/lib/api';

export default function ProviderActivitiesPage() {
    const [activities, setActivities] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // In a real scenario, we'd fetch specific provider activities.
        // For MVP demo, we mock or fetch all and filter client side if endpoint isn't ready.
        // Assuming /activities endpoint exists.
        const fetchActivities = async () => {
            try {
                const res = await api.get('/activities');
                // data = unwrap(res.data);
                // setActivities(data);
                // Mocking data for visual verification as backend might be empty for this provider
                setActivities([
                    { id: 1, title: 'Kitesurf Begginer Course', status: 'Active', price: 450, bookings: 12, rating: 4.8, image: '/assets/cat-kite.png' },
                    { id: 2, title: 'Sunset Catamaran Sailing', status: 'Draft', price: 1200, bookings: 0, rating: 0, image: '/assets/cat-dive.png' },
                ]);
            } catch (err: any) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchActivities();
    }, []);

    return (
        <DashboardLayout role="provider">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <div>
                    <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight uppercase">My Expeditions</h1>
                    <p className="text-slate-400 mt-2 font-medium">Manage your active listings and draft experiences.</p>
                </div>
                <Link
                    href="/dashboard/provider/activities/new"
                    className="inline-flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-[#050A1B] text-sm font-bold uppercase tracking-widest px-6 py-4 rounded-xl shadow-lg shadow-cyan-500/20 transition-all transform hover:-translate-y-1"
                >
                    <Plus size={18} /> New Adventure
                </Link>
            </div>

            {/* Stats/Filters Bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-[#0f172a]/80 backdrop-blur-xl p-6 rounded-2xl border border-white/5 flex items-center justify-between shadow-sm">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Total Active</p>
                        <p className="text-3xl font-black text-white mt-1">12</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-500">
                        <Anchor size={20} />
                    </div>
                </div>
                <div className="bg-[#0f172a]/80 backdrop-blur-xl p-6 rounded-2xl border border-white/5 flex items-center justify-between shadow-sm">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Total Bookings</p>
                        <p className="text-3xl font-black text-white mt-1">148</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                        <Wind size={20} />
                    </div>
                </div>
            </div>

            {/* List */}
            <div className="bg-[#0f172a]/80 backdrop-blur-xl rounded-3xl border border-white/5 overflow-hidden shadow-sm">
                {/* Toolbar */}
                <div className="p-6 border-b border-white/5 flex items-center gap-4">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search your activities..."
                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm font-bold text-white outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-600"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white/5 text-[10px] font-bold uppercase tracking-widest text-slate-400 border-b border-white/5">
                                <th className="px-6 py-4">Expedition</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Price</th>
                                <th className="px-6 py-4">Performance</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {activities.map((activity) => (
                                <tr key={activity.id} className="group hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-lg bg-white/10 overflow-hidden relative">
                                                {/* Image Placeholder */}
                                                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20"></div>
                                            </div>
                                            <span className="font-bold text-white text-sm">{activity.title}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${activity.status === 'Active'
                                            ? 'bg-green-500/10 text-green-500'
                                            : 'bg-slate-500/10 text-slate-500'
                                            }`}>
                                            {activity.status === 'Active' && <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2 animate-pulse"></span>}
                                            {activity.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-bold text-white">
                                        {activity.price} MAD
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                                            <span>{activity.bookings} bookings</span>
                                            <span className="w-1 h-1 rounded-full bg-slate-500"></span>
                                            <span className="flex items-center gap-1 text-orange-400"><span className="text-lg">★</span> {activity.rating}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-cyan-400 transition-colors">
                                                <Edit size={16} />
                                            </button>
                                            <button className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-red-500 transition-colors">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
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

