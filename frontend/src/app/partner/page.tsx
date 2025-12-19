
import { Handshake, TrendingUp, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function PartnerPage() {
    return (
        <div className="bg-[#050A1B] min-h-screen font-sans text-white pt-32 pb-20">
            <div className="container px-6 mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
                    <div className="flex-1">
                        <span className="text-teal-400 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">For Schools & Instructors</span>
                        <h1 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
                            Grow Your Business with <span className="text-teal-400">Nautical.</span>
                        </h1>
                        <p className="text-slate-400 text-lg leading-relaxed mb-8">
                            The all-in-one platform to manage bookings, inventory, and payments. Join hundreds of verified providers across Morocco.
                        </p>
                        <div className="flex gap-4">
                            <Link href="/provider/signup" className="bg-teal-400 hover:bg-teal-300 text-[#050A1B] px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs transition-all shadow-lg shadow-teal-400/20">
                                Register School
                            </Link>
                            <Link href="/partner/signup" className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs transition-all">
                                Affiliate Program
                            </Link>
                        </div>
                    </div>
                    <div className="flex-1 relative">
                        <div className="aspect-square bg-gradient-to-br from-teal-500/20 to-blue-500/20 rounded-full blur-3xl absolute inset-0"></div>
                        <div className="relative bg-[#0f172a] border border-white/10 p-8 rounded-3xl shadow-2xl">
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="bg-teal-500/10 p-3 rounded-xl text-teal-400"><TrendingUp size={24} /></div>
                                    <div>
                                        <h3 className="font-bold text-white mb-1">Increase Bookings</h3>
                                        <p className="text-sm text-slate-400">Reach a global audience of water sports enthusiasts.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-blue-500/10 p-3 rounded-xl text-blue-400"><Handshake size={24} /></div>
                                    <div>
                                        <h3 className="font-bold text-white mb-1">Zero Monthly Fees</h3>
                                        <p className="text-sm text-slate-400">We only make money when you do. Fair commission rates.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-orange-500/10 p-3 rounded-xl text-orange-400"><ShieldCheck size={24} /></div>
                                    <div>
                                        <h3 className="font-bold text-white mb-1">Secure Payments</h3>
                                        <p className="text-sm text-slate-400">Automatic payouts and deposit protection.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
