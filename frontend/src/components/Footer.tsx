"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Facebook, Instagram, Twitter, Linkedin, ExternalLink, Mail, ArrowRight, Waves } from 'lucide-react';

import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
    const pathname = usePathname();
    const isDashboard = pathname?.startsWith('/dashboard') || pathname?.startsWith('/provider');
    const { t, dir } = useLanguage();

    if (isDashboard) return null;

    return (
        <footer className="bg-[#050A1B] text-slate-400 pt-24 pb-12 border-t border-white/5" dir={dir}>
            <div className="container grid grid-cols-1 md:grid-cols-12 gap-12 mb-20 px-6">

                {/* Brand & Newsletter (Span 4) */}
                <div className="md:col-span-4 space-y-8">
                    <Link href="/" className="block group">
                        <div className="flex items-center gap-2 mb-2">
                            <Waves size={24} className="text-teal-400" />
                            <span className="text-2xl font-black text-white tracking-tighter uppercase leading-none">
                                Nautical Sports<span className="text-teal-400">.</span>
                            </span>
                        </div>
                        <span className="text-[10px] text-slate-500 tracking-[0.3em] font-medium uppercase block">{t('footer.tagline')}</span>
                    </Link>

                    <div>
                        <h4 className="font-bold text-white mb-2">{t('footer.newsletter.title')}</h4>
                        <form className="flex items-stretch shadow-lg rounded-lg overflow-hidden max-w-sm" onSubmit={(e) => e.preventDefault()}>
                            <div className="bg-white/5 flex items-center px-3 border border-r-0 border-white/10">
                                <Mail size={16} className="text-slate-400" />
                            </div>
                            <label htmlFor="footer-email" className="sr-only">Email address</label>
                            <input
                                id="footer-email"
                                type="email"
                                placeholder={t('footer.newsletter.placeholder')}
                                className="flex-1 bg-white/5 p-3 text-sm outline-none border-y border-white/10 placeholder:text-slate-600 text-slate-200 focus:bg-white/10 transition-colors"
                            />
                            <button type="submit" className="bg-teal-500 hover:bg-teal-400 text-[#050A1B] px-4 font-black text-sm transition-colors">
                                <ArrowRight size={16} className={dir === 'rtl' ? 'rotate-180' : ''} />
                            </button>
                        </form>
                        <p className="mt-2 text-[10px] text-slate-400">{t('footer.privacy')}</p>
                    </div>

                    <div className="flex gap-4 pt-4">
                        {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                            <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 hover:bg-teal-400 hover:text-[#050A1B] transition-all border border-white/5 shadow-sm hover:scale-110">
                                <Icon size={18} strokeWidth={2} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Links Column 1 (Span 2) */}
                <div className="md:col-span-2 md:col-start-6">
                    <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.2em] mb-8">{t('footer.platform')}</h4>
                    <ul className="space-y-4">
                        {[
                            { label: 'Destinations', href: '/destinations' },
                            { label: 'Marketplace', href: '/marketplace' },
                            { label: 'Academy', href: '/academy' },
                            { label: 'Events', href: '/events' },
                            { label: 'Blog', href: '/blog' }
                        ].map((item) => (
                            <li key={item.label}>
                                <Link href={item.href} className="text-slate-400 hover:text-teal-400 text-sm font-medium transition-colors block">
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Links Column 2 (Span 2) */}
                <div className="md:col-span-2">
                    <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.2em] mb-8">{t('footer.company')}</h4>
                    <ul className="space-y-4">
                        {[
                            { label: 'About Us', href: '/about' },
                            { label: 'Careers', href: '/careers' },
                            { label: 'Partner Program', href: '/partner' },
                            { label: 'Press', href: '/press' }
                        ].map((item) => (
                            <li key={item.label}>
                                <Link href={item.href} className="text-slate-400 hover:text-teal-400 text-sm font-medium transition-colors block">
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Social Feed (Span 2) */}
                <div className="md:col-span-2">
                    <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.2em] mb-8">#NauticalSports</h4>
                    <div className="grid grid-cols-2 gap-2">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="aspect-square bg-white/5 rounded-xl overflow-hidden border border-white/5 group cursor-pointer">
                                {/* Placeholder for Instagram images */}
                                <div className="w-full h-full bg-gradient-to-br from-white/5 to-white/10 group-hover:scale-110 transition-transform duration-500"></div>
                            </div>
                        ))}
                    </div>
                    <a href="#" className="text-[10px] font-bold text-teal-400 mt-4 block hover:text-teal-300 transition-colors">View Gallery &rarr;</a>
                </div>
            </div>

            <div className="container px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                <div className="mb-4 md:mb-0">
                    &copy; {new Date().getFullYear()} {t('footer.rights')}
                </div>
                <div className="flex items-center gap-8">
                    <Link href="/terms" className="hover:text-white transition-colors">{t('footer.terms')}</Link>
                    <Link href="/privacy" className="hover:text-white transition-colors">{t('footer.privacy_policy')}</Link>
                    <a href="https://boatextra.com" target="_blank" className="flex items-center gap-2 hover:text-white transition-colors">
                        Powered by BoatExtra <ExternalLink size={10} />
                    </a>
                </div>
            </div>
        </footer>
    );
}

