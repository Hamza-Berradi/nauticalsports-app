import Link from 'next/link';
import api, { unwrap } from '@/lib/api';
import { ArrowLeft, MessageCircle, ShieldCheck, AlertCircle } from 'lucide-react';

export const dynamic = 'force-dynamic';

async function getGearItem(id: string): Promise<any> {
    try {
        const res = await api.get(`/gear/${id}`);
        return unwrap(res.data);
    } catch (err: any) {
        return null;
    }
}

export default async function GearDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const item = await getGearItem(id);

    if (!item) return <div className="p-12 text-center text-white">Item not found</div>;

    return (
        <div className="bg-[#020617] min-h-screen pt-24 pb-20 font-inter transition-colors duration-300">
            <div className="container px-4">
                <Link href="/marketplace" className="inline-flex items-center gap-2 text-slate-400 hover:text-white font-bold text-sm mb-8 transition-colors">
                    <ArrowLeft size={16} /> Back to Market
                </Link>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Image Gallery */}
                    <div className="space-y-4">
                        <div className="aspect-square bg-[#0f172a] rounded-3xl overflow-hidden shadow-none border border-white/5 relative">
                            {item.images && item.images.length > 0 ? (
                                <img src={item.images[0]} alt={item.title} className="w-full h-full object-contain p-4 mix-blend-multiply" />
                            ) : (
                                <div className="w-full h-full bg-white/5 flex items-center justify-center text-slate-600">No Image</div>
                            )}
                            <span className="absolute top-4 left-4 bg-navy-900 text-white px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide shadow-lg">
                                {item.condition}
                            </span>
                        </div>
                        {/* Thumbnails would go here */}
                    </div>

                    {/* Details */}
                    <div>
                        <div className="bg-[#0f172a] rounded-3xl p-8 border border-white/5 shadow-none transition-colors duration-300">
                            <span className="text-cyan-400 font-bold uppercase tracking-widest text-xs mb-2 block">
                                Listed by Verified Seller
                            </span>
                            <h1 className="text-3xl font-black text-white mb-4">{item.title}</h1>
                            <div className="text-4xl font-black text-orange-400 mb-8">{item.price} MAD</div>

                            {/* Expert Gear Specs */}
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Condition Rating</span>
                                    <span className="text-lg font-black text-white flex items-center gap-2">
                                        8.5/10 <span className="text-xs font-bold text-green-500 bg-green-500/10 px-2 py-0.5 rounded">Excellent</span>
                                    </span>
                                </div>
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Model Year</span>
                                    <span className="text-lg font-black text-white">2024</span>
                                </div>
                            </div>

                            <div className="space-y-6 mb-8">
                                <div className="flex gap-4">
                                    <button className="flex-1 btn bg-white text-navy-900 hover:bg-cyan-400 py-4 text-lg shadow-lg font-bold transition-all">
                                        Contact Seller
                                    </button>
                                    <button className="btn btn-outline border-white/10 text-white hover:bg-white/5 p-4 transition-colors">
                                        <MessageCircle />
                                    </button>
                                </div>
                                <p className="text-slate-400 leading-relaxed text-sm">
                                    {item.description || 'No description provided by seller.'}
                                </p>
                            </div>

                            <hr className="border-white/5 mb-8" />

                            <div className="bg-white/5 rounded-xl p-4 border border-white/5 transition-colors">
                                <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                                    <ShieldCheck size={18} className="text-green-400" /> Buyer Protection
                                </h4>
                                <ul className="space-y-2 text-xs text-slate-400">
                                    <li className="flex items-start gap-2">
                                        <AlertCircle size={14} className="mt-0.5" />
                                        Don&apos;t send payment outside the platform.
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <AlertCircle size={14} className="mt-0.5" />
                                        Meet in a public place for local pickup.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
