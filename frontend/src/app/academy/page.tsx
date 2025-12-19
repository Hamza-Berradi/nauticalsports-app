
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { BookOpen, Award, Anchor, ArrowRight, PlayCircle } from 'lucide-react';
import Link from 'next/link';

export default function AcademyPage() {
    return (
        <div className="bg-[#050A1B] min-h-screen font-sans text-white">
            
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-[#050A1B]/0 via-[#050A1B]/80 to-[#050A1B]"></div>
                
                <div className="container relative z-10 px-6 mx-auto text-center">
                    <span className="text-teal-400 font-bold uppercase tracking-[0.2em] text-xs mb-4 block animate-in fade-in slide-in-from-bottom-4 duration-700">Learn from the Pros</span>
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight leading-tight animate-in fade-in slide-in-from-bottom-6 duration-1000">
                        Nautical <span className="text-teal-400">Academy.</span>
                    </h1>
                    <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
                        Master the ocean with expert-led courses, technical guides, and safety certifications. From your first popup to advanced kite loops.
                    </p>
                    
                    <div className="flex justify-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
                        <button className="bg-teal-400 hover:bg-teal-300 text-[#050A1B] px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs transition-all shadow-lg shadow-teal-400/20 hover:scale-105">
                            Start Learning
                        </button>
                        <button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs transition-all hover:scale-105 backdrop-blur-sm">
                            View Certifications
                        </button>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 bg-[#050A1B]">
                <div className="container px-6 mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Card 1 */}
                        <div className="group bg-[#0f172a] border border-white/5 p-8 rounded-3xl hover:border-teal-400/30 transition-all hover:-translate-y-2 duration-300 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
                            <div className="w-14 h-14 bg-[#050A1B] rounded-2xl flex items-center justify-center text-teal-400 mb-6 shadow-xl shadow-black/20 border border-white/5 group-hover:text-teal-300 group-hover:scale-110 transition-transform">
                                <BookOpen size={24} />
                            </div>
                            <h3 className="text-2xl font-black text-white mb-3">Technical Guides</h3>
                            <p className="text-slate-400 text-sm leading-relaxed mb-6">Deep dives into equipment setup, wind theory, and spot analysis. Learn the science behind the sport.</p>
                            <Link href="#" className="inline-flex items-center gap-2 text-teal-400 text-xs font-bold uppercase tracking-widest hover:gap-3 transition-all">
                                Read Guides <ArrowRight size={14} />
                            </Link>
                        </div>

                        {/* Card 2 */}
                        <div className="group bg-[#0f172a] border border-white/5 p-8 rounded-3xl hover:border-teal-400/30 transition-all hover:-translate-y-2 duration-300 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
                            <div className="w-14 h-14 bg-[#050A1B] rounded-2xl flex items-center justify-center text-orange-400 mb-6 shadow-xl shadow-black/20 border border-white/5 group-hover:text-orange-300 group-hover:scale-110 transition-transform">
                                <PlayCircle size={24} />
                            </div>
                            <h3 className="text-2xl font-black text-white mb-3">Video Courses</h3>
                            <p className="text-slate-400 text-sm leading-relaxed mb-6">Step-by-step video progressions from verified pro instructors. Visual learning for visual sports.</p>
                            <Link href="#" className="inline-flex items-center gap-2 text-orange-400 text-xs font-bold uppercase tracking-widest hover:gap-3 transition-all">
                                Watch Now <ArrowRight size={14} />
                            </Link>
                        </div>

                        {/* Card 3 */}
                        <div className="group bg-[#0f172a] border border-white/5 p-8 rounded-3xl hover:border-teal-400/30 transition-all hover:-translate-y-2 duration-300 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
                            <div className="w-14 h-14 bg-[#050A1B] rounded-2xl flex items-center justify-center text-blue-400 mb-6 shadow-xl shadow-black/20 border border-white/5 group-hover:text-blue-300 group-hover:scale-110 transition-transform">
                                <Award size={24} />
                            </div>
                            <h3 className="text-2xl font-black text-white mb-3">Certifications</h3>
                            <p className="text-slate-400 text-sm leading-relaxed mb-6">Get certified. IKO, ISA, and PADI pathways explained and connected to local schools.</p>
                            <Link href="#" className="inline-flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-widest hover:gap-3 transition-all">
                                View Pathways <ArrowRight size={14} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Course */}
            <section className="py-20 border-t border-white/5">
                <div className="container px-6 mx-auto">
                    <div className="flex flex-col md:flex-row items-center gap-12 bg-[#0f172a] rounded-[3rem] p-8 md:p-12 border border-white/5 relative overflow-hidden">
                        {/* Glow */}
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/5 blur-[100px] rounded-full pointer-events-none"></div>
                        
                        <div className="w-full md:w-1/2 relative z-10">
                            <div className="inline-flex items-center gap-2 bg-orange-500/10 text-orange-400 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-orange-500/20 mb-6">
                                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span> New Course
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
                                Kitesurfing Zero to Hero
                            </h2>
                            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                                A comprehensive 10-module course designed to take you from beach safety to your first independent rides. Filmed in Dakhla.
                            </p>
                            <div className="flex flex-wrap gap-4 mb-8">
                                <div className="flex items-center gap-2 text-sm font-bold text-slate-300 bg-white/5 px-4 py-2 rounded-lg">
                                    <PlayCircle size={16} className="text-teal-400" /> 12 Video Modules
                                </div>
                                <div className="flex items-center gap-2 text-sm font-bold text-slate-300 bg-white/5 px-4 py-2 rounded-lg">
                                    <Anchor size={16} className="text-teal-400" /> Beginner Friendly
                                </div>
                            </div>
                            <button className="bg-white text-[#050A1B] hover:bg-slate-200 px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs transition-all shadow-xl">
                                Enroll for Free
                            </button>
                        </div>
                        
                        <div className="w-full md:w-1/2 relative h-[400px] rounded-2xl overflow-hidden group">
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10"></div>
                            <img 
                                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80" 
                                alt="Kitesurfing" 
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 cursor-pointer hover:scale-110 transition-transform">
                                    <PlayCircle size={40} className="text-white fill-white/20" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
