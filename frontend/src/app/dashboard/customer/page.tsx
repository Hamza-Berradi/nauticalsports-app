"use client";
import { useEffect, useState } from 'react';
import api, { unwrap } from '@/lib/api';
import DashboardLayout from '@/components/DashboardLayout';
import { useAuthStore } from '@/store/auth';
import Link from 'next/link';
import { Calendar, MapPin, Clock, ArrowUpRight, Wind, ArrowRight, Users } from 'lucide-react';


import { Button } from '@/components/ui/button';

export const dynamic = 'force-dynamic';
export default function CustomerDashboardPage() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const { isAuthenticated } = useAuthStore();

    useEffect(() => {
        const fetchBookings = async () => {
            if (!isAuthenticated && !localStorage.getItem('token')) return;

            try {
                const res = await api.get('/bookings');
                setBookings(unwrap(res.data));
            } catch (err: any) {
                console.warn("Failed to fetch customer bookings (using fallback)", err);
                // Mock data for demo
                setBookings([
                    {
                        id: '1',
                        status: 'confirmed',
                        totalPrice: 150,
                        date: new Date().toISOString(),
                        activity: {
                            title: 'Sunset Surf Session',
                            images: ['https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=800&q=80'],
                            destination: { name: 'Taghazout' },
                            slug: 'sunset-surf-taghazout'
                        }
                    },
                    {
                        id: '2',
                        status: 'pending',
                        totalPrice: 450,
                        date: new Date(Date.now() + 86400000 * 3).toISOString(), // 3 days later
                        activity: {
                            title: 'Kitesurfing Beginner Course',
                            images: ['https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80'],
                            destination: { name: 'Dakhla' },
                            slug: 'kitesurf-beginner-dakhla'
                        }
                    }
                ] as any);
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, [isAuthenticated]);

    if (loading) return (
        <DashboardLayout role="customer">
            <div className="flex items-center justify-center h-[calc(100vh-100px)]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-400"></div>
            </div>
        </DashboardLayout>
    );

    return (
        <DashboardLayout role="customer">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                <div>
                    <span className="text-cyan-600 dark:text-cyan-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-2 block">Captain&apos;s Log</span>
                    <h1 className="text-4xl font-black text-navy-900 dark:text-white tracking-tight">My Adventures</h1>
                </div>
                <Button asChild variant="secondary">
                    <Link href="/activities">
                        <ArrowUpRight size={16} /> Book New Trip
                    </Link>
                </Button>
            </div>

            <div className="grid gap-6">
                {bookings.length > 0 ? (
                    bookings.map((booking: any) => (
                        <div key={booking.id} className="bg-white dark:bg-[#0f172a]/80 backdrop-blur-xl rounded-3xl p-1 border border-slate-200 dark:border-white/5 hover:border-cyan-500/30 transition-all group shadow-sm hover:shadow-xl">
                            <div className="flex flex-col md:flex-row gap-6 items-center p-5">
                                <div className="w-full md:w-40 h-40 bg-slate-100 dark:bg-navy-900 rounded-2xl overflow-hidden flex-shrink-0 relative group-hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-shadow">
                                    <img
                                        src={booking.activity?.images?.[0] || 'https://via.placeholder.com/150'}
                                        alt={booking.activity?.title}
                                        className="w-full h-full object-cover opacity-90 dark:opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                                    />
                                    <div className="absolute inset-0 ring-1 ring-inset ring-black/5 dark:ring-white/10 rounded-2xl"></div>
                                </div>

                                <div className="flex-1 text-center md:text-left w-full">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                                        <div>
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider mb-3 border ${booking.status === 'confirmed' ? 'bg-green-100 text-green-600 border-green-200 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20' :
                                                booking.status === 'pending' ? 'bg-orange-100 text-orange-600 border-orange-200 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-500/20' : 'bg-red-100 text-red-600 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20'
                                                }`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${booking.status === 'confirmed' ? 'bg-green-500 dark:bg-green-400' : booking.status === 'pending' ? 'bg-orange-500 dark:bg-orange-400' : 'bg-red-500 dark:bg-red-400'}`}></span>
                                                {booking.status}
                                            </span>
                                            <h3 className="text-2xl font-black text-navy-900 dark:text-white mb-2 leading-tight">{booking.activity?.title || 'Unknown Activity'}</h3>
                                            <p className="text-slate-500 dark:text-slate-400 text-sm flex items-center justify-center md:justify-start gap-2">
                                                <MapPin size={14} className="text-cyan-500 dark:text-cyan-400" /> {booking.activity?.destination?.name || 'Morocco'}
                                            </p>
                                        </div>
                                        <div className="text-center md:text-right bg-slate-50 dark:bg-white/5 p-4 rounded-xl border border-slate-100 dark:border-white/5">
                                            <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest block mb-1">Total Paid</span>
                                            <span className="text-2xl font-black text-navy-900 dark:text-white">MAD {booking.totalPrice}</span>
                                        </div>
                                    </div>

                                    <div className="h-px bg-slate-200 dark:bg-white/5 my-4 w-full"></div>

                                    <div className="flex flex-wrap items-center justify-between gap-4">
                                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-sm text-slate-500 dark:text-slate-400 font-medium">
                                            <span className="flex items-center gap-2 bg-slate-50 dark:bg-white/5 px-3 py-1.5 rounded-lg border border-slate-100 dark:border-white/5"><Calendar size={14} className="text-cyan-600 dark:text-cyan-400" /> {new Date(booking.date).toLocaleDateString()}</span>
                                            <span className="flex items-center gap-2 bg-slate-50 dark:bg-white/5 px-3 py-1.5 rounded-lg border border-slate-100 dark:border-white/5"><Clock size={14} className="text-cyan-600 dark:text-cyan-400" /> {new Date(booking.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                            {booking.bookingParticipants && (
                                                <span className="flex items-center gap-2 bg-slate-50 dark:bg-white/5 px-3 py-1.5 rounded-lg border border-slate-100 dark:border-white/5 text-xs">
                                                    <Users size={14} className="text-cyan-600 dark:text-cyan-400" /> {booking.bookingParticipants.length} Participants
                                                </span>
                                            )}
                                        </div>

                                        <div className="flex items-center gap-3 w-full md:w-auto">
                                            <Button asChild variant="secondary" size="sm" className="flex-1 md:flex-none">
                                                <Link href={`/activities/${booking.activity?.slug || booking.activity?.id}`}>
                                                    Details
                                                </Link>
                                            </Button>
                                            {booking.status === 'confirmed' && (
                                                <Button variant="default" size="sm" className="flex-1 md:flex-none">
                                                    Rate Trip
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-24 bg-white dark:bg-white/5 rounded-3xl border border-slate-200 dark:border-white/5 border-dashed">
                        <div className="w-20 h-20 bg-slate-50 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400 dark:text-slate-500">
                            <Wind size={32} />
                        </div>
                        <h3 className="text-2xl font-black text-navy-900 dark:text-white mb-2">Logbook Empty</h3>
                        <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-sm mx-auto font-light">The ocean is calling. It&apos;s time to book your first session and start tracking your progression.</p>
                        <Button asChild variant="coral" size="lg">
                            <Link href="/activities">
                                Find an Adventure <ArrowRight size={14} />
                            </Link>
                        </Button>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}

