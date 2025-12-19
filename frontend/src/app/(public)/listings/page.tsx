import Link from 'next/link';
import api, { unwrap, Listing } from '@/lib/api';
import ActivityCard from '@/components/ActivityCard';
import FilterSidebar from '@/components/FilterSidebar';
import { Wind } from 'lucide-react';

export const dynamic = 'force-dynamic'; // Allow Next.js to determine rendering strategy (Dynamic due to searchParams)

async function getListings(searchParams: { [key: string]: string | string[] | undefined }) {
    try {
        // Construct query params for backend
        const params: any = {};

        if (searchParams.sport) params.sport = searchParams.sport;
        if (searchParams.minPrice) params.minPrice = searchParams.minPrice;
        if (searchParams.maxPrice) params.maxPrice = searchParams.maxPrice;
        if (searchParams.difficulty) params.difficulty = searchParams.difficulty;
        if (searchParams.duration) params.duration = searchParams.duration;
        if (searchParams.certification) params.certification = searchParams.certification;

        const res = await api.get('/listings', { params });
        let listings = unwrap<Listing[]>(res.data);
        if (!Array.isArray(listings)) return [];

        return listings;
    } catch (err: any) {
        console.error("Failed to fetch listings:", err);
        return [];
    }
}

export default async function ListingsPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
    const resolvedParams = await searchParams; // Await params in Next.js 15+
    const listings = await getListings(resolvedParams);

    return (
        <main className="bg-[#020617] min-h-screen pt-24 pb-20 font-inter text-slate-200 transition-colors duration-300">
            {/* Page Header */}
            <div className="relative py-20 mb-12 border-b border-white/5 overflow-hidden group">
                <div className="absolute inset-0 bg-[#020617]">
                    <div className="absolute inset-0 bg-[url('/assets/hero-alt.png')] opacity-20 bg-cover bg-center mix-blend-overlay"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent"></div>
                </div>
                <div className="container px-6 relative z-10">
                    <div className="max-w-3xl">
                        <span className="text-cyan-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-4 block flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                            Expeditions
                        </span>
                        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight mb-6 uppercase">
                            Available <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-500">Adventures</span>
                        </h1>
                        <p className="text-xl text-slate-400 font-light max-w-2xl leading-relaxed">
                            Browse verified kitesurfing schools, surf camps, and diving centers across Morocco&apos;s most legendary spots.
                        </p>
                    </div>
                </div>
            </div>

            <div className="container px-6">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Sidebar (Desktop) */}
                    <aside className="w-full lg:w-80 flex-shrink-0">
                        <div className="sticky top-28">
                            <FilterSidebar />
                        </div>
                    </aside>

                    {/* Main Grid */}
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-8 p-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm transition-colors duration-300 shadow-none">
                            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                                <span className="text-cyan-400 mr-2">{listings.length}</span> Experiences
                            </h2>
                            <div className="flex items-center gap-3">
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Sort</span>
                                <select className="text-xs font-bold text-white bg-transparent border-none outline-none cursor-pointer hover:text-cyan-400 transition-colors [&>option]:text-navy-900">
                                    <option>Recommended</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                </select>
                            </div>
                        </div>

                        {listings.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {listings.map((listing: Listing) => (
                                    <div key={listing.id} className="h-[450px]">
                                        <ActivityCard activity={listing} /> {/* ActivityCard might still expect 'activity' prop name but type Listing */}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white/5 rounded-3xl p-16 text-center border border-white/5 shadow-none">
                                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-500">
                                    <Wind size={40} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">No adventures found</h3>
                                <p className="text-slate-400">Try adjusting your filters or search for a different destination.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}

