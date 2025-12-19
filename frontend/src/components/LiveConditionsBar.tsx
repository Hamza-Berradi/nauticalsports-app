"use client";

import Link from 'next/link';
import { Wind, Waves, Thermometer, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/context/LanguageContext';

const conditions = [
    { location: 'Dakhla Lagoon', type: 'Wind', value: '25 kts NE', icon: Wind, color: 'bg-teal-400/10 text-teal-300', trend: 'Steady' },
    { location: 'Dakhla Lagoon', type: 'Temp', value: '24°C', icon: Thermometer, color: 'bg-orange-400/10 text-orange-200', trend: 'Water' },
    { location: 'Taghazout', type: 'Swell', value: '6-8 ft', icon: Waves, color: 'bg-blue-400/10 text-blue-200', trend: 'Long period' },
    { location: 'Taghazout', type: 'Temp', value: '21°C', icon: Thermometer, color: 'bg-orange-400/10 text-orange-200', trend: 'Sunrise glass' },
    { location: 'Essaouira', type: 'Wind', value: '18 kts NW', icon: Wind, color: 'bg-teal-400/10 text-teal-300', trend: 'Cross-shore' },
    { location: 'Mediterranean', type: 'Swell', value: '3-4 ft', icon: Waves, color: 'bg-blue-400/10 text-blue-200', trend: 'Clean' },
];

export default function LiveConditionsBar() {
    const { t, dir } = useLanguage();

    return (
        <section className="w-full bg-[#050A1B] text-white border-y border-white/5 py-6" dir={dir}>
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-60" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400" />
                        </span>
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200">{t('conditions.title')}</p>
                            <p className="text-[11px] text-slate-400">{t('conditions.subtitle')}</p>
                        </div>
                    </div>
                    <Link href="/destinations" className="text-[11px] font-bold uppercase tracking-[0.22em] text-teal-300 inline-flex items-center gap-1 hover:text-white transition-colors">
                        {t('conditions.forecast')} <ChevronRight size={12} className={dir === 'rtl' ? 'rotate-180' : ''} />
                    </Link>
                </div>

                <div className="flex overflow-x-auto gap-3 pb-4 -mb-2 scrollbar-hide snap-x snap-mandatory">
                    {conditions.map((item) => (
                        <Link
                            key={`${item.location}-${item.type}`}
                            href={`/weather/${item.location.toLowerCase().replace(/\s+/g, '-')}`}
                            className="snap-start flex-shrink-0 min-w-[210px] flex items-center gap-3 rounded-xl px-4 py-3 border border-white/10 bg-white/5 shadow-sm hover:border-teal-400/50 hover:shadow-md transition-all group"
                        >
                            <div className={`p-2 rounded-full ${item.color} group-hover:scale-110 transition-transform`}>
                                <item.icon size={16} />
                            </div>
                            <div className="text-left">
                                <div className="text-[10px] text-slate-300 font-bold uppercase tracking-[0.15em]">{item.location}</div>
                                <div className="flex items-center gap-2 mt-0.5">
                                    <span className="text-sm font-black text-white">{item.type}: {item.value}</span>
                                    <Badge className="border-0 bg-white/10 text-white text-[9px] px-1.5 py-0 uppercase tracking-wider font-bold">
                                        {item.trend}
                                    </Badge>
                                </div>
                            </div>
                        </Link>
                    ))}
                    <div className="flex-shrink-0 flex items-center text-xs font-bold text-slate-400 uppercase tracking-wider md:hidden px-4 animate-pulse">
                        {t('conditions.swipe')} <ChevronRight size={12} className={dir === 'rtl' ? 'rotate-180' : ''} />
                    </div>
                </div>
            </div>
        </section>
    );
}
