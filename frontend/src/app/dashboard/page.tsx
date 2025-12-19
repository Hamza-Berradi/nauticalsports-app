"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api, { unwrap } from '@/lib/api';
import Link from 'next/link';
import { useAuthStore } from '@/store/auth';


export const dynamic = 'force-dynamic';
export default function CustomerDashboard() {
    const { user, isAuthenticated } = useAuthStore();
    const router = useRouter();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!isAuthenticated) {
            // Optional: Redirect or just show different view. Middleware usually handles protection.
            // router.push('/login'); 
            return;
        }

        const fetchBookings = async () => {
            try {
                // Endpoint now returns flat array of bookings for the user
                const res = await api.get('/bookings');
                setBookings(unwrap(res.data));
            } catch (err: any) {
                console.error('Failed to fetch bookings', err);
            } finally {
                setLoading(false);
            }
        };

        if (isAuthenticated) {
            fetchBookings();
        }
    }, [isAuthenticated, router]);

    if (loading) return <div className="container section">Loading dashboard...</div>;

    const u = user as any;

    return (
        <div className="container section">
            <h1 className="text-3xl font-bold mb-6 text-white">Welcome, {u?.name || u?.username || 'Customer'}</h1>

            <div className="bg-[#0f172a]/80 backdrop-blur-xl border border-white/5 p-6 rounded-3xl shadow-md mb-8">
                <h2 className="text-xl font-semibold mb-4 border-b border-white/10 pb-2 text-white">My Stats</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                        <span className="block text-2xl font-bold text-teal-400">{bookings.length}</span>
                        <span className="text-slate-400 text-sm">Total Bookings</span>
                    </div>
                    <div className="text-center">
                        <span className="block text-2xl font-bold text-green-400">
                            {bookings.filter((b: any) => b.status === 'confirmed').length}
                        </span>
                        <span className="text-slate-400 text-sm">Confirmed</span>
                    </div>
                </div>
            </div>

            <h2 className="text-2xl font-bold mb-4 text-white">My Bookings</h2>
            {bookings.length === 0 ? (
                <div className="text-center py-10 bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-slate-400 mb-4">You haven&apos;t booked any activities yet.</p>
                    <Link href="/activities" className="inline-flex items-center justify-center px-6 py-3 bg-teal-500 hover:bg-teal-400 text-[#050A1B] font-bold rounded-xl transition-colors">
                        Browse Activities
                    </Link>
                </div>
            ) : (
                <div className="grid gap-4">
                    {bookings.map((booking: any) => (
                        <div key={booking.id} className="bg-[#0f172a]/80 backdrop-blur-xl p-6 rounded-2xl shadow border border-white/5 flex flex-col md:flex-row justify-between items-center hover:border-teal-500/30 transition-colors">
                            <div>
                                <h3 className="font-bold text-lg text-white">{booking.activity?.name || 'Activity'}</h3>
                                <p className="text-slate-400 text-sm">
                                    Date: {new Date(booking.date).toLocaleDateString()} at {new Date(booking.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                                <p className="text-sm text-slate-500 mt-1">
                                    Participants: {booking.participants} | Total: <span className="text-white font-medium">{booking.totalPrice} MAD</span>
                                </p>
                            </div>
                            <div className="mt-4 md:mt-0 flex items-center gap-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${booking.status === 'confirmed' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                                    booking.status === 'pending' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
                                        'bg-red-500/10 text-red-400 border border-red-500/20'
                                    }`}>
                                    {booking.status}
                                </span>
                                {booking.status === 'confirmed' && (
                                    <Link href={`/reviews/new?activity=${booking.activity?.id}`} className="text-teal-400 text-sm font-semibold hover:text-teal-300">
                                        Write Review
                                    </Link>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

