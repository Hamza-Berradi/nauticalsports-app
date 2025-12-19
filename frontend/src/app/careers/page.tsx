
import { Rocket, Heart, Zap } from 'lucide-react';

export default function CareersPage() {
    return (
        <div className="bg-[#050A1B] min-h-screen font-sans text-white pt-32 pb-20">
            <div className="container px-6 mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="text-teal-400 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Join the Crew</span>
                    <h1 className="text-5xl font-black text-white mb-6 tracking-tight">
                        Build the Future of <span className="text-teal-400">Adventure.</span>
                    </h1>
                    <p className="text-slate-400 text-lg leading-relaxed mb-8">
                        We're looking for passionate developers, designers, and ocean lovers to join our remote-first team.
                    </p>
                </div>

                <div className="grid gap-6 max-w-4xl mx-auto">
                    {['Senior Frontend Engineer', 'Product Designer', 'Community Manager (Dakhla)'].map((job, i) => (
                        <div key={i} className="bg-[#0f172a] p-8 rounded-2xl border border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between hover:border-teal-400/30 transition-colors group cursor-pointer">
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-teal-400 transition-colors">{job}</h3>
                                <p className="text-slate-500 text-sm">Remote • Full Time</p>
                            </div>
                            <button className="mt-4 md:mt-0 px-6 py-2 bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-widest rounded-lg border border-white/10 transition-all">
                                Apply Now
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
