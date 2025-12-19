"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api, { unwrap } from '@/lib/api';
import { event } from '@/lib/gtag';

export default function BookingConfirmation({ params }: { params: { id: string } }) {
    const [booking, setBooking] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [paying, setPaying] = useState(false);
    const [paymentSuccess, setPaymentSuccess] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const fetchBooking = async () => {
            try {
                const token = localStorage.getItem('strapi_jwt');
                if (!token) {
                    router.push('/login');
                    return;
                }
                const res = await api.get(`/bookings/${params.id}?populate=activity`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setBooking(unwrap<any>(res.data));
            } catch (err: any) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchBooking();
    }, [params.id]);

    const handlePay = async () => {
        setPaying(true);
        const token = localStorage.getItem('strapi_jwt');
        try {
            await api.post(`/bookings/${params.id}/pay`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setPaymentSuccess(true);

            // Track Event

            // Refresh booking data to show confirmed status
            const refreshedRes = await api.get(`/bookings/${params.id}?populate=activity`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const refreshedBooking = unwrap<any>(refreshedRes.data);
            setBooking(refreshedBooking);

            event({
                action: 'booking_paid',
                category: 'ecommerce',
                label: refreshedBooking.attributes.activity.data.attributes.title,
                value: refreshedBooking.attributes.activity.data.attributes.price * refreshedBooking.attributes.participants
            });

        } catch (err: any) {
            alert('Payment failed. Please try again.');
            console.error(err);
        } finally {
            setPaying(false);
        }
    };

    if (loading) return <div className="container section">Loading Booking...</div>;
    if (!booking) return <div className="container section">Booking not found.</div>;

    return (
        <div className="container section" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>

            {paymentSuccess || booking.attributes.status === 'confirmed' ? (
                <div className="card" style={{ padding: '3rem', borderTop: '5px solid #27ae60' }}>
                    <h1 style={{ color: '#27ae60', fontSize: '3rem', marginBottom: '1rem' }}>✅</h1>
                    <h2>Payment Received!</h2>
                    <p style={{ fontSize: '1.2rem', margin: '1rem 0' }}>Your activity <strong style={{ color: 'var(--color-primary)' }}>{booking.attributes.activity.data.attributes.title}</strong> is confirmed.</p>
                    <p style={{ color: '#666' }}>We have sent a confirmation email to you.</p>
                    <div style={{ marginTop: '2rem' }}>
                        <button onClick={() => router.push('/activities')} className="btn btn-outline">Browse More</button>
                    </div>
                </div>
            ) : (
                <div className="card" style={{ padding: '2rem' }}>
                    <h1>Booking Request Sent</h1>
                    <p>Your booking for <strong>{booking.attributes.activity.data.attributes.title}</strong> is currently <strong>PENDING</strong>.</p>

                    <div style={{ margin: '2rem 0', padding: '1rem', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
                        <p><strong>Date:</strong> {new Date(booking.attributes.date).toLocaleDateString()}</p>
                        <p><strong>Participants:</strong> {booking.attributes.participants}</p>
                        <p><strong>Total Price:</strong> {booking.attributes.activity.data.attributes.price * booking.attributes.participants} MAD</p>
                    </div>

                    <button
                        className="btn btn-primary"
                        style={{ width: '100%', fontSize: '1.2rem', padding: '1rem' }}
                        onClick={handlePay}
                        disabled={paying}
                    >
                        {paying ? 'Processing Payment...' : 'Pay Now'}
                    </button>
                    <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#999' }}> Secure Mock Payment (2s delay)</p>
                </div>
            )}
        </div>
    );
}
