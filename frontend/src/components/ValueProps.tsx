"use client";
import { Compass, Star, ShieldCheck, Leaf } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const values = [
    { icon: Compass, titleKey: 'values.1.title', descKey: 'values.1.desc' },
    { icon: Star, titleKey: 'values.2.title', descKey: 'values.2.desc' },
    { icon: ShieldCheck, titleKey: 'values.3.title', descKey: 'values.3.desc' },
    { icon: Leaf, titleKey: 'values.4.title', descKey: 'values.4.desc' },
];

export default function ValueProps() {
    const { t, dir } = useLanguage();

    return (
        <section className="py-24 bg-[#050A1B] border-t border-white/5" dir={dir}>
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">{t('values.title')}</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                    {values.map((v, i) => (
                        <div key={i} className="text-center group p-6 rounded-2xl hover:bg-white/5 transition-colors duration-300">
                            <div className="w-16 h-16 mx-auto bg-white/5 rounded-full flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                                <v.icon size={32} strokeWidth={1.5} />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">{t(v.titleKey)}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{t(v.descKey)}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
