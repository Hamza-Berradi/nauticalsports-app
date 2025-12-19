import Link from 'next/link';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { Gear } from '@/lib/api';

interface GearCardProps {
    item: Gear;
}

export default function GearCard({ item }: GearCardProps) {
    return (
        <Link href={`/marketplace/${item.id}`} className="group bg-[#0f172a] rounded-2xl overflow-hidden shadow-none hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 border border-white/5 flex flex-col h-full">
            <div className="bg-black/20 relative aspect-square overflow-hidden">
                {item.images && item.images.length > 0 ? (
                    <img
                        src={item.images[0]}
                        alt={item.title}
                        className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-500">
                        <ShoppingBag size={48} />
                    </div>
                )}

                <div className="absolute top-3 left-3 bg-navy-900/90 backdrop-blur px-2 py-1 rounded-lg text-[10px] font-bold text-white uppercase tracking-wide shadow-sm">
                    {item.condition}
                </div>
            </div>

            <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-white mb-1 leading-tight group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {item.title}
                </h3>

                <div className="mt-auto pt-4 flex items-center justify-between">
                    <div>
                        <span className="text-[10px] uppercase text-slate-500 font-bold block">Price</span>
                        <span className="text-xl font-black text-orange-400">{item.price} MAD</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-cyan-500 group-hover:text-navy-900 transition-all">
                        <ArrowRight size={14} />
                    </div>
                </div>
            </div>
        </Link>
    );
}
