"use client";
import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import api, { unwrap } from '@/lib/api';

function DashboardContent() {
    const [user, setUser] = useState<any>(null);
    const [bookings, setBookings] = useState([]);
    const [activities, setActivities] = useState([]);
    const [gearItems, setGearItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isApproved, setIsApproved] = useState(false);
    const [activeTab, setActiveTab] = useState('overview'); // overview, gear
    const router = useRouter();
    const searchParams = useSearchParams();

    useEffect(() => {
        const tabParam = searchParams.get('tab');
        if (tabParam) setActiveTab(tabParam);
    }, [searchParams]);

    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('strapi_jwt');
            const userStr = localStorage.getItem('strapi_user');

            if (!token || !userStr) {
                router.push('/login');
                return;
            }

            const userData = JSON.parse(userStr);
            if (userData.role !== 'provider') {
                alert('Access Denied: Providers only.');
                router.push('/');
                return;
            }

            setUser(userData);

            // Check Approval Status from session data (updated on login)
            if (userData.providerProfile && userData.providerProfile.isApproved) {
                setIsApproved(true);
                await fetchData(userData, token);
            } else {
                setIsApproved(false);
            }

            setLoading(false);
        };

        checkAuth();
    }, [router]);

    const fetchData = async (userData: any, token: string) => {
        try {
            // Activities - Fetch All and Filter (Client-side for now)
            // Ideally backend should have /activities/me
            const actRes = await api.get('/activities', {
                headers: { Authorization: `Bearer ${token}` }
            });
            const allActivities = unwrap<any[]>(actRes.data);
            const myActivities = allActivities.filter((a: any) =>
                a.providerId === userData.providerProfile?.id
            );
            setActivities(myActivities);

            // Bookings - Fetch from /bookings (Controller filters for provider)
            const bookRes = await api.get('/bookings', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setBookings(unwrap<any[]>(bookRes.data));

            // Gear - Fetch All and Filter
            const gearRes = await api.get('/gear', {
                headers: { Authorization: `Bearer ${token}` }
            });
            const allGear = unwrap<any[]>(gearRes.data);
            const myGear = allGear.filter((g: any) => g.ownerId === userData.id);
            setGearItems(myGear);

        } catch (err: any) {
            console.error('Dashboard fetch error:', err);
        }
    };

    const handleDeleteGear = async (id: number) => {
        if (!confirm('Are you sure you want to delete this listing?')) return;
        try {
            const token = localStorage.getItem('strapi_jwt');
            await api.delete(`/gear/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setGearItems(gearItems.filter((g: any) => g.id !== id));
        } catch (err: any) {
            alert('Failed to delete item');
        }
    };

    const switchTab = (tab: string) => {
        setActiveTab(tab);
        router.push(`/provider/dashboard?tab=${tab}`);
    };

    if (loading) return <div className="container section">Loading Dashboard...</div>;

    if (!isApproved) {
        return (
            <div className="container section" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <div style={{ fontSize: '4rem', marginBottom: '2rem' }}>⏳</div>
                <h1>Your Account is Under Review</h1>
                <p style={{ marginTop: '1rem', color: '#666' }}>
                    Thank you for signing up. Our team is verifying your credentials.<br />
                    You will receive an email once your provider account is active.
                </p>
                <button onClick={() => router.push('/')} className="btn btn-outline" style={{ marginTop: '2rem' }}>Return to Home</button>
            </div>
        );
    }

    // Calculate Earnings (Mock)
    const confirmedBookings = bookings.filter((b: any) => b.status === 'confirmed');
    const earnings = confirmedBookings.reduce((acc, b: any) => acc + (Number(b.totalPrice) || 0), 0);

    return (
        <div className="container section">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 className="text-3xl font-bold">Provider Dashboard</h1>
                    <p className="text-gray-500">Welcome, {user.name || user.companyName}</p>
                </div>
                <div className="card" style={{ padding: '1rem', backgroundColor: 'var(--color-sand)', minWidth: '200px', textAlign: 'center' }}>
                    <h3>Total Earnings</h3>
                    <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{earnings.toFixed(2)} MAD</p>
                </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid #eee', marginBottom: '2rem' }}>
                <button
                    onClick={() => switchTab('overview')}
                    style={{ padding: '1rem', borderBottom: activeTab === 'overview' ? '2px solid var(--color-primary)' : 'none', fontWeight: activeTab === 'overview' ? 700 : 400, background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>
                    Overview (Activities & Bookings)
                </button>
                <button
                    onClick={() => switchTab('gear')}
                    style={{ padding: '1rem', borderBottom: activeTab === 'gear' ? '2px solid var(--color-primary)' : 'none', fontWeight: activeTab === 'gear' ? 700 : 400, background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>
                    My Gear
                </button>
            </div>

            {activeTab === 'overview' && (
                <>
                    {/* Activities Section */}
                    <div style={{ marginBottom: '3rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <h2 className="text-xl font-bold">My Activities</h2>
                            <button className="btn btn-primary" onClick={() => alert('Feature coming soon!')}>+ New Activity</button>
                        </div>
                        {activities.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {activities.map((act: any) => (
                                    <div key={act.id} className="card card-content">
                                        <h3 className="font-bold text-lg">{act.title}</h3>
                                        <p className="text-primary font-bold">{act.price} MAD</p>
                                        <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                                            <button className="btn btn-outline text-sm py-1">Edit</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500">You haven&apos;t listed any activities yet.</p>
                        )}
                    </div>

                    {/* Bookings Section */}
                    <div>
                        <h2 className="text-xl font-bold mb-4">Upcoming Bookings</h2>
                        {bookings.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                                    <thead>
                                        <tr style={{ backgroundColor: '#f4f4f4', textAlign: 'left' }}>
                                            <th style={{ padding: '1rem' }}>Activity</th>
                                            <th style={{ padding: '1rem' }}>Customer</th>
                                            <th style={{ padding: '1rem' }}>Date</th>
                                            <th style={{ padding: '1rem' }}>Participants</th>
                                            <th style={{ padding: '1rem' }}>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {bookings.map((booking: any) => (
                                            <tr key={booking.id} style={{ borderBottom: '1px solid #eee' }}>
                                                <td style={{ padding: '1rem' }}>{booking.activity?.title || 'Unknown Activity'}</td>
                                                <td style={{ padding: '1rem' }}>{booking.user?.name || booking.user?.email || 'Guest'}</td>
                                                <td style={{ padding: '1rem' }}>
                                                    {new Date(booking.date).toLocaleDateString()} at {new Date(booking.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </td>
                                                <td style={{ padding: '1rem' }}>{booking.participants}</td>
                                                <td style={{ padding: '1rem' }}>
                                                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                                        booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                            'bg-red-100 text-red-800'
                                                        }`}>
                                                        {booking.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="text-gray-500">No bookings found.</p>
                        )}
                    </div>
                </>
            )}

            {activeTab === 'gear' && (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h2 className="text-xl font-bold">My Gear Listings</h2>
                        <Link href="/sell-gear" className="btn btn-primary">+ Sell Gear</Link>
                    </div>

                    {gearItems.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {gearItems.map((item: any) => (
                                <div key={item.id} className="card">
                                    <div style={{ height: '180px', background: '#eee', position: 'relative' }}>
                                        {item.images && item.images.length > 0 && (
                                            <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" />
                                        )}
                                        {item.isAvailable === false && (
                                            <span style={{ position: 'absolute', top: 10, right: 10, background: 'red', color: 'white', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold' }}>SOLD</span>
                                        )}
                                    </div>
                                    <div className="card-content">
                                        <h3 className="font-bold text-lg">{item.title}</h3>
                                        <p className="text-primary font-bold">{item.price} MAD</p>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                                            <button className="btn btn-outline text-sm py-1">Edit</button>
                                            <button className="btn btn-outline text-sm py-1 border-red-500 text-red-500 hover:bg-red-50" onClick={() => handleDeleteGear(item.id)}>Delete</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500">No gear listed yet. Start selling!</p>
                    )}
                </div>
            )}
        </div>
    );
}

export default function Page() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <DashboardContent />
        </Suspense>
    );
}
