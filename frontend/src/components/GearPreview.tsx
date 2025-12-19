"use client";
import Link from 'next/link';
import { ShieldCheck, ArrowRight, Tag } from 'lucide-react';

const mockGear = [
    { id: 1, title: 'Duotone Evo SLS', type: 'Kites', price: '8,500', image: '/assets/cat-kite.png', condition: 'Like New', verified: true },
    { id: 2, title: 'Fanatic Sky Wing', type: 'Boards', price: '6,200', image: '/assets/cat-surf.png', condition: 'Good', verified: true },
    { id: 3, title: 'O\'Neill Psycho Tech', type: 'Wetsuits', price: '1,800', image: '/assets/cat-dive.png', condition: 'New', verified: false },
    { id: 4, title: 'North Orbit 2024', type: 'Kites', price: '9,100', image: '/assets/cat-kite.png', condition: 'Like New', verified: true },
];

export default function GearPreview() {
    return (
        <section className="py-24 bg-slate-50 dark:bg-[#020617] border-t border-slate-200 dark:border-white/5">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-[10px] font-black uppercase tracking-widest mb-3 border border-purple-200 dark:border-purple-500/20">
                            <Tag size={12} /> The Locker
                        </span>
                        <h2 className="text-3xl md:text-5xl font-black text-navy-900 dark:text-white mb-4">Latest Drops</h2>
                        <p className="text-slate-500 dark:text-slate-400 max-w-xl">
                            Verified pre-owned gear from our community. Inspect, buy, and get back on the water.
                        </p>
                    </div>

                    <div className="flex gap-2">
                        {['Kites', 'Boards', 'Wetsuits'].map((cat) => (
                            <Link key={cat} href={`/marketplace?category=${cat}`} className="px-4 py-2 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-full text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
                                {cat}
                            </Link>
                        ))}
                        <Link href="/marketplace" className="px-4 py-2 bg-purple-600 text-white rounded-full text-xs font-bold hover:bg-purple-500 transition-colors flex items-center gap-1 shadow-lg shadow-purple-500/20">
                            Shop All <ArrowRight size={12} />
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {mockGear.map((item) => (
                        <div key={item.id} className="group bg-white dark:bg-navy-800 rounded-2xl overflow-hidden border border-slate-100 dark:border-white/5 hover:shadow-xl transition-all duration-300">
                            <div className="h-48 overflow-hidden relative bg-slate-100 dark:bg-navy-950 flex items-center justify-center p-6">
                                <img src={item.image} alt={item.title} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                                {item.verified && (
                                    <div className="absolute top-3 left-3 bg-green-500 text-white text-[9px] font-black uppercase px-2 py-1 rounded flex items-center gap-1 shadow-sm">
                                        <ShieldCheck size={10} /> Verified
                                    </div>
                                )}
                                <div className={`absolute top-3 right-3 text-[9px] font-bold uppercase px-2 py-1 rounded bg-white/10 dark:bg-black/20 backdrop-blur text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10`}>
                                    {item.condition}
                                </div>
                            </div>

                            <div className="p-5">
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{item.type}</div>
                                <h3 className="font-bold text-navy-900 dark:text-white mb-3 line-clamp-1">{item.title}</h3>
                                <div className="flex justify-between items-center">
                                    <span className="font-black text-purple-600 dark:text-purple-400">{item.price} MAD</span>
                                    <button className="text-xs font-bold text-slate-500 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white transition-colors">View</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
