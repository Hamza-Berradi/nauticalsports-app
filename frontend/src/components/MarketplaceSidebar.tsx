"use client";
import { Filter } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function MarketplaceSidebar() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [filters, setFilters] = useState<any>({});

    useEffect(() => {
        const current: any = {};
        searchParams.forEach((value, key) => {
            current[key] = value;
        });
        setFilters(current);
    }, [searchParams]);

    const updateFilter = (key: string, value: string) => {
        const newFilters = { ...filters, [key]: value };
        if (!value) delete newFilters[key];

        const params = new URLSearchParams();
        Object.entries(newFilters).forEach(([k, v]) => params.append(k, v as string));
        router.push(`/marketplace?${params.toString()}`);
    };

    return (
        <div className="bg-[#0f172a] rounded-2xl border border-white/5 p-6 sticky top-24 transition-colors duration-300">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                    <Filter size={18} /> Filters
                </h3>
                <button onClick={() => router.push('/marketplace')} className="text-xs font-bold text-cyan-400 hover:text-cyan-300 uppercase">RESET</button>
            </div>

            {/* Categories */}
            <div className="mb-8">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Category</h4>
                <div className="space-y-2">
                    {['Kites', 'Boards', 'Wetsuits', 'Harnesses', 'Foil', 'Accessories'].map(s => (
                        <label key={s} className="flex items-center gap-3 cursor-pointer group">
                            <input
                                type="radio"
                                name="category"
                                checked={filters.category === s}
                                onChange={() => updateFilter('category', s)}
                                className="w-4 h-4 rounded-full border-slate-600 bg-navy-950 text-cyan-500 focus:ring-cyan-500 focus:ring-offset-0"
                            />
                            <span className="text-sm text-slate-400 group-hover:text-white transition-colors">{s}</span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Condition */}
            <div className="mb-8">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Condition</h4>
                <div className="space-y-2">
                    {['new', 'used', 'refurbished'].map(s => (
                        <label key={s} className="flex items-center gap-3 cursor-pointer group">
                            <input
                                type="radio"
                                name="condition"
                                checked={filters.condition === s}
                                onChange={() => updateFilter('condition', s)}
                                className="w-4 h-4 rounded-full border-slate-600 bg-navy-950 text-cyan-500 focus:ring-cyan-500 focus:ring-offset-0"
                            />
                            <span className="text-sm text-slate-400 group-hover:text-white transition-colors capitalized">{s}</span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Price Range */}
            <div className="mb-8">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Price (MAD)</h4>
                <div className="flex items-center gap-2 mb-2">
                    <input
                        type="number"
                        placeholder="Min"
                        value={filters.minPrice || ''}
                        onChange={(e) => updateFilter('minPrice', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-sm text-white outline-none focus:border-cyan-500 placeholder:text-slate-600"
                    />
                    <span className="text-slate-600">-</span>
                    <input
                        type="number"
                        placeholder="Max"
                        value={filters.maxPrice || ''}
                        onChange={(e) => updateFilter('maxPrice', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-sm text-white outline-none focus:border-cyan-500 placeholder:text-slate-600"
                    />
                </div>
            </div>
        </div>
    );
}
