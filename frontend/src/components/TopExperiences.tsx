"use client";

import Link from 'next/link';
import NextImage from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Loader2, Clock3, Flag, ArrowRight } from 'lucide-react';
import api, { unwrap, Activity } from '@/lib/api';
import { useEffect, useState } from 'react';

import { useCurrency } from '@/context/CurrencyContext';
import { useLanguage } from '@/context/LanguageContext';

export default function TopExperiences() {
    const [experiences, setExperiences] = useState<Activity[]>([]);
    const [loading, setLoading] = useState(true);
    const { formatPrice } = useCurrency();
    const { t, dir } = useLanguage();

    useEffect(() => {
        const fetchExperiences = async () => {
            try {
                const res = await api.get('/listings');
                const data = unwrap<Activity[]>(res.data);
                setExperiences(Array.isArray(data) ? data.slice(0, 3) : []);
            } catch (error) {
                console.error('Failed to fetch experiences:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchExperiences();
    }, []);

    return (
        <section id="experiences" className="py-24 bg-[#050A1B] border-t border-white/5" dir={dir}>
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">
                            {t('experiences.title.1')} <span className="text-teal-400">{t('experiences.title.2')}</span>
                        </h2>
                    </div>
                    <div className="hidden md:block">
                        <Button variant="link" className="text-teal-400 p-0 h-auto font-bold uppercase tracking-widest text-xs" asChild>
                            <Link href="/listings">{t('experiences.viewCollection')} <ArrowRight size={14} className={`ml-2 ${dir === 'rtl' ? 'rotate-180' : ''}`} /></Link>
                        </Button>
                    </div>
                </div>

                {loading ? (
                    <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="animate-pulse space-y-4">
                                <div className="aspect-[4/5] bg-white/5 rounded-3xl" />
                                <div className="h-4 bg-white/5 rounded w-3/4" />
                                <div className="h-4 bg-white/5 rounded w-1/2" />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {experiences.length > 0 ? (
                            experiences.map((exp) => (
                                <Link key={exp.id} href={`/listings/${exp.slug}`} className="group block">
                                    <div className="relative aspect-[4/5] overflow-hidden rounded-3xl mb-6 bg-white/5 border border-white/10">
                                        <NextImage
                                            src={exp.images?.[0] || '/assets/hero-alt.png'}
                                            alt={exp.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-black/15 to-black/25" />
                                        <div className="absolute top-4 left-4 z-20 flex gap-2">
                                            <Badge className="bg-white/90 text-navy-900 border-0 font-bold tracking-wider uppercase text-[10px] px-3 py-1">
                                                {t('experiences.featured')}
                                            </Badge>
                                            {exp.difficulty && (
                                                <Badge className="bg-black/50 text-white border-white/10 text-[10px] uppercase tracking-[0.18em] px-3 py-1">
                                                    {exp.difficulty}
                                                </Badge>
                                            )}
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-teal-500">
                                            <span className="flex items-center gap-1 text-slate-200">
                                                <MapPin size={12} /> {exp.destination?.name || 'Morocco'}
                                            </span>
                                            <span className="text-white">{formatPrice(exp.price)}</span>
                                        </div>
                                        <h3 className="text-2xl font-bold text-white leading-tight group-hover:text-teal-500 transition-colors">
                                            {exp.title}
                                        </h3>
                                        <p className="text-slate-400 text-sm line-clamp-2 leading-relaxed">
                                            {exp.description || "Premium session crafted for today's forecast and your level."}
                                        </p>
                                        <div className="flex items-center justify-between text-xs text-slate-400">
                                            <span className="inline-flex items-center gap-2">
                                                <Clock3 size={14} />
                                                {exp.duration ? `${exp.duration}h experience` : 'Flexible timing'}
                                            </span>
                                            <span className="inline-flex items-center gap-2">
                                                <Flag size={14} />
                                                {exp.provider?.providerProfile?.companyName || 'Certified guide'}
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <div className="col-span-3 text-center py-12 text-muted-foreground">
                                {t('experiences.noData')}
                            </div>
                        )}
                    </div>
                )}


            </div>
        </section>
    );
}
