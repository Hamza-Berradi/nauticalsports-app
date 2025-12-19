
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Calendar, MapPin, ArrowRight, Users, Clock, Trophy, Anchor, Trash2, PartyPopper } from 'lucide-react';
import Link from 'next/link';

// Mock Data for Events
const EVENTS = [
    {
        id: 1,
        title: "Dakhla Kitesurf World Cup",
        date: "2024-09-24",
        location: "Dakhla Lagoon",
        category: "Competition",
        description: "The world's best riders compete in freestyle and strapless wave disciplines.",
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
        attendees: 1500,
        type: 'race'
    },
    {
        id: 2,
        title: "Taghazout Surf Cleanup",
        date: "2024-06-08",
        location: "Anchor Point, Taghazout",
        category: "Community",
        description: "Join the local community for a beach cleanup followed by a sunset surf session.",
        image: "https://images.unsplash.com/photo-1618477461853-586eff53f204?auto=format&fit=crop&w=1200&q=80",
        attendees: 45,
        type: 'cleanup'
    },
    {
        id: 3,
        title: "Essaouira Wind Fest",
        date: "2024-07-15",
        location: "Essaouira Bay",
        category: "Festival",
        description: "A week-long celebration of wind sports, music, and Moroccan culture.",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
        attendees: 3000,
        type: 'festival'
    },
    {
        id: 4,
        title: "Beginner Surf Meetup",
        date: "2024-05-20",
        location: "Imsouane",
        category: "Meetup",
        description: "Connect with other beginners, share tips, and catch the legendary long waves.",
        image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1200&q=80",
        attendees: 20,
        type: 'meetup'
    }
];

export default function EventsPage() {
    return (
        <div className="bg-[#050A1B] min-h-screen font-sans text-white">
            
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1533240332313-0dbdd31c16ca?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-[#050A1B]/0 via-[#050A1B]/80 to-[#050A1B]"></div>
                
                <div className="container relative z-10 px-6 mx-auto text-center">
                    <span className="text-teal-400 font-bold uppercase tracking-[0.2em] text-xs mb-4 block animate-in fade-in slide-in-from-bottom-4 duration-700">Community Gatherings</span>
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight leading-tight animate-in fade-in slide-in-from-bottom-6 duration-1000">
                        Upcoming <span className="text-teal-400">Events.</span>
                    </h1>
                    <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
                        From world-class competitions to local beach cleanups. Connect with the tribe.
                    </p>
                </div>
            </section>

            {/* Events Grid */}
            <section className="pb-20">
                <div className="container px-6 mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {EVENTS.map((event) => (
                            <div key={event.id} className="group bg-[#0f172a] rounded-[2rem] border border-white/5 overflow-hidden hover:border-teal-400/30 transition-all duration-300 hover:-translate-y-1">
                                <div className="h-64 relative overflow-hidden">
                                    <img 
                                        src={event.image} 
                                        alt={event.title} 
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute top-4 left-4 flex gap-2">
                                        <span className="bg-[#050A1B]/90 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10 flex items-center gap-1">
                                            {event.type === 'race' && <Trophy size={10} className="text-yellow-400" />}
                                            {event.type === 'cleanup' && <Trash2 size={10} className="text-green-400" />}
                                            {event.type === 'festival' && <PartyPopper size={10} className="text-purple-400" />}
                                            {event.type === 'meetup' && <Users size={10} className="text-blue-400" />}
                                            {event.category}
                                        </span>
                                    </div>
                                    <div className="absolute bottom-4 left-4 bg-[#050A1B]/90 backdrop-blur-md text-teal-400 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest border border-teal-400/20 shadow-lg">
                                        {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    </div>
                                </div>
                                
                                <div className="p-8">
                                    <h3 className="text-2xl font-black text-white mb-4 group-hover:text-teal-400 transition-colors">{event.title}</h3>
                                    
                                    <div className="flex flex-col gap-3 mb-6">
                                        <div className="flex items-center gap-2 text-slate-400 text-sm font-medium">
                                            <MapPin size={16} className="text-slate-500" /> {event.location}
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-400 text-sm font-medium">
                                            <Users size={16} className="text-slate-500" /> {event.attendees} Attending
                                        </div>
                                    </div>
                                    
                                    <p className="text-slate-400 text-sm leading-relaxed mb-8 line-clamp-2">
                                        {event.description}
                                    </p>
                                    
                                    <div className="flex items-center justify-between pt-6 border-t border-white/5">
                                        <button className="text-teal-400 text-xs font-black uppercase tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all">
                                            View Details <ArrowRight size={14} />
                                        </button>
                                        <button className="bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-colors border border-white/10">
                                            RSVP
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    <div className="mt-20 text-center">
                        <div className="inline-block p-8 rounded-3xl bg-[#0f172a] border border-white/5 max-w-2xl">
                            <h3 className="text-2xl font-black text-white mb-4">Host an Event?</h3>
                            <p className="text-slate-400 mb-6">
                                Organize a beach cleanup, a local competition, or a social meetup. We help you reach the community.
                            </p>
                            <button className="bg-teal-400 hover:bg-teal-300 text-[#050A1B] px-8 py-3 rounded-xl font-black uppercase tracking-widest text-xs transition-all shadow-lg shadow-teal-400/20">
                                Submit Event
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
