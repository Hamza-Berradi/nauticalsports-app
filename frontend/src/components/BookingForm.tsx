import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import PaymentModal from './PaymentModal';
import { useAuthStore } from '@/store/auth';
import { Calendar, Users, Wallet } from 'lucide-react';

export default function BookingForm({ activityId, price }: { activityId: number, price: number }) {
    const [date, setDate] = useState('');
    const [participants, setParticipants] = useState(1);
    const [showPayment, setShowPayment] = useState(false);
    const { isAuthenticated, user } = useAuthStore();
    const router = useRouter();

    // Removed useEffect for manual token check - relying on store

    const [currentBookingId, setCurrentBookingId] = useState<string | null>(null);

    const handleInitiateBooking = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!isAuthenticated) {
            router.push('/login');
            return;
        }

        if (!date) {
            alert('Please select a date');
            return;
        }

        try {
            // Create PENDING Booking first
            const res = await api.post('/bookings', {
                activity: { connect: { id: activityId } },
                date: new Date(date),
                participants: Number(participants),
                status: 'pending',
                paymentStatus: 'pending',
                referralCode: localStorage.getItem('referralCode') || undefined
            });

            setCurrentBookingId(res.data.id);
            setShowPayment(true);
        } catch (error) {
            console.error('Failed to create initial booking', error);
            alert('Booking initiation failed.');
        }
    };

    const handlePaymentSuccess = () => {
        // PaymentModal already confirmed the payment on backend
        router.push('/dashboard/customer');
    };

    // ...

    {
        showPayment && currentBookingId && (
            <PaymentModal
                bookingId={currentBookingId}
                amount={price * participants}
                onSuccess={handlePaymentSuccess}
                onCancel={() => setShowPayment(false)}
            />
        )
    }
}
