"use client";
import { Menu, X, User, Waves, ChevronDown, Globe, Wallet } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useCurrency } from '@/context/CurrencyContext';
import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/button';

import { useAuthStore } from '@/store/auth';

export default function Navbar() {
    const { user, logout } = useAuthStore();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [showLangMenu, setShowLangMenu] = useState(false);
    const [showCurrMenu, setShowCurrMenu] = useState(false);

    const router = useRouter();
    const pathname = usePathname();
    const { currency, setCurrency } = useCurrency();
    const { language, setLanguage, t } = useLanguage();

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    const navGroups = [
        {
            label: t('nav.discover'),
            key: 'discover',
            items: [
                { href: '/listings', label: t('nav.discover') + ' Activities' }, // Simple fallback for now
                { href: '/destinations', label: 'Destinations' },
            ]
        },
        {
            label: t('nav.shop'),
            href: '/marketplace'
        },
        {
            label: t('nav.community'),
            key: 'community',
            items: [
                { href: '/academy', label: 'Academy' },
                { href: '/events', label: 'Events' },
                { href: '/blog', label: 'Blog' },
            ]
        }
    ];

    const isDashboard = pathname?.startsWith('/dashboard') || pathname?.startsWith('/provider');

    if (isDashboard) return null;

    return (
        <header className="fixed inset-x-0 top-0 z-50 h-20 transition-all duration-300">
            <div className="absolute inset-0 bg-[#050A1B]/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/5 supports-[backdrop-filter]:bg-[#050A1B]/80" />
            <div className="container relative h-full flex items-center justify-between px-6">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 group relative z-50" aria-label="Nautical Sports Home">
                    <div className="text-white group-hover:scale-110 transition-transform duration-300">
                        <Waves size={32} className="text-teal-400 drop-shadow-md" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl font-black text-white tracking-widest uppercase leading-none">
                            Nautical Sports<span className="text-teal-400">.</span>
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:block" aria-label="Main Navigation">
                    <ul className="flex items-center gap-8">
                        {navGroups.map((group) => {
                            if (group.href) {
                                // Direct Link
                                const isActive = pathname?.startsWith(group.href);
                                return (
                                    <li key={group.href}>
                                        <Link
                                            href={group.href}
                                            className={`text-[12px] font-bold uppercase tracking-[0.2em] transition-all py-2 relative group ${isActive ? 'text-white' : 'text-slate-300 hover:text-white'}`}
                                            aria-current={isActive ? 'page' : undefined}
                                        >
                                            {group.label}
                                            <span className={`absolute -bottom-1 left-0 h-[2px] bg-teal-400 transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                                        </Link>
                                    </li>
                                );
                            } else if (group.items) {
                                // Dropdown Group
                                const isActive = group.items.some(item => pathname?.startsWith(item.href));
                                return (
                                    <li key={group.key} className="relative group"
                                        onMouseEnter={() => setActiveDropdown(group.key || null)}
                                        onMouseLeave={() => setActiveDropdown(null)}
                                    >
                                        <button
                                            className={`flex items-center gap-1 text-[12px] font-bold uppercase tracking-[0.2em] transition-all py-2 relative ${isActive || activeDropdown === group.key ? 'text-white' : 'text-slate-300 hover:text-white'}`}
                                            aria-expanded={activeDropdown === group.key}
                                        >
                                            {group.label}
                                            <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === group.key ? 'rotate-180' : ''}`} />
                                            <span className={`absolute -bottom-1 left-0 h-[2px] bg-teal-400 transition-all duration-300 ${isActive ? 'w-full' : 'w-0'}`} />
                                        </button>

                                        {/* Dropdown Menu */}
                                        <div className={`absolute top-full left-0 pt-4 w-48 transition-all duration-200 ${activeDropdown === group.key ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-2 invisible'}`}>
                                            <div className="bg-[#050A1B] border border-white/10 rounded-xl shadow-2xl p-2 flex flex-col gap-1">
                                                {group.items.map(item => (
                                                    <Link
                                                        key={item.href}
                                                        href={item.href}
                                                        className={`px-4 py-3 text-[11px] font-bold uppercase tracking-wider rounded-lg transition-colors ${pathname?.startsWith(item.href) ? 'bg-white/10 text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}
                                                    >
                                                        {item.label}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </li>
                                );
                            }
                            return null;
                        })}
                    </ul>
                </nav>

                <div className="hidden md:flex items-center gap-6">
                    {/* Language Switcher */}
                    <div className="relative" onMouseEnter={() => setShowLangMenu(true)} onMouseLeave={() => setShowLangMenu(false)}>
                        <button className="flex items-center gap-1 text-[11px] font-bold text-slate-300 hover:text-white uppercase tracking-widest transition-colors">
                            <Globe size={14} /> {language.toUpperCase()}
                        </button>
                        <div className={`absolute top-full right-0 pt-4 w-24 transition-all duration-200 ${showLangMenu ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-2 invisible'}`}>
                            <div className="bg-[#050A1B] border border-white/10 rounded-xl shadow-2xl p-2 flex flex-col gap-1">
                                {['en', 'fr', 'ar'].map((l) => (
                                    <button
                                        key={l}
                                        onClick={() => setLanguage(l as any)}
                                        className={`px-3 py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-colors text-left ${language === l ? 'bg-white/10 text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}
                                    >
                                        {l === 'en' ? 'English' : l === 'fr' ? 'Français' : 'العربية'}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="w-px h-4 bg-white/10" />

                    {/* Currency Switcher */}
                    <div className="relative" onMouseEnter={() => setShowCurrMenu(true)} onMouseLeave={() => setShowCurrMenu(false)}>
                        <button className="flex items-center gap-1 text-[11px] font-bold text-slate-300 hover:text-white uppercase tracking-widest transition-colors">
                            <Wallet size={14} /> {currency}
                        </button>
                        <div className={`absolute top-full right-0 pt-4 w-24 transition-all duration-200 ${showCurrMenu ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-2 invisible'}`}>
                            <div className="bg-[#050A1B] border border-white/10 rounded-xl shadow-2xl p-2 flex flex-col gap-1">
                                {['MAD', 'EUR', 'USD', 'GBP'].map((c) => (
                                    <button
                                        key={c}
                                        onClick={() => setCurrency(c as any)}
                                        className={`px-3 py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-colors text-left ${currency === c ? 'bg-white/10 text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}
                                    >
                                        {c}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="w-px h-8 bg-white/10" />
                    <div className="flex items-center">
                        {user ? (
                            <div className="flex items-center gap-4 group relative cursor-pointer">
                                <div className="text-right hidden lg:block">
                                    <span className="block text-[11px] font-bold text-white uppercase tracking-wider">{user.fullName}</span>
                                    <span className="block text-[9px] text-cyan-300 font-medium uppercase tracking-widest">{user.role || 'Member'}</span>
                                </div>
                                <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cyan-300">
                                    <User size={16} />
                                </div>

                                {/* Dropdown */}
                                <div className="hidden group-hover:block absolute top-full right-0 pt-4 w-56">
                                    <div className="bg-[#050A1B] border border-white/10 rounded-xl shadow-2xl flex flex-col p-2">
                                        {user.role === 'provider' && (
                                            <Link href="/dashboard/provider" className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-200 hover:text-white hover:bg-white/5 transition-colors rounded-lg">
                                                Provider Dashboard
                                            </Link>
                                        )}
                                        <Link href="/dashboard/customer" className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-200 hover:text-white hover:bg-white/5 transition-colors rounded-lg">
                                            My Profile
                                        </Link>
                                        <button onClick={handleLogout} className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-red-400 hover:bg-red-500/10 transition-colors text-left flex items-center gap-2 w-full mt-2 border-t border-white/5 rounded-lg">
                                            Sign Out
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Button asChild variant="ghost" size="sm" className="text-slate-200 hover:text-white">
                                    <Link href="/login">
                                        {t('nav.signin')}
                                    </Link>
                                </Button>
                                <Button asChild variant="default" size="sm" className="bg-teal-400 text-navy-900 hover:bg-teal-300 border-none shadow-lg shadow-teal-400/20">
                                    <Link href="/register">
                                        {t('nav.list')}
                                    </Link>
                                </Button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white w-10 h-10 flex items-center justify-center rounded-full bg-white/10 border border-white/10"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>


            {/* Mobile Dropdown */}
            <div
                className={`md:hidden fixed inset-0 bg-[#050A1B] z-40 transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
                style={{ top: '80px', height: 'calc(100vh - 80px)' }}
            >
                <div className="flex flex-col h-full p-8 overflow-y-auto">
                    <nav aria-label="Mobile Navigation">
                        <ul className="flex flex-col gap-6">
                            {navGroups.map((group) => {
                                if (group.href) {
                                    return (
                                        <li key={group.href}>
                                            <Link
                                                href={group.href}
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                className="text-2xl font-black text-white uppercase tracking-tight hover:text-cyan-300 transition-colors block py-2"
                                            >
                                                {group.label}
                                            </Link>
                                        </li>
                                    );
                                } else if (group.items) {
                                    return (
                                        <li key={group.key} className="flex flex-col gap-4">
                                            <span className="text-sm font-bold text-slate-400 uppercase tracking-widest border-b border-white/10 pb-2">{group.label}</span>
                                            {group.items.map(item => (
                                                <Link
                                                    key={item.href}
                                                    href={item.href}
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                    className="text-xl font-bold text-white uppercase tracking-tight hover:text-cyan-300 transition-colors pl-4"
                                                >
                                                    {item.label}
                                                </Link>
                                            ))}
                                        </li>
                                    );
                                }
                                return null;
                            })}
                        </ul>
                    </nav>
                    <div className="mt-10 flex items-center gap-3 text-slate-300 border-t border-white/10 pt-8">
                        {/* Theme Toggle Removed - Unified Premium Dark Theme */}
                    </div>
                    <div className="mt-auto space-y-4 pb-8">
                        {user ? (
                            <button onClick={handleLogout} className="w-full bg-red-500/10 text-red-400 py-4 text-xs font-bold uppercase tracking-widest border border-red-500/20 rounded-lg hover:bg-red-500/20 transition-colors">
                                Sign Out
                            </button>
                        ) : (
                            <>
                                <Button asChild variant="ghost" className="w-full border border-white/10">
                                    <Link href="/login">{t('nav.signin')}</Link>
                                </Button>
                                <Button asChild variant="default" className="w-full bg-cyan-400 text-navy-900 hover:bg-cyan-300">
                                    <Link href="/register">{t('nav.join')}</Link>
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
