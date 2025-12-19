"use client";
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Activity } from '@/lib/api';
import ActivityCard from '@/components/ActivityCard';
import { useRef } from 'react';

interface FeaturedActivitiesProps {
    activities: Activity[];
}

export default function FeaturedActivities({ activities }: FeaturedActivitiesProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = 300;
            current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
        }
    };

    if (!activities || activities.length === 0) return null;

    return (
        <div className="relative group">
            {/* Scroll Buttons */}
            <button onClick={() => scroll('left')} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 w-10 h-10 bg-white dark:bg-navy-800 rounded-full shadow-xl flex items-center justify-center text-navy-900 dark:text-white hover:bg-cyan-500 hover:text-white transition-all opacity-0 group-hover:opacity-100 border border-slate-100 dark:border-white/10">
                <ArrowLeft size={18} />
            </button>
            <button onClick={() => scroll('right')} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 w-10 h-10 bg-white dark:bg-navy-800 rounded-full shadow-xl flex items-center justify-center text-navy-900 dark:text-white hover:bg-cyan-500 hover:text-white transition-all opacity-0 group-hover:opacity-100 border border-slate-100 dark:border-white/10">
                <ArrowRight size={18} />
            </button>

            <div
                ref={scrollRef}
                className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory mask-fade-right"
            >
                {activities.map((activity) => (
                    <div key={activity.id} className="min-w-[300px] md:min-w-[340px] snap-center">
                        <ActivityCard activity={activity} />
                    </div>
                ))}
            </div>
        </div>
    );
}

