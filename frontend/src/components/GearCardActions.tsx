"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

export default function GearCardActions({ item }: { item: any }) {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem('strapi_user');
        if (stored) setUser(JSON.parse(stored));
    }, []);

    const handleBuy = async () => {
        if (!user) {
            router.push('/login?redirect=/marketplace');
            return;
        }
        if (!confirm(`Confirm purchase of ${item.attributes.title} for ${item.attributes.price} MAD?`)) return;

        setLoading(true);
        try {
            const token = localStorage.getItem('strapi_jwt');
            const res = await api.post(`/gear-items/${item.id}/buy`, {
                buyerEmail: user.email
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (res.data.success) {
                alert('Purchase successful! Item marked as sold.');
                router.refresh();
            }
        } catch (err) {
            console.error(err);
            alert('Purchase failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (item.attributes.is_sold) {
        return (
            <button className="btn btn-outline" disabled style={{ width: '100%', padding: '0.6rem', opacity: 0.5, cursor: 'not-allowed' }}>
                Sold Out
            </button>
        );
    }

    if (!user) {
        return (
            <button onClick={() => router.push('/login?redirect=/marketplace')} className="btn btn-primary" style={{ width: '100%', padding: '0.6rem', backgroundColor: '#555', borderColor: '#555' }}>
                Login to Buy
            </button>
        );
    }

    return (
        <button onClick={handleBuy} disabled={loading} className="btn btn-primary" style={{ width: '100%', padding: '0.6rem' }}>
            {loading ? 'Processing...' : 'Buy Now'}
        </button>
    );
}
