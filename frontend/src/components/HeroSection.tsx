"use client";
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar, Compass, MapPin, ShieldCheck, Waves } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const stats = [
    { label: 'Destinations', value: '12', detail: 'Atlantic & Mediterranean' },
    { label: 'Certified Providers', value: '140+', detail: 'IKO, PADI & GKA' },
    { label: 'Gear & Academy', value: 'One hub', detail: 'Book, buy, learn' },
];

export default function HeroSection() {
    const { t } = useLanguage();

    return (
        <section className="relative min-h-[720px] flex items-center overflow-hidden">
            <div className="absolute inset-0">
                <Image
                    src="/assets/hero-premium.png"
                    alt="Rider carving through Atlantic swell"
                    fill
                    className="object-cover scale-105"
                    sizes="100vw"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#050A1B]/85 via-[#050A1B]/88 to-[#050A1B]/92" />
            </div>

            <div className="container relative z-20 grid lg:grid-cols-12 gap-12 items-center pt-32 md:pt-28 pb-16">
                <div className="lg:col-span-7 space-y-6 text-left mt-8 md:mt-0">
                    <div className="inline-flex items-center gap-2 text-teal-400 font-bold uppercase tracking-[0.25em] text-xs">
                        <span className="h-1.5 w-8 bg-teal-500 rounded-full" />
                        {t('hero.title')}
                    </div>

                    <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tighter uppercase">
                        Chase the <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-500">Swell.</span>
                    </h1>

                    <p className="text-lg text-slate-300 max-w-lg leading-relaxed font-medium">
                        {t('hero.subtitle')}
                    </p>
                </div>

                <div className="lg:col-span-5 w-full space-y-4">
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl text-white shadow-xl">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <p className="text-[11px] uppercase tracking-[0.2em] text-slate-300 font-semibold">Plan a session</p>
                                <h3 className="text-xl font-bold text-white">Built around today&apos;s forecast</h3>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-teal-300">
                                <Waves size={20} />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 focus-within:bg-white/10 focus-within:border-teal-400/50 transition-colors">
                                <Compass className="text-teal-300" size={18} />
                                <label htmlFor="search-sport" className="sr-only">Search sport</label>
                                <input id="search-sport" type="text" placeholder={t('hero.search.sport')} className="w-full bg-transparent text-white placeholder:text-slate-400 font-semibold outline-none" />
                            </div>

                            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 focus-within:bg-white/10 focus-within:border-teal-400/50 transition-colors">
                                <MapPin className="text-teal-300" size={18} />
                                <label htmlFor="search-location" className="sr-only">Search location</label>
                                <input id="search-location" type="text" placeholder={t('hero.search.location')} className="w-full bg-transparent text-white placeholder:text-slate-400 font-semibold outline-none" />
                            </div>

                            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 focus-within:bg-white/10 focus-within:border-teal-400/50 transition-colors">
                                <Calendar className="text-teal-300" size={18} />
                                <label htmlFor="search-date" className="sr-only">Select date</label>
                                <input id="search-date" type="text" placeholder={t('hero.search.date')} className="w-full bg-transparent text-white placeholder:text-slate-400 font-semibold outline-none" />
                            </div>

                            <Button size="lg" className="w-full h-14" asChild>
                                <Link href="/listings">{t('hero.cta')}</Link>
                            </Button>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 border border-white/10 rounded-2xl px-5 py-4 text-white bg-white/5 backdrop-blur-xl">
                        <div className="w-11 h-11 rounded-full bg-teal-400/15 flex items-center justify-center text-teal-200">
                            <ShieldCheck size={20} />
                        </div>
                        <div>
                            <p className="text-sm font-semibold">NauticalSafe Guarantee</p>
                            <p className="text-xs text-slate-300">Certified instructors, verified gear, transparent cancellation.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
