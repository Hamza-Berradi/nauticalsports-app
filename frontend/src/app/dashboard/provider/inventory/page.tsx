"use client";
import { useEffect, useState } from 'react';
import api, { unwrap } from '@/lib/api';
import DashboardLayout from '@/components/DashboardLayout';
import Link from 'next/link';
import { Plus, Trash, AlertCircle, ShoppingBag } from 'lucide-react';


export const dynamic = 'force-dynamic';
export default function InventoryPage() {
    const [gear, setGear] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchGear = async () => {
        try {
            const res = await api.get('/gear/provider/my-gear');
            setGear(unwrap(res.data));
        } catch (err: any) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGear();
    }, []);

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this item?')) return;
        try {
            await api.delete(`/gear/${id}`);
            fetchGear();
        } catch (err: any) {
            alert('Failed to delete item');
        }
    };

    return (
        <DashboardLayout role="provider">
            <div className="flex items-center justify-between mb-10">
                <div>
                    <span className="text-cyan-600 dark:text-cyan-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-2 block">Management</span>
                    <h1 className="text-4xl font-black text-navy-900 dark:text-white tracking-tight">Gear Inventory</h1>
                </div>
                <Link href="/dashboard/provider/inventory/new" className="btn bg-cyan-500 hover:bg-cyan-400 text-white px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/20 transition-all">
                    <Plus size={16} /> Add Item
                </Link>
            </div>

            {loading ? (
                <div className="flex items-center justify-center p-20">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-400"></div>
                </div>
            ) : gear.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {gear.map((item: any) => (
                        <div key={item.id} className="bg-white dark:bg-[#0f172a]/80 backdrop-blur-xl rounded-3xl p-6 border border-slate-200 dark:border-white/5 shadow-sm hover:shadow-xl transition-all group relative">
                            <div className="h-48 rounded-2xl bg-slate-100 dark:bg-white/5 mb-6 overflow-hidden relative">
                                <img
                                    src={item.images?.[0] || 'https://via.placeholder.com/400'}
                                    alt={item.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                                    {item.condition}
                                </div>
                            </div>
                            <h3 className="text-xl font-black text-navy-900 dark:text-white mb-2">{item.title}</h3>
                            <div className="flex items-end justify-between">
                                <span className="text-2xl font-black text-cyan-600 dark:text-cyan-400">€{item.price}</span>
                                <button
                                    onClick={() => handleDelete(item.id)}
                                    className="text-red-400 hover:text-red-500 p-2 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
                                >
                                    <Trash size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-slate-50 dark:bg-white/5 rounded-3xl border border-dashed border-slate-200 dark:border-white/10">
                    <ShoppingBag className="mx-auto text-slate-300 dark:text-slate-600 mb-4" size={48} />
                    <h3 className="text-lg font-bold text-navy-900 dark:text-white">No Gear Listed</h3>
                    <p className="text-slate-500 text-sm mb-6">Start selling your used or new equipment.</p>
                    <Link href="/dashboard/provider/inventory/new" className="text-cyan-600 dark:text-cyan-400 font-bold uppercase tracking-widest text-xs hover:underline">
                        Create first listing
                    </Link>
                </div>
            )}
        </DashboardLayout>
    );
}

