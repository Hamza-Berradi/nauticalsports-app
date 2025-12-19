import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const categories = [
    { name: 'Kitesurfing', count: '15 offers', icon: '/assets/cat-kite.png', slug: 'kitesurfing', color: 'from-blue-500 to-cyan-500', desc: 'Catch the wind and waves.' },
    { name: 'Surfing', count: '24 offers', icon: '/assets/cat-surf.png', slug: 'surfing', color: 'from-orange-500 to-red-500', desc: 'Find your perfect break.' },
    { name: 'Diving', count: '8 offers', icon: '/assets/cat-dive.png', slug: 'diving', color: 'from-indigo-500 to-purple-500', desc: 'Explore the deep blue.' },
    { name: 'Wingfoil', count: '12 offers', icon: '/assets/cat-kite.png', slug: 'wingfoil', color: 'from-teal-500 to-emerald-500', desc: 'Fly above the water.' },
];

export default function CategoryGrid() {
    return (
        <div className="space-y-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.map((cat, idx) => (
                    <Link key={idx} href={`/listings?sport=${cat.slug}`} className="group relative bg-white dark:bg-navy-800 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-white/5 overflow-hidden">
                        <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${cat.color} opacity-10 rounded-bl-full group-hover:scale-150 transition-transform duration-500`}></div>

                        <div className="relative z-10 flex flex-col items-center text-center">
                            <div className="w-16 h-16 mb-4 relative drop-shadow-xl group-hover:scale-110 transition-transform duration-300">
                                <img src={cat.icon} alt={cat.name} className="w-full h-full object-contain" />
                            </div>

                            <h3 className="text-lg font-black text-navy-900 dark:text-white mb-1">{cat.name}</h3>
                            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-white/5 px-2 py-1 rounded-full group-hover:bg-teal-500 group-hover:text-white transition-colors duration-300">
                                {cat.count}
                            </span>
                            <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                                {cat.desc}
                            </p>
                        </div>

                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <ArrowUpRight size={14} className="text-slate-400 dark:text-slate-600" />
                        </div>
                    </Link>
                ))}
            </div>

            <div className="text-center">
                <Link href="/listings" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors uppercase tracking-widest">
                    View All Sports <ArrowUpRight size={14} />
                </Link>
            </div>
        </div>
    );
}

