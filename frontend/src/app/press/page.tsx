
import { Newspaper, Download } from 'lucide-react';

export default function PressPage() {
    return (
        <div className="bg-[#050A1B] min-h-screen font-sans text-white pt-32 pb-20">
            <div className="container px-6 mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="text-teal-400 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Newsroom</span>
                    <h1 className="text-5xl font-black text-white mb-6 tracking-tight">
                        Press & <span className="text-teal-400">Media.</span>
                    </h1>
                    <p className="text-slate-400 text-lg leading-relaxed">
                        Latest updates, brand assets, and press releases from Nautical Sports Morocco.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                    <div className="bg-[#0f172a] p-8 rounded-3xl border border-white/5">
                        <h3 className="text-xl font-bold text-white mb-4">Brand Assets</h3>
                        <p className="text-slate-400 text-sm mb-6">Download our official logo kit, color palette, and guidelines.</p>
                        <button className="flex items-center gap-2 text-teal-400 text-xs font-black uppercase tracking-widest hover:gap-3 transition-all">
                            <Download size={16} /> Download Kit (ZIP)
                        </button>
                    </div>
                    <div className="bg-[#0f172a] p-8 rounded-3xl border border-white/5">
                        <h3 className="text-xl font-bold text-white mb-4">Media Inquiries</h3>
                        <p className="text-slate-400 text-sm mb-6">For interviews, partnerships, or press access to events.</p>
                        <button className="flex items-center gap-2 text-teal-400 text-xs font-black uppercase tracking-widest hover:gap-3 transition-all">
                            Contact Press Team
                        </button>
                    </div>
                </div>

                <div>
                    <h3 className="text-2xl font-black text-white mb-8 border-b border-white/5 pb-4">Recent News</h3>
                    <div className="space-y-6">
                        {[
                            { date: 'Oct 12, 2024', title: 'Nautical Sports Launches in Dakhla' },
                            { date: 'Sep 05, 2024', title: 'Partnership Announced with Royal Moroccan Sailing Federation' },
                            { date: 'Aug 20, 2024', title: 'Seed Funding Secured to Digitize Water Sports' }
                        ].map((news, i) => (
                            <div key={i} className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between group cursor-pointer">
                                <div>
                                    <div className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{news.date}</div>
                                    <h4 className="text-lg font-bold text-white group-hover:text-teal-400 transition-colors">{news.title}</h4>
                                </div>
                                <Newspaper className="text-slate-600 group-hover:text-teal-400 transition-colors" size={20} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
