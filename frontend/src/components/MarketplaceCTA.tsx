import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShoppingBag, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function MarketplaceCTA() {
    return (
        <section id="shop" className="relative py-20 md:py-24 overflow-hidden bg-gradient-to-r from-[#050A1B] via-[#071c32] to-[#0a2540] text-white">
            <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle_at_20%_20%,#3CBFD9,transparent_30%),radial-gradient(circle_at_80%_10%,#FF6A3C,transparent_30%)]" />
            <div className="container relative mx-auto px-4">
                <div className="grid lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-7 space-y-6">
                        <h2 className="text-3xl md:text-4xl font-black leading-tight uppercase tracking-tight">
                            The Gear Locker
                        </h2>
                        <p className="text-lg text-white/70 max-w-xl font-medium">
                            Premium boards, wings, and suits. Verified listings from certified instructors.
                        </p>

                        <div className="pt-2">
                            <Button size="lg" className="bg-teal-400 text-navy-950 hover:bg-teal-300 font-black uppercase tracking-[0.18em] rounded-full px-10" asChild>
                                <Link href="/marketplace">
                                    Shop Gear <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <div className="rounded-3xl border border-white/10 p-6 backdrop-blur-xl text-white shadow-xl bg-white/5">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <p className="text-[11px] uppercase tracking-[0.22em] text-slate-300 font-semibold">Marketplace status</p>
                                    <h3 className="text-xl font-bold">NauticalSafe protection</h3>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-teal-400/20 flex items-center justify-center text-teal-200">
                                    <ShieldCheck size={20} />
                                </div>
                            </div>
                            <div className="space-y-3 text-sm text-slate-200">
                                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                                    <span>Verified listings</span>
                                    <span className="font-bold text-white">320+</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span>Avg. ship time</span>
                                    <span className="font-bold text-white">48h</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
