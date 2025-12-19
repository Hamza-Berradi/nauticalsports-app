"use client";
import DashboardLayout from '@/components/DashboardLayout';
import { Package, Truck, CheckCircle, Clock } from 'lucide-react';


export const dynamic = 'force-dynamic';
export default function PartnerOrdersPage() {
    // Mock orders
    const orders = [
        { id: 'ORD-7829', customer: 'Amine T.', items: 'North Orbit 12m', total: 12000, date: 'Oct 24, 2024', status: 'Pending' },
        { id: 'ORD-7830', customer: 'Sarah M.', items: 'Mystic Harness', total: 3500, date: 'Oct 23, 2024', status: 'Shipped' },
        { id: 'ORD-7831', customer: 'Karim B.', items: 'Duotone Evo SLS', total: 14500, date: 'Oct 22, 2024', status: 'Delivered' },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Pending': return 'bg-orange-100 text-orange-600 border-orange-200 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-500/20';
            case 'Shipped': return 'bg-blue-100 text-blue-600 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20';
            case 'Delivered': return 'bg-green-100 text-green-600 border-green-200 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20';
            default: return 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-500/10 dark:text-slate-400 dark:border-slate-500/20';
        }
    };

    return (
        <DashboardLayout role="partner">
            <div className="flex items-end justify-between mb-10">
                <div>
                    <span className="text-cyan-600 dark:text-cyan-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-2 block">Sales Management</span>
                    <h1 className="text-4xl font-black text-navy-900 dark:text-white tracking-tight">Orders</h1>
                </div>
            </div>

            <div className="bg-white dark:bg-[#0f172a]/80 backdrop-blur-xl rounded-3xl border border-slate-200 dark:border-white/5 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-100 dark:bg-[#020617]/50 text-slate-500 uppercase font-black text-[10px] tracking-widest">
                            <tr>
                                <th className="px-8 py-5">Order ID</th>
                                <th className="px-6 py-5">Customer</th>
                                <th className="px-6 py-5">Items</th>
                                <th className="px-6 py-5">Total (MRU)</th>
                                <th className="px-6 py-5">Date</th>
                                <th className="px-6 py-5">Status</th>
                                <th className="px-8 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                            {orders.map(order => (
                                <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                                    <td className="px-8 py-6 font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                                        {order.id}
                                    </td>
                                    <td className="px-6 py-6 font-bold text-navy-900 dark:text-white">
                                        {order.customer}
                                    </td>
                                    <td className="px-6 py-6 text-slate-600 dark:text-slate-300">
                                        {order.items}
                                    </td>
                                    <td className="px-6 py-6 font-mono font-bold text-navy-900 dark:text-white">
                                        {order.total.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-6 text-slate-500 dark:text-slate-400 text-xs">
                                        {order.date}
                                    </td>
                                    <td className="px-6 py-6">
                                        <span className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider border flex items-center gap-1 w-fit ${getStatusColor(order.status)}`}>
                                            {order.status === 'Pending' && <Clock size={10} />}
                                            {order.status === 'Shipped' && <Truck size={10} />}
                                            {order.status === 'Delivered' && <CheckCircle size={10} />}
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <button className="text-cyan-600 dark:text-cyan-400 font-bold text-xs uppercase tracking-wider hover:underline">Manage</button>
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
