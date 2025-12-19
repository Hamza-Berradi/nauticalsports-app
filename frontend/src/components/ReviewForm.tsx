"use client";
import { useState, useEffect } from 'react';
import api, { unwrap } from '@/lib/api';
import { useAuthStore } from '@/store/auth';

export default function ReviewForm({ activityId }: { activityId: string }) {
    const [eligibleBooking, setEligibleBooking] = useState<any>(null);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const [checking, setChecking] = useState(true);
    const { user, isAuthenticated } = useAuthStore();

    useEffect(() => {
        const checkEligibility = async () => {
            if (!isAuthenticated || !user) {
                setChecking(false);
                return;
            }

            try {
                // Fetch all bookings for user (backend ignores params for now)
                const res = await api.get('/bookings');
                const bookings = unwrap<any[]>(res.data);

                // Filter client side
                const relevant = bookings.filter((b: any) =>
                    // Ensure type compatibility if IDs are different types
                    String(b.activityId) === String(activityId) && (b.status === 'confirmed' || b.status === 'completed')
                );

                if (relevant.length > 0) {
                    setEligibleBooking(relevant[0]);
                }
            } catch (err) {
                console.error('Eligibility check failed', err);
            } finally {
                setChecking(false);
            }
        };

        checkEligibility();
    }, [activityId, isAuthenticated, user]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            await api.post('/reviews', {
                rating: Number(rating),
                comment: comment,
                bookingId: eligibleBooking.id
            });
            setSuccess(true);
        } catch (err) {
            console.error('Review submission error', err);
            alert('Failed to submit review.');
        } finally {
            setSubmitting(false);
        }
    };

    if (checking) return null;
    if (!eligibleBooking) return null; // Don't show if not eligible
    if (success) return <div className="card" style={{ padding: '1.5rem', marginTop: '2rem', backgroundColor: '#d4edda', color: '#155724' }}>Thank you for your review!</div>;

    return (
        <div className="bg-white p-6 mt-8 rounded-2xl border border-cyan-100 shadow-lg shadow-cyan-500/5">
            <h3 className="text-xl font-bold text-navy-900 mb-2">Write a Review</h3>
            <p className="text-slate-500 text-sm mb-6">
                How was your experience with this activity?
            </p>
            <form onSubmit={handleSubmit}>
                <div className="mb-6">
                    <label className="block text-xs font-bold uppercase text-navy-900 mb-2">Rating</label>
                    <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map(star => (
                            <button
                                key={star}
                                type="button"
                                onClick={() => setRating(star)}
                                className={`text-2xl focus:outline-none transition-transform hover:scale-110 ${star <= rating ? 'text-orange-400' : 'text-slate-200'}`}
                            >
                                ★
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mb-6">
                    <label className="block text-xs font-bold uppercase text-navy-900 mb-2">Comment</label>
                    <textarea
                        value={comment}
                        onChange={e => setComment(e.target.value)}
                        required
                        className="w-full min-h-[100px] p-4 rounded-xl border border-slate-200 text-sm focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all placeholder:text-slate-300"
                        placeholder="Share your thoughts..."
                    />
                </div>

                <button type="submit" className="btn bg-navy-900 text-white hover:bg-orange-500 transition-colors px-6 py-3 rounded-xl text-sm font-bold shadow-lg" disabled={submitting}>
                    {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
            </form>
        </div>
    );
}
