import Link from 'next/link';
import api, { unwrap } from '@/lib/api';
import { MapPin, ArrowRight, Wind } from 'lucide-react';

export const dynamic = 'force-dynamic';

async function getDestinations() {
    try {
        const res = await api.get('/destinations');
        return unwrap<any[]>(res.data);
    } catch (err: any) {
        console.error("Failed to fetch destinations:", err);
        return [];
    }
}

export default async function DestinationsPage() {
    const destinations = await getDestinations();

    return (
        <div className="bg-slate-50 dark:bg-[#020617] min-h-screen pt-24 pb-20 font-inter transition-colors duration-300">
            {/* Header */}
            <div className="container px-4 mb-16 text-center">
                <span className="text-cyan-600 dark:text-cyan-400 font-bold uppercase tracking-widest text-xs mb-3 block">Discover Morocco</span>
                <h1 className="text-5xl md:text-7xl font-black text-navy-900 dark:text-white mb-6 tracking-tight">
                    Explore Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600 dark:to-blue-400">Coastline</span>
                </h1>
                <p className="text-xl text-slate-500 dark:text-slate-400 font-light max-w-2xl mx-auto">
                    From the windy lagoons of the south to the world-famous point breaks of the north.
                </p>
            </div>

            <div className="container px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Primary Grid */}
                    {destinations.map((dest: any, idx: number) => (
                        <Link
                            href={`/destinations/${dest.id}`} // Should ideally use slug
                            key={dest.id}
                            className={`group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 h-[400px] ${idx === 0 ? 'md:col-span-2' : ''}`}
                        >
                            <img
                                src={dest.coverImage || `https://images.unsplash.com/photo-${idx % 2 === 0 ? '1540206351-d6465b3ac5c1' : '1473625247510-8ceb1760943f'}`}
                                alt={dest.name}
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

                            <div className="absolute bottom-0 left-0 p-8 w-full">
                                <div className="flex justify-between items-end">
                                    <div>
                                        <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider text-xs mb-2">
                                            <MapPin size={14} /> {dest.region}
                                        </div>
                                        <h3 className={`font-black text-white mb-2 leading-none ${idx === 0 ? 'text-5xl' : 'text-3xl'}`}>
                                            {dest.name}
                                        </h3>
                                        {idx === 0 && (
                                            <p className="text-slate-300 max-w-md line-clamp-2 mb-4 hidden md:block">
                                                The undisputed capital of kitesurfing. Endless lagoons, constant wind, and desert vibes.
                                            </p>
                                        )}
                                    </div>
                                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center text-white group-hover:bg-cyan-500 group-hover:border-cyan-500 transition-all duration-300">
                                        <ArrowRight size={20} className="-rotate-45 group-hover:rotate-0 transition-transform" />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}

                    {/* Placeholder for "Coming Soon" */}
                    <div className="bg-navy-900 dark:bg-[#0f172a] rounded-3xl p-8 flex flex-col justify-center items-center text-center text-white border border-transparent dark:border-white/10">
                        <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-6">
                            <Wind size={32} className="text-cyan-400" />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">More Spots Coming Soon</h3>
                        <p className="text-slate-400 text-sm mb-6">We are constantly scouting new locations across the coast.</p>
                        <button className="text-xs font-bold uppercase tracking-widest text-cyan-400 hover:text-white transition-colors">Suggest a Spot</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

