import Link from 'next/link';
import api, { unwrap } from '@/lib/api';
import ActivityCard from '@/components/ActivityCard';
import { MapPin, Wind, Sun, Info } from 'lucide-react';

export const dynamic = 'force-dynamic';

async function getDestination(id: string) {
    try {
        const res = await api.get(`/destinations/${id}`);
        return unwrap<any>(res.data);
    } catch (err) {
        return null;
    }
}

async function getDestinationActivities(id: string) {
    try {
        // Mock query - in real app filter by destinationId
        const res = await api.get('/activities');
        const all = unwrap<any[]>(res.data);
        // If API supported filter, we'd use it. For now filter purely by assumption or return all
        // Assuming backend works or returning all for demo
        return all;
    } catch (err: any) {
        return [];
    }
}

export default async function DestinationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    // Navigate params Promise for Next.js 15+
    const { slug } = await params;
    const destination = await getDestination(slug);
    const activities = await getDestinationActivities(slug);

    // Pass slug as number if needed by filter logic (previous code used Number(params.slug))
    const destinationId = Number(slug);

    if (!destination) return <div>Destination not found</div>;

    const filteredActivities = activities.filter((a: any) => a.destinationId === destinationId || !a.destinationId);

    // Fetch Weather Logic (Server Side)
    // Use Weather Data from Backend if available, else fallback or mock
    const weather = destination.weather || {
        currentTemp: 22,
        wind: 15,
        min: 18,
        max: 26,
        condition: 'Sunny'
    };

    return (
        <div className="bg-slate-50 dark:bg-[#020617] min-h-screen pb-24 font-inter transition-colors duration-300">
            {/* Hero Header */}
            <div className="relative h-[60vh] w-full overflow-hidden flex items-end">
                <img
                    src={destination.coverImage || "https://images.unsplash.com/photo-1540206351-d6465b3ac5c1"}
                    alt={destination.name}
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 dark:from-[#020617] via-navy-900/40 dark:via-[#020617]/40 to-transparent"></div>

                <div className="container px-4 relative z-10 py-16">
                    <span className="text-cyan-400 font-bold uppercase tracking-widest text-sm mb-2 block flex items-center gap-2">
                        <MapPin size={16} /> {destination.region}
                    </span>
                    <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-tight tracking-tighter">
                        {destination.name}
                    </h1>
                    <p className="text-xl text-slate-200 max-w-2xl leading-relaxed font-light">
                        {destination.description || 'Discover one of the best watersports locations in the world. Perfect wind conditions, endless beaches, and a vibrant community.'}
                    </p>
                </div>
            </div>

            {/* Weather / Stats Bar */}
            <div className="bg-navy-900 dark:bg-[#0f172a] border-b border-white/5 py-8">
                <div className="container px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="flex items-center gap-4 border-r border-white/10">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-cyan-400">
                            <Wind size={20} />
                        </div>
                        <div>
                            <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Current Wind</div>
                            <div className="text-white font-bold">{weather ? `${weather.wind} km/h` : '15-25 Knots'}</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 border-r border-white/10">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-orange-400">
                            <Sun size={20} />
                        </div>
                        <div>
                            <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Temperature</div>
                            <div className="text-white font-bold">{weather.currentTemp || weather.temp}°C</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 border-r border-white/10">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-blue-400">
                            <MapPin size={20} />
                        </div>
                        <div>
                            <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Dominant Wind</div>
                            <div className="text-white font-bold">N / NE (Sideshore)</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-green-400">
                            <Info size={20} />
                        </div>
                        <div>
                            <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Prime Season</div>
                            <div className="text-white font-bold">May - October</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content & Activities */}
            <div className="container px-4 py-16">
                <div className="flex justify-between items-end mb-8">
                    <h2 className="text-3xl font-black text-navy-900 dark:text-white">Experiences in {destination.name}</h2>
                    <Link href="/activities" className="text-sm font-bold text-orange-500 hover:text-orange-600 uppercase tracking-wider">View All</Link>
                </div>

                {filteredActivities.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {filteredActivities.map((activity: any) => (
                            <ActivityCard key={activity.id} activity={activity} />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white dark:bg-[#0f172a] p-12 text-center rounded-2xl shadow-sm border border-slate-100 dark:border-white/5">
                        <p className="text-slate-500 dark:text-slate-400">No activities listed specifically for this spot yet. Check back soon!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
