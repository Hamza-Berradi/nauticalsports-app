"use client";
import Link from 'next/link';
import NextImage from 'next/image';
import { Star, MapPin, Clock, Wind, ArrowRight, Heart } from 'lucide-react';
import { Activity, api } from '@/lib/api';
import { useState, useEffect } from 'react';

interface ActivityCardProps {
    activity: Activity;
}

export default function ActivityCard({ activity }: ActivityCardProps) {
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const checkStatus = async () => {
            const token = localStorage.getItem('strapi_jwt');
            if (!token) return;
            try {
                const res = await api.get(`/wishlist/check?activityId=${activity.id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setIsWishlisted(res.data.isWishlisted);
            } catch (err) {
                // ignore
            }
        };
        checkStatus();
    }, [activity.id]);

    const toggleWishlist = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        const token = localStorage.getItem('strapi_jwt');
        if (!token) {
            alert('Please login to save favorites');
            return;
        }

        setLoading(true);
        try {
            await api.post('/wishlist/toggle', { activityId: activity.id }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setIsWishlisted(!isWishlisted);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Link href={`/activities/${activity.slug}`} className="group flex flex-col h-full bg-[#0f172a]/80 rounded-3xl overflow-hidden border border-white/5 hover:border-cyan-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-900/20 relative backdrop-blur-xl">
            <div className="h-64 overflow-hidden relative">
                {activity.images && activity.images.length > 0 ? (
                    <NextImage
                        src={activity.images[0]}
                        alt={activity.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                ) : (
                    <div className="w-full h-full bg-navy-900 flex items-center justify-center text-slate-700">
                        <Wind size={48} />
                    </div>
                )}

                <button
                    onClick={toggleWishlist}
                    className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/40 backdrop-blur-md hover:bg-white text-white hover:text-red-500 transition-all duration-300"
                >
                    <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} className={isWishlisted ? "text-red-500" : ""} />
                </button>

                <div className="absolute top-4 left-4 bg-[#020617]/80 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold text-white uppercase tracking-wide shadow-lg border border-white/10 flex items-center gap-1.5">
                    <Star size={10} className="text-orange-500" fill="currentColor" /> 4.9
                </div>
            </div>

            <div className="p-6 flex-1 flex flex-col relative">
                <div className="flex items-center gap-3 text-[10px] text-slate-400 mb-4 uppercase font-bold tracking-widest">
                    <span className="flex items-center gap-1.5 text-cyan-400">
                        <MapPin size={12} /> {activity.location?.name || activity.destination?.name || 'Morocco'}
                    </span>
                    <span className="text-slate-700">•</span>
                    <span className="flex items-center gap-1.5">
                        <Clock size={12} /> {Math.ceil(activity.durationMinutes / 60)}h
                    </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 leading-snug group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {activity.title}
                </h3>

                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                    <div>
                        <span className="text-[9px] uppercase text-slate-500 font-bold block mb-0.5">Starting From</span>
                        <span className="text-2xl font-black text-white">MAD {activity.price}</span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white group-hover:bg-cyan-500 group-hover:text-navy-900 transition-all duration-300">
                        <ArrowRight size={18} />
                    </div>
                </div>
            </div>
        </Link>
    );
}
