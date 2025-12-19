"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

export default function SellGearPage() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        gear_type: 'Kite',
        condition: 'Used',
        // location logic would require fetching destinations, skipping for brevity in this step, defaulting to null or handling later
    });

    useEffect(() => {
        const storedUser = localStorage.getItem('strapi_user');
        if (!storedUser) {
            router.push('/login?redirect=/sell-gear');
            return;
        }
        const parsed = JSON.parse(storedUser);
        if (parsed.user_role !== 'provider') {
            alert('Only verified providers can list gear. Please upgrade your account.');
            router.push('/dashboard');
        }
        setUser(parsed);
    }, [router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/gear-items', {
                data: {
                    ...formData,
                    provider: user.id,
                    is_verified: false,
                    is_sold: false,
                    publishedAt: new Date(), // Auto publish for MVP
                }
            });
            alert('Gear listed successfully!');
            router.push('/provider/dashboard?tab=gear');
        } catch (err: any) {
            console.error(err);
            alert('Failed to list gear.');
        } finally {
            setLoading(false);
        }
    };

    if (!user) return <div className="container section">Loading...</div>;

    return (
        <div className="container section">
            <div style={{ maxWidth: '600px', margin: '0 auto', background: 'white', padding: '2rem', borderRadius: '16px', boxShadow: 'var(--shadow-soft)' }}>
                <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Sell Your Gear</h1>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Title</label>
                        <input
                            type="text"
                            className="input-field"
                            required
                            placeholder="e.g. North Orbit 2024 9m"
                            value={formData.title}
                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Type</label>
                            <select className="input-field" value={formData.gear_type} onChange={e => setFormData({ ...formData, gear_type: e.target.value })}>
                                <option value="Kite">Kite</option>
                                <option value="Board">Board</option>
                                <option value="Wetsuit">Wetsuit</option>
                                <option value="Accessory">Accessory</option>
                            </select>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Condition</label>
                            <select className="input-field" value={formData.condition} onChange={e => setFormData({ ...formData, condition: e.target.value })}>
                                <option value="New">New</option>
                                <option value="Mint">Mint</option>
                                <option value="Used">Used</option>
                                <option value="Fair">Fair</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Price (MAD)</label>
                        <input
                            type="number"
                            className="input-field"
                            required
                            placeholder="0.00"
                            value={formData.price}
                            onChange={e => setFormData({ ...formData, price: e.target.value })}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Description</label>
                        <textarea
                            className="input-field"
                            rows={4}
                            placeholder="Describe the item condition, year, etc."
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: '1rem' }}>
                        {loading ? 'Listing...' : 'Submit Listing'}
                    </button>
                </form>
            </div>
        </div>
    );
}

