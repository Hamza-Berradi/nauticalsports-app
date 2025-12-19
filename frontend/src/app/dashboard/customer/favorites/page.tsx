"use client";
import { useEffect, useState } from 'react';
import api, { unwrap } from '@/lib/api';
import DashboardLayout from '@/components/DashboardLayout';
import ActivityCard from '@/components/ActivityCard';
import { Heart } from 'lucide-react';


export const dynamic = 'force-dynamic';
export default function FavoritesPage() {
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFavorites = async () => {
            try {
                const res = await api.get('/user/favorites');
                setFavorites(unwrap(res.data));
            } catch (err: any) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchFavorites();
    }, []);

    return (
        <DashboardLayout role="customer">
            <div className="mb-10">
                <span className="text-cyan-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-2 block">Saved</span>
                <h1 className="text-4xl font-black text-white tracking-tight">Favorites</h1>
            </div>

            {loading ? (
                <div className="flex items-center justify-center p-20">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-400"></div>
                </div>
            ) : favorites.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {favorites.map((item: any) => (
                        <ActivityCard key={item.id} activity={item.activity} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
                    <Heart className="mx-auto text-slate-600 mb-4" size={48} />
                    <h3 className="text-lg font-bold text-white">Empty Wishlist</h3>
                    <p className="text-slate-500 text-sm">Save activities you love to view them here later.</p>
                </div>
            )}
        </DashboardLayout>
    );
}

