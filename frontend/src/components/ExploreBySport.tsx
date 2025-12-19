"use client";
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Waves } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const sports = [
    {
        title: 'Kitesurf',
        href: '/listings?sport=kitesurfing',
        image: '/assets/cat-kite.png',
        blurb: 'World-class wind windows in Dakhla & Essaouira.',
        badge: 'Flagship',
        className: 'lg:col-span-7 lg:row-span-2 min-h-[360px]',
    },
    {
        title: 'Surf',
        href: '/listings?sport=surfing',
        image: '/assets/cat-surf.png',
        blurb: 'Point breaks and reef setups across Taghazout.',
        badge: 'Atlantic',
        className: 'lg:col-span-5 lg:row-span-1 min-h-[260px]',
    },
    {
        title: 'Dive',
        href: '/listings?sport=diving',
        image: '/assets/cat-dive.png',
        blurb: 'Mediterranean caves and Atlantic wrecks.',
        badge: 'PADI',
        className: 'lg:col-span-3 lg:row-span-1 min-h-[240px]',
    },
    {
        title: 'Sailing',
        href: '/listings?sport=sailing',
        image: '',
        blurb: 'Expeditions for crews & regattas. Opening soon.',
        badge: 'Coming soon',
        className: 'lg:col-span-4 lg:row-span-1 min-h-[240px]',
    },
];

export default function ExploreBySport() {
    const { t, dir } = useLanguage();

    return (
        <section className="relative py-24 bg-[#050A1B]" dir={dir}>
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />
            <div className="container relative mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
                    <div className="max-w-2xl space-y-3">
                        <h2 className="text-4xl md:text-5xl font-black text-white leading-tight uppercase tracking-tight">
                            {t('explore.title.1')} <span className="text-teal-400">{t('explore.title.2')}</span>
                        </h2>
                        <p className="text-slate-400 text-lg font-medium max-w-lg">
                            {t('explore.subtitle')}
                        </p>
                    </div>
                    <Link href="/listings" className="hidden md:inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.25em] text-white hover:text-teal-400 transition-colors">
                        {t('explore.viewAll')} <ArrowUpRight size={16} className={`group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform ${dir === 'rtl' ? 'rotate-180' : ''}`} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {sports.map((sport) => (
                        <Link key={sport.title} href={sport.href} className="relative group overflow-hidden rounded-3xl border border-white/10 min-h-[320px] bg-[#0A1125]">
                            {sport.image ? (
                                <Image
                                    src={sport.image}
                                    alt={sport.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                />
                            ) : (
                                <div className="absolute inset-0 bg-gradient-to-br from-[#0A1125] to-[#111A35]" />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-[0.18em] border border-white/10">
                                {sport.badge}
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-2 text-white z-10">
                                <h3 className="text-2xl font-black tracking-tight drop-shadow-lg">{sport.title}</h3>
                                <p className="text-slate-200 text-sm leading-relaxed max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0 font-medium">{sport.blurb}</p>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-10 text-center md:hidden">
                    <Link href="/listings" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.25em] text-white">
                        {t('explore.viewAll')} <ArrowUpRight size={14} className={dir === 'rtl' ? 'rotate-180' : ''} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
