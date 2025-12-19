
import { Users, Target, Globe } from 'lucide-react';

export default function AboutPage() {
    return (
        <div className="bg-[#050A1B] min-h-screen font-sans text-white pt-32 pb-20">
            <div className="container px-6 mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="text-teal-400 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Who We Are</span>
                    <h1 className="text-5xl font-black text-white mb-6 tracking-tight">
                        We Are <span className="text-teal-400">Nautical Sports.</span>
                    </h1>
                    <p className="text-slate-400 text-lg leading-relaxed">
                        Born from a passion for the ocean and the Moroccan coastline. We connect riders, schools, and providers to create unforgettable water sports experiences.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-[#0f172a] p-8 rounded-3xl border border-white/5">
                        <Users className="text-teal-400 w-12 h-12 mb-6" />
                        <h3 className="text-xl font-bold text-white mb-3">Community First</h3>
                        <p className="text-slate-400 text-sm">We build tools that empower local schools and instructors to grow their business.</p>
                    </div>
                    <div className="bg-[#0f172a] p-8 rounded-3xl border border-white/5">
                        <Target className="text-orange-400 w-12 h-12 mb-6" />
                        <h3 className="text-xl font-bold text-white mb-3">Verified Quality</h3>
                        <p className="text-slate-400 text-sm">Every partner is vetted to ensure safety, quality, and the best possible experience.</p>
                    </div>
                    <div className="bg-[#0f172a] p-8 rounded-3xl border border-white/5">
                        <Globe className="text-blue-400 w-12 h-12 mb-6" />
                        <h3 className="text-xl font-bold text-white mb-3">Sustainable Travel</h3>
                        <p className="text-slate-400 text-sm">Promoting eco-conscious tourism and protecting our oceans for future generations.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
