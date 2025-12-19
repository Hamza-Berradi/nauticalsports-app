"use client";
import { useState } from 'react';
import api from '@/lib/api';
import DashboardLayout from '@/components/DashboardLayout';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Upload, Loader2, Check } from 'lucide-react';
import Link from 'next/link';


export const dynamic = 'force-dynamic';
export default function NewGearPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        price: '',
        condition: 'new',
        description: '',
        images: [] as string[],
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const token = localStorage.getItem('strapi_jwt');

        try {
            await api.post('/gear', {
                ...formData,
                price: parseFloat(formData.price),
                images: formData.images.length > 0 ? formData.images : ['https://via.placeholder.com/400']
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            router.push('/dashboard/provider/inventory');
        } catch (err: any) {
            console.error(err);
            alert('Failed to list item');
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout role="provider">
            <div className="max-w-4xl mx-auto">
                <Link href="/dashboard/provider/inventory" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-cyan-600 mb-8 uppercase tracking-wider transition-colors">
                    <ChevronLeft size={16} /> Back to Inventory
                </Link>

                <div className="bg-white dark:bg-[#0f172a]/80 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-slate-200 dark:border-white/5 shadow-xl">
                    <h1 className="text-3xl font-black text-navy-900 dark:text-white tracking-tight mb-2">Sell Equipment</h1>
                    <p className="text-slate-500 mb-8">List your new or used gear on the marketplace.</p>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Item Title</label>
                            <input
                                type="text"
                                required
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 font-bold text-navy-900 dark:text-white outline-none focus:border-cyan-500 transition-colors"
                                placeholder="e.g. North Reach 12m Kite"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Price (EUR)</label>
                                <input
                                    type="number"
                                    required
                                    min="0"
                                    value={formData.price}
                                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                                    className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 font-bold text-navy-900 dark:text-white outline-none focus:border-cyan-500 transition-colors"
                                    placeholder="0.00"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Condition</label>
                                <select
                                    value={formData.condition}
                                    onChange={e => setFormData({ ...formData, condition: e.target.value })}
                                    className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 font-bold text-navy-900 dark:text-white outline-none focus:border-cyan-500 transition-colors"
                                >
                                    <option value="new">Brand New</option>
                                    <option value="used">Used (Good)</option>
                                    <option value="damaged">Repairable</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Description</label>
                            <textarea
                                rows={4}
                                required
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 font-medium text-navy-900 dark:text-white outline-none focus:border-cyan-500 transition-colors resize-none"
                                placeholder="Describe the condition, usage history, and key features..."
                            ></textarea>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Image URL</label>
                            <div className="flex gap-2">
                                <input
                                    type="url"
                                    value={formData.images[0] || ''}
                                    onChange={e => setFormData({ ...formData, images: [e.target.value] })}
                                    className="flex-1 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 font-medium text-navy-900 dark:text-white outline-none focus:border-cyan-500 transition-colors"
                                    placeholder="https://..."
                                />
                                <button type="button" className="bg-slate-100 dark:bg-white/5 text-slate-500 px-4 rounded-xl hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
                                    <Upload size={20} />
                                </button>
                            </div>
                            <p className="text-[10px] text-slate-400 mt-2">Use Unsplash or direct image links for now.</p>
                        </div>

                        <div className="pt-4 flex justify-end">
                            <button
                                type="submit"
                                disabled={loading}
                                className="btn bg-cyan-500 hover:bg-cyan-400 text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs shadow-lg shadow-cyan-500/20 transition-all hover:scale-105 disabled:opacity-70 disabled:scale-100 flex items-center gap-2"
                            >
                                {loading ? <Loader2 className="animate-spin" size={18} /> : <Check size={18} />}
                                List Item
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </DashboardLayout>
    );
}

