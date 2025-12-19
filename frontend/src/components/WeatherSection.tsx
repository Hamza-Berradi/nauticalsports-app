"use client";
import { useEffect, useState } from 'react';
import { Cloud, Wind, Waves, ArrowRight, Sun, Thermometer, Droplets } from 'lucide-react';
import Link from 'next/link';

// Config for main spots
const WEATHER_LOCATIONS = [
    { name: 'Dakhla', lat: 23.7142, lng: -15.9579, icon: Sun, color: 'text-orange-500' },
    { name: 'Taghazout', lat: 30.5426, lng: -9.7112, icon: Waves, color: 'text-blue-500' },
    { name: 'Essaouira', lat: 31.5085, lng: -9.7595, icon: Wind, color: 'text-cyan-500' },
];

export default function WeatherSection() {
    const [weatherData, setWeatherData] = useState<any>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchAll() {
            try {
                const results: any = {};
                for (const loc of WEATHER_LOCATIONS) {
                    // Fetch from Open-Meteo
                    const res = await fetch(
                        `https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lng}&current=temperature_2m,wind_speed_10m`
                    );
                    const data = await res.json();
                    if (data.current) {
                        results[loc.name] = {
                            temp: Math.round(data.current.temperature_2m),
                            wind: Math.round(data.current.wind_speed_10m),
                        };
                    }
                }
                setWeatherData(results);
            } catch (error) {
                console.error("Failed to fetch weather", error);
            } finally {
                setLoading(false);
            }
        }
        fetchAll();
    }, []);

    return (
        <section className="bg-[#020617] border-b border-white/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5"></div>

            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row">
                    {/* Header Col */}
                    <div className="py-8 md:py-10 md:pr-12 md:border-r border-white/5 flex flex-col justify-center min-w-[200px]">
                        <span className="text-cyan-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-2 block flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                            Live Telemetry
                        </span>
                        <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Conditions</h2>
                    </div>

                    {/* Scrolling Strip */}
                    <div className="flex-1 md:overflow-x-auto no-scrollbar flex items-center">
                        <div className="flex divide-y md:divide-y-0 md:divide-x divide-white/5 flex-col md:flex-row w-full">
                            {WEATHER_LOCATIONS.map((loc) => {
                                const data = weatherData[loc.name];
                                const Icon = loc.icon;

                                return (
                                    <div key={loc.name} className="flex-1 p-6 md:p-8 hover:bg-white/[0.02] transition-colors group cursor-pointer min-w-[280px]">
                                        <div className="flex justify-between items-center mb-4">
                                            <span className="text-white font-bold uppercase tracking-wider text-sm">{loc.name}</span>
                                            <Icon size={14} className={loc.color} />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-0.5">Wind</p>
                                                <p className="text-2xl font-mono text-white">
                                                    {loading ? '..' : data?.wind || '--'}
                                                    <span className="text-xs text-slate-500 ml-1">km/h</span> {/* OpenMeteo default is km/h usually unless set */}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-0.5">Temp</p>
                                                <p className="text-2xl font-mono text-white">
                                                    {loading ? '..' : data?.temp || '--'}
                                                    <span className="text-xs text-slate-500 ml-1">°c</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Link Col */}
                    <div className="md:border-l border-white/5 flex items-center justify-center p-6 md:p-0 md:w-32 hover:bg-cyan-500/10 transition-colors group cursor-pointer">
                        <Link href="/destinations" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white group-hover:bg-cyan-400 group-hover:text-navy-900 transition-all">
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
