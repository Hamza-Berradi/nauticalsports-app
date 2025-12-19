"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
    Waves, User, ShoppingBag, Bell, Menu, X, ArrowLeft, Anchor, FileText, DollarSign, MessageSquare, Heart, LogOut, Calendar, Settings, LayoutDashboard
} from 'lucide-react';

interface DashboardLayoutProps {
    children: React.ReactNode;
    role: 'customer' | 'provider' | 'admin' | 'partner';
}

import { useAuthStore } from '@/store/auth';

export default function DashboardLayout({ children, role }: DashboardLayoutProps) {
    const router = useRouter();
    const pathname = usePathname();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { user, logout, isAuthenticated } = useAuthStore();

    useEffect(() => {
        if (!isAuthenticated) {
            // Check persistence or redirect
            // If store persistence relies on useEffect hydration, we might need to wait?
            // Zustand persist is usually synchronous if using localStorage, but good to check.
            const token = localStorage.getItem('token');
            if (!token) {
                router.push('/login');
            }
        }
    }, [isAuthenticated, router]);

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    const links = {
        customer: [
            { name: 'My Bookings', href: '/dashboard/customer', icon: Calendar },
            { name: 'My Reviews', href: '/dashboard/customer/reviews', icon: MessageSquare },
            { name: 'Favorites', href: '/dashboard/customer/favorites', icon: Heart },
            { name: 'Settings', href: '/dashboard/customer/settings', icon: Settings },
        ],
        provider: [
            { name: 'Overview', href: '/dashboard/provider', icon: LayoutDashboard },
            { name: 'My Listings', href: '/dashboard/provider/activities', icon: Anchor },
            { name: 'Bookings', href: '/dashboard/provider/bookings', icon: Calendar },
            { name: 'Inventory', href: '/dashboard/provider/inventory', icon: ShoppingBag },
            { name: 'Earnings', href: '/dashboard/provider/earnings', icon: DollarSign },
        ],
        admin: [
            { name: 'Overview', href: '/dashboard/admin', icon: LayoutDashboard },
            { name: 'Users', href: '/dashboard/admin/users', icon: User },
            { name: 'Approvals', href: '/dashboard/admin/approvals', icon: Bell },
            { name: 'Content', href: '/dashboard/admin/content', icon: FileText },
        ]
    };

    const currentLinks = links[role] || links.customer;

    return (
        <div className="min-h-screen bg-[#050A1B] font-sans flex text-slate-200 selection:bg-teal-500/30 selection:text-teal-200 transition-colors duration-300">
            {/* Abstract Background Noise */}
            <div className="fixed inset-0 pointer-events-none z-0 opacity-20 block">
                <div className="absolute inset-0 bg-[url('/assets/noise.png')] opacity-10"></div>
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/10 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full"></div>
            </div>

            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden" onClick={() => setSidebarOpen(false)}></div>
            )}

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#0f172a]/90 backdrop-blur-xl border-r border-white/5 transform transition-transform duration-300 lg:translate-x-0 lg:static flex flex-col ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-8 pb-4 flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-3 font-black text-xl text-white tracking-tight">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
                            <Waves size={18} />
                        </div>
                        <span className="hidden md:block">Nautical Sports.</span>
                    </Link>
                    <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
                        <X size={24} />
                    </button>
                </div>

                <div className="px-6 py-6 flex-1 overflow-y-auto">
                    <div className="bg-white/5 rounded-2xl p-4 flex items-center gap-4 mb-8 border border-white/5 shadow-sm">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-white font-black text-lg border border-white/10 shadow-lg">
                            {(user?.fullName || 'U').charAt(0)}
                        </div>
                        <div className="overflow-hidden flex-1">
                            <p className="font-bold text-sm text-white truncate">{user?.fullName || 'User'}</p>
                            <p className="text-[10px] text-teal-400 font-bold uppercase tracking-widest">{role}</p>
                        </div>
                    </div>

                    <nav className="space-y-2">
                        {currentLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all text-sm font-bold group ${isActive ? 'bg-gradient-to-r from-teal-500/20 to-blue-500/20 text-teal-400 border border-teal-500/30 shadow-lg shadow-teal-500/5' : 'text-slate-400 hover:bg-white/5 hover:text-white border border-transparent'}`}
                                >
                                    <link.icon size={18} className={isActive ? 'text-teal-400' : 'text-slate-500 group-hover:text-white transition-colors'} />
                                    {link.name}
                                    {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-teal-400 shadow-[0_0_10px_rgba(45,212,191,0.8)]"></div>}
                                </Link>
                            )
                        })}
                    </nav>

                    {/* Back to Home Link */}
                    <div className="mt-8 pt-8 border-t border-white/5">
                        <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:text-white hover:bg-white/5 transition-all text-sm font-bold opacity-70 hover:opacity-100">
                            <ArrowLeft size={16} /> Back to Homepage
                        </Link>
                    </div>
                </div>

                <div className="p-6 border-t border-white/5 bg-[#020617]/30">
                    <button onClick={handleLogout} className="flex items-center gap-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all px-4 py-3 w-full text-left font-bold text-sm rounded-xl border border-transparent hover:border-red-500/20">
                        <LogOut size={18} /> Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 relative z-10">
                {/* Mobile Header */}
                <header className="bg-[#0f172a]/90 backdrop-blur-xl border-b border-white/5 p-4 flex items-center justify-between lg:hidden sticky top-0 z-30">
                    <Link href="/" className="font-black text-white flex items-center gap-2">
                        <Waves className="text-teal-500" size={20} /> Nautical Sports.
                    </Link>
                    <div className="flex items-center gap-3">
                        <button onClick={() => setSidebarOpen(true)} className="text-white p-2 bg-white/5 rounded-lg border border-white/10">
                            <Menu size={20} />
                        </button>
                    </div>
                </header>

                <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
