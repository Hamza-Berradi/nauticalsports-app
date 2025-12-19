"use client";
import { useEffect, useState } from 'react';
import api, { unwrap } from '@/lib/api';
import DashboardLayout from '@/components/DashboardLayout';
import { Star, MessageSquare } from 'lucide-react';


export const dynamic = 'force-dynamic';
export default function MyReviewsPage() {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const res = await api.get('/reviews/my-reviews');
                setReviews(unwrap(res.data));
            } catch (err: any) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchReviews();
    }, []);

    return (
        <DashboardLayout role="customer">
            <div className="mb-10">
                <span className="text-cyan-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-2 block">History</span>
                <h1 className="text-4xl font-black text-white tracking-tight">My Reviews</h1>
            </div>

            {loading ? (
                <div className="flex items-center justify-center p-20">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-400"></div>
                </div>
            ) : reviews.length > 0 ? (
                <div className="grid gap-6">
                    {reviews.map((review: any) => (
                        <div key={review.id} className="bg-[#0f172a]/80 backdrop-blur-xl rounded-2xl p-6 border border-white/5 shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-lg font-black text-white mb-1">{review.activity?.title}</h3>
                                    <div className="flex items-center gap-1 text-cyan-500">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "text-cyan-500" : "text-slate-700"} />
                                        ))}
                                    </div>
                                </div>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{new Date(review.createdAt).toLocaleDateString()}</span>
                            </div>
                            <p className="text-slate-300 text-sm italic">"{review.comment}"</p>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
                    <MessageSquare className="mx-auto text-slate-600 mb-4" size={48} />
                    <h3 className="text-lg font-bold text-white">No Reviews Yet</h3>
                    <p className="text-slate-500 text-sm">Reviews you write after your activities will appear here.</p>
                </div>
            )}
        </DashboardLayout>
    );
}

