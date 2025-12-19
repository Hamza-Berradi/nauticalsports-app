import Link from 'next/link';
import api, { unwrap } from '@/lib/api';
import GearCard from '@/components/GearCard';
import MarketplaceSidebar from '@/components/MarketplaceSidebar';
import { ShoppingBag } from 'lucide-react';

export const dynamic = 'force-dynamic';

async function getGearItems(query: string = '') {
    try {
        const res = await api.get(`/gear?${query}`);
        return unwrap<any[]>(res.data);
    } catch (err: any) {
        return [];
    }
}

export default async function MarketplacePage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
    const resolvedSearchParams = await searchParams;
    const params = new URLSearchParams();

    // Safely populate URLSearchParams
    Object.entries(resolvedSearchParams || {}).forEach(([key, value]) => {
        if (typeof value === 'string') params.append(key, value);
    });

    const queryString = params.toString();
    const gearItems = await getGearItems(queryString);

    return (
        <main className="bg-[#020617] min-h-screen pt-24 pb-20 font-inter transition-colors duration-300">
            {/* Page Header */}
            <div className="bg-[#0f172a] text-white py-16 mb-12 relative overflow-hidden border-b border-white/5">
                <div className="absolute inset-0 bg-blue-900/20 pattern-grid-lg opacity-10"></div>
                <div className="container px-4 relative z-10 text-center">
                    <span className="text-orange-500 font-bold uppercase tracking-widest text-xs mb-3 block">Buy & Sell</span>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4 text-white">
                        The Gear Locker
                    </h1>
                    <p className="text-xl text-slate-300 font-light max-w-2xl mx-auto">
                        Find premium pre-owned equipment or list your own gear for sale. Verified community marketplace.
                    </p>
                    <div className="mt-8">
                        <Link href="/sell-gear" className="btn bg-cyan-400 text-navy-900 hover:bg-cyan-300 px-8 py-3 font-bold">
                            Sell Your Gear
                        </Link>
                    </div>
                </div>
            </div>

            <div className="container px-4">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Sidebar */}
                    <aside className="w-full lg:w-72 flex-shrink-0">
                        <MarketplaceSidebar />
                    </aside>

                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-white">
                                {gearItems.length} Items Listed
                            </h2>
                            <select className="text-sm font-bold text-white bg-transparent border-none outline-none cursor-pointer [&>option]:text-navy-900">
                                <option>Newest Listed</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                            </select>
                        </div>

                        {gearItems.length > 0 ? (
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                {gearItems.map((item: any) => (
                                    <GearCard key={item.id} item={item} />
                                ))}
                            </div>
                        ) : (
                            <div className="bg-[#0f172a] rounded-2xl p-12 text-center shadow-none border border-white/5">
                                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-500">
                                    <ShoppingBag size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">No gear found</h3>
                                <p className="text-slate-400">Check back later or adjust your filters.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}

