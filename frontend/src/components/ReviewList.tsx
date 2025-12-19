import { Star, User } from 'lucide-react';

export default function ReviewList({ reviews }: { reviews: any[] }) {
    if (!reviews || reviews.length === 0) {
        return (
            <div className="py-12 bg-white/5 rounded-2xl border border-white/5 text-center">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-600">
                    <Star size={24} />
                </div>
                <h3 className="text-white font-bold mb-2">No Reviews Yet</h3>
                <p className="text-slate-500 text-sm">Be the first to share your experience with the community.</p>
            </div>
        );
    }

    // Calculate Average
    const total = reviews.reduce((acc, r: any) => acc + r.rating, 0);
    const average = (total / reviews.length).toFixed(1);

    return (
        <div className="mt-16">
            <div className="flex items-center justify-between mb-10 border-b border-white/5 pb-8">
                <div>
                    <h3 className="text-2xl font-black text-white mb-1">Community Reviews</h3>
                    <p className="text-slate-400 text-sm">{reviews.length} verified experiences</p>
                </div>
                <div className="flex flex-col items-end">
                    <span className="flex items-center gap-2 text-4xl font-black text-white">
                        {average} <Star size={24} className="fill-orange-500 text-orange-500" />
                    </span>
                    <span className="text-orange-400 text-xs font-bold uppercase tracking-widest mt-1">Excellent</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {reviews.map((review: any) => (
                    <div key={review.id} className="bg-[#0f172a] p-8 rounded-3xl border border-white/5 hover:border-white/10 transition-colors group">
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20">
                                    <User size={16} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white text-sm">
                                        {review.user?.name || review.user?.email || 'Nautical Member'}
                                    </h4>
                                    <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Verified Booker</span>
                                </div>
                            </div>
                            <span className="text-slate-600 text-xs font-medium">
                                {new Date(review.createdAt).toLocaleDateString()}
                            </span>
                        </div>

                        <div className="flex gap-0.5 text-orange-500 mb-4">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={14} className={i < review.rating ? "fill-orange-500" : "fill-none text-slate-700"} />
                            ))}
                        </div>

                        <p className="text-slate-300 leading-relaxed text-sm font-light">
                            "{review.comment}"
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
