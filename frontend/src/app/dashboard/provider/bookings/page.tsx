"use client";
import { useEffect, useState } from 'react';
import api, { unwrap, Booking } from '@/lib/api';
import DashboardLayout from '@/components/DashboardLayout';
import { Calendar, User, Clock, CheckCircle, XCircle, AlertCircle, MapPin } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function ProviderBookingsPage() {
    const [bookings, setBookings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchBookings = async () => {
        try {
            const res = await api.get('/bookings');
            setBookings(unwrap<any[]>(res.data));
        } catch (err: any) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const handleStatusUpdate = async (id: string, status: string) => {
        try {
            await api.patch(`/bookings/${id}/status`, { status });
            fetchBookings(); // Refresh
        } catch (err: any) {
            console.error('Failed to update status', err);
            alert('Failed to update status');
        }
    };

    if (loading) return (
        <DashboardLayout role="provider">
            <div className="flex items-center justify-center h-[calc(100vh-100px)]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-400"></div>
            </div>
        </DashboardLayout>
    );

    return (
        <DashboardLayout role="provider">
            <div className="flex items-center justify-between mb-10">
                <div>
                    <span className="text-cyan-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-2 block">Management</span>
                    <h1 className="text-4xl font-black text-white tracking-tight">Incoming Bookings</h1>
                </div>
            </div>

            <div className="space-y-6">
                {bookings.length > 0 ? (
                    bookings.map((booking) => (
                        <div key={booking.id} className="bg-[#0f172a]/80 backdrop-blur-xl rounded-2xl p-6 border border-white/5 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
                                {/* Booking Info */}
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${booking.status === 'confirmed' ? 'bg-green-500/10 text-green-400' :
                                            booking.status === 'pending' ? 'bg-orange-500/10 text-orange-400' : 'bg-red-500/10 text-red-400'
                                            }`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${booking.status === 'confirmed' ? 'bg-green-500' : booking.status === 'pending' ? 'bg-orange-500' : 'bg-red-500'}`}></span>
                                            {booking.status}
                                        </span>
                                        <span className="text-slate-400 text-xs font-mono">#{booking.id.slice(0, 8)}</span>
                                    </div>
                                    <h3 className="text-xl font-black text-white mb-1">{booking.activity?.title}</h3>
                                    <div className="flex flex-wrap gap-4 text-xs font-bold text-slate-400 mt-3">
                                        <span className="flex items-center gap-1.5"><Calendar size={14} className="text-cyan-500" /> {new Date(booking.date).toLocaleDateString()}</span>
                                        <span className="flex items-center gap-1.5"><Clock size={14} className="text-cyan-500" /> {new Date(booking.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        <span className="flex items-center gap-1.5"><User size={14} className="text-cyan-500" /> {booking.user?.name || 'Guest'}</span>
                                    </div>
                                </div>

                                {/* Price */}
                                <div className="text-right px-6 border-l border-white/5 hidden lg:block">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Total</span>
                                    <span className="text-2xl font-black text-white">€{booking.totalPrice}</span>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-3 w-full lg:w-auto">
                                    {booking.status === 'pending' && (
                                        <>
                                            <button
                                                onClick={() => handleStatusUpdate(booking.id, 'confirmed')}
                                                className="flex-1 lg:flex-none btn bg-green-500 hover:bg-green-400 text-white px-5 py-2.5 rounded-xl font-bold uppercase tracking-wide text-xs shadow-lg shadow-green-500/20 transition-all flex items-center justify-center gap-2"
                                            >
                                                <CheckCircle size={16} /> Accept
                                            </button>
                                            <button
                                                onClick={() => handleStatusUpdate(booking.id, 'cancelled')}
                                                className="flex-1 lg:flex-none btn bg-white/5 border border-white/10 hover:bg-red-500/10 hover:text-red-400 text-slate-400 px-5 py-2.5 rounded-xl font-bold uppercase tracking-wide text-xs transition-all flex items-center justify-center gap-2"
                                            >
                                                <XCircle size={16} /> Decline
                                            </button>
                                        </>
                                    )}
                                    {booking.status === 'confirmed' && (
                                        <button className="flex-1 lg:flex-none btn disabled:opacity-50 bg-white/5 text-slate-400 px-5 py-2.5 rounded-xl font-bold uppercase tracking-wide text-xs flex items-center justify-center gap-2 cursor-not-allowed">
                                            <CheckCircle size={16} /> Confirmed
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
                        <AlertCircle className="mx-auto text-slate-600 mb-4" size={48} />
                        <h3 className="text-lg font-bold text-white">No Bookings Found</h3>
                        <p className="text-slate-500 text-sm">When customers book your activities, they&apos;ll appear here.</p>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}

