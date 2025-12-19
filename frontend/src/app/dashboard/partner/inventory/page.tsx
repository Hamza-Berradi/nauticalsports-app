"use client";
import DashboardLayout from '@/components/DashboardLayout';
import Link from 'next/link';
import { Package, Plus } from 'lucide-react';


export const dynamic = 'force-dynamic';
export default function PartnerInventoryPage() {
    // Mock inventory
    const inventory = [
        { id: 1, name: 'Duotone Evo SLS 2024', category: 'Kites', price: 14500, stock: 2, status: 'In Stock' },
        { id: 2, name: 'North Orbit 12m', category: 'Kites', price: 12000, stock: 0, status: 'Out of Stock' },
        { id: 3, name: 'Mystic Majestic Harness', category: 'Accessories', price: 3500, stock: 5, status: 'In Stock' },
    ];

    return (
        <DashboardLayout role="partner">
            <div className="flex items-end justify-between mb-10">
                <div>
                    <span className="text-cyan-600 dark:text-cyan-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-2 block">Store Management</span>
                    <h1 className="text-4xl font-black text-navy-900 dark:text-white tracking-tight">Inventory</h1>
                </div>
                <Link href="/dashboard/partner/inventory/new" className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2">
                    <Plus size={18} /> Add Product
                </Link>
            </div>

            <div className="bg-white dark:bg-[#0f172a]/80 backdrop-blur-xl rounded-3xl border border-slate-200 dark:border-white/5 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-100 dark:bg-[#020617]/50 text-slate-500 uppercase font-black text-[10px] tracking-widest">
                            <tr>
                                <th className="px-8 py-5">Product Name</th>
                                <th className="px-6 py-5">Category</th>
                                <th className="px-6 py-5">Price (MRU)</th>
                                <th className="px-6 py-5">Stock</th>
                                <th className="px-6 py-5">Status</th>
                                <th className="px-8 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                            {inventory.map(item => (
                                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                                    <td className="px-8 py-6">
                                        <span className="block font-bold text-navy-900 dark:text-white text-base mb-1">{item.name}</span>
                                        <span className="text-xs text-slate-500 dark:text-slate-400">ID: #{item.id}</span>
                                    </td>
                                    <td className="px-6 py-6">
                                        <span className="bg-slate-100 text-slate-600 border border-slate-200 dark:bg-white/5 dark:text-slate-300 dark:border-white/10 px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider">
                                            {item.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-6 font-mono text-navy-900 dark:text-white font-bold">
                                        {item.price.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-6 font-mono text-slate-500 dark:text-slate-400">
                                        {item.stock}
                                    </td>
                                    <td className="px-6 py-6">
                                        <span className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider border ${item.status === 'In Stock'
                                                ? 'bg-green-100 text-green-600 border-green-200 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20'
                                                : 'bg-red-100 text-red-600 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20'
                                            }`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <button className="text-cyan-600 dark:text-cyan-400 font-bold text-xs uppercase tracking-wider hover:underline">Edit</button>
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
