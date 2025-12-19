"use client";

import { useLanguage } from '@/context/LanguageContext';

const partners = [
    { name: 'IKO Certified', detail: 'Kite instructors & centers audited yearly', tag: 'Safety' },
    { name: 'PADI 5 Star', detail: 'Dive pros for Atlantic & Mediterranean spots', tag: 'Training' },
    { name: 'Morocco Tourism', detail: 'Aligned with national ecotourism charter', tag: 'Destination' },
    { name: 'GKA World Tour', detail: 'Events & clinics hosted with global riders', tag: 'Events' },
];

export default function TrustSection() {
    const { t, dir } = useLanguage();

    return (
        <section className="py-16 bg-[#050A1B] border-t border-white/5" dir={dir}>
            <div className="container mx-auto px-4">
                <div className="text-center mb-10 space-y-3">
                    <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
                        {t('trust.title')}
                    </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {partners.map((partner) => (
                        <div key={partner.name} className="rounded-2xl border border-white/10 bg-white/5 p-5 hover:border-teal-400/70 transition-colors">
                            <div className="text-[10px] uppercase tracking-[0.25em] text-teal-500 font-bold mb-2">{partner.tag}</div>
                            <div className="text-lg font-black text-white">{partner.name}</div>
                            <p className="text-sm text-slate-300 mt-2">{partner.detail}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-8 text-center text-[11px] uppercase tracking-[0.25em] font-semibold text-slate-400">
                    {t('trust.partner')} <span className="text-teal-500">team@nauticalsports.ma</span>
                </div>
            </div>
        </section>
    );
}
