"use client";
import { Search, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function StickySearchBar() {
    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const heroHeight = window.innerHeight * 0.8; // Approx hero height
            setIsSticky(window.scrollY > 100);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className={`w-full z-40 transition-all duration-300 ${isSticky ? 'fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md shadow-lg py-4' : 'absolute bottom-[-30px] left-0 right-0'}`}>
            <div className="container mx-auto px-4">
                <div className={`max-w-4xl mx-auto bg-white dark:bg-navy-900 border border-slate-200 dark:border-white/10 rounded-full p-2 flex flex-col md:flex-row shadow-2xl transition-all ${isSticky ? 'scale-95' : 'scale-100'}`}>

                    <div className="flex-1 flex items-center px-6 py-3 border-b md:border-b-0 md:border-r border-slate-200 dark:border-white/10">
                        <div className="mr-3 text-cyan-500"><Search size={18} /></div>
                        <div className="text-left w-full">
                            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Discipline</label>
                            <input type="text" placeholder="Kitesurf..." className="w-full text-navy-900 dark:text-white font-bold outline-none placeholder:font-medium placeholder:text-slate-400 bg-transparent text-sm" />
                        </div>
                    </div>

                    <div className="flex-1 flex items-center px-6 py-3 border-b md:border-b-0 md:border-r border-slate-200 dark:border-white/10">
                        <div className="mr-3 text-cyan-500"><MapPin size={18} /></div>
                        <div className="text-left w-full">
                            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Location</label>
                            <select className="w-full text-navy-900 dark:text-white font-bold outline-none bg-transparent text-sm -ml-1 cursor-pointer">
                                <option>Any Destination</option>
                                <option>Dakhla Lagoon</option>
                                <option>Taghazout Bay</option>
                                <option>Essaouira</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex-1 flex items-center px-6 py-3">
                        <div className="mr-3 text-cyan-500"><Calendar size={18} /></div>
                        <div className="text-left w-full">
                            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Date</label>
                            <input type="date" className="w-full text-navy-900 dark:text-white font-bold outline-none bg-transparent text-sm uppercase" />
                        </div>
                    </div>

                    <div className="p-1">
                        <button className="h-full w-full md:w-auto bg-cyan-600 hover:bg-cyan-500 text-white rounded-full px-8 py-4 font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-2 group shadow-lg shadow-cyan-500/20">
                            Search <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
