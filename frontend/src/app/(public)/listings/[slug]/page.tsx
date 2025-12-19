import Link from 'next/link';
import api, { unwrap, Listing } from '@/lib/api';
// import { Metadata } from 'next'; // Handled in previous step replacement or implicitly if I included it there.
import BookingWidget from '@/components/BookingWidget';
import ReviewList from '@/components/ReviewList';
import ReviewForm from '@/components/ReviewForm';
import { MapPin, Clock, Star, Shield, ArrowLeft, CheckCircle, Ship, Waves, Anchor } from 'lucide-react';
import { Button } from '@/components/ui/button';

import { Metadata } from 'next';

async function getListing(slug: string) {
    try {
        const res = await api.get(`/listings/${slug}`);
        return unwrap<Listing>(res.data);
    } catch (err: any) {
        return null;
    }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const listing = await getListing(slug);
    if (!listing) return { title: 'Listing Not Found' };
    return {
        title: listing.title,
        description: listing.description?.substring(0, 160) || 'Book this amazing adventure in Morocco.',
        openGraph: {
            images: listing.images?.[0] ? [listing.images[0]] : [],
        },
    };
}

export default async function ListingDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const listing = await getListing(slug);

    if (!listing) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#020617] text-white">
                <div className="text-center">
                    <h1 className="text-4xl font-black mb-4">Listing Not Found</h1>
                    <Link href="/listings" className="text-cyan-400 font-bold hover:underline uppercase tracking-widest text-xs">Return to Expeditions</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-[#020617] min-h-screen pb-24 font-inter text-slate-200 transition-colors duration-300">
            {/* Cinematic Header Container */}
            <div className="relative h-[85vh] w-full overflow-hidden">
                {/* Image Layer */}
                <div className="absolute inset-0 z-0">
                    <img
                        src={listing.images?.[0] || 'https://images.unsplash.com/photo-1596436889106-be35e843f974'}
                        alt={listing.title}
                        className="w-full h-full object-cover animate-in fade-in zoom-in duration-[1.5s]"
                    />
                    <div className="absolute inset-0 bg-[#020617]/40 mix-blend-multiply"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/60 to-transparent"></div>
                </div>

                {/* Back Button */}
                <div className="absolute top-28 left-0 w-full px-6 z-20">
                    <div className="container mx-auto">
                        <Button asChild variant="secondary" size="sm" className="bg-white/5 border-white/5 text-white hover:bg-white/10 hover:text-white backdrop-blur-md">
                            <Link href="/listings">
                                <ArrowLeft size={14} className="mr-2" /> Back to Search
                            </Link>
                        </Button>
                    </div>
                </div>

                {/* Main Text Content */}
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 z-20">
                    <div className="container mx-auto">
                        <div className="max-w-5xl">
                            <div className="flex flex-wrap gap-4 mb-8 animate-in slide-in-from-bottom-4 duration-700">
                                <span className="px-4 py-1.5 bg-orange-500 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-lg shadow-orange-500/20">
                                    {listing.difficultyLevel || 'All Levels'}
                                </span>
                                <span className="px-4 py-1.5 bg-white/10 backdrop-blur-xl border border-white/10 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full flex items-center gap-2">
                                    <MapPin size={12} className="text-cyan-400" /> {listing.location?.name || 'Morocco'}
                                </span>
                            </div>

                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-[0.9] drop-shadow-2xl uppercase tracking-tighter animate-in slide-in-from-bottom-8 duration-700 delay-100">
                                {listing.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-8 text-white/90 font-medium animate-in slide-in-from-bottom-8 duration-700 delay-200">
                                <span className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-xl backdrop-blur-md border border-white/5">
                                    <Clock size={20} className="text-cyan-400" />
                                    <span className="text-sm font-bold uppercase tracking-wide">{Math.ceil(listing.durationMinutes / 60)} Hours</span>
                                </span>
                                <span className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-xl backdrop-blur-md border border-white/5">
                                    <Star size={20} className="text-orange-400 fill-orange-400" />
                                    <span className="text-sm font-bold uppercase tracking-wide">4.9 (Verified)</span>
                                </span>
                                <span className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-xl backdrop-blur-md border border-white/5">
                                    <Shield size={20} className="text-green-400" />
                                    <span className="text-sm font-bold uppercase tracking-wide">Insured</span>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container px-6 -mt-20 relative z-30">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">

                    {/* Main Content Column */}
                    <div className="flex-1">
                        <div className="bg-[#0f172a]/80 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/5 shadow-2xl mb-12 transition-colors duration-300">
                            <div className="prose prose-invert prose-lg max-w-none text-slate-300 mb-16">
                                <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-tight flex items-center gap-3">
                                    <Waves className="text-cyan-400" /> About this Experience
                                </h3>
                                <p className="font-light leading-relaxed text-lg">{listing.description}</p>

                                {/* Captain's Brief - Expert Info */}
                                <div className="my-10 p-6 rounded-2xl bg-cyan-500/5 border border-cyan-500/10">
                                    <h4 className="text-sm font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <Anchor size={16} className="text-cyan-500" /> Captain&apos;s Brief
                                    </h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <span className="text-xs font-bold text-slate-400 uppercase">Ideal Conditions</span>
                                            <p className="font-bold text-white">Side-shore Wind (15-25 knots)</p>
                                        </div>
                                        <div>
                                            <span className="text-xs font-bold text-slate-400 uppercase">Water State</span>
                                            <p className="font-bold text-white">Flat Water / Chop</p>
                                        </div>
                                        <div>
                                            <span className="text-xs font-bold text-slate-400 uppercase">Skill Requirement</span>
                                            <p className="font-bold text-white">{listing.difficultyLevel || 'All Levels'}</p>
                                        </div>
                                        <div>
                                            <span className="text-xs font-bold text-slate-400 uppercase">Hazards</span>
                                            <p className="font-bold text-white">None (Sand Bottom)</p>
                                        </div>
                                    </div>
                                </div>

                                <h3 className="text-2xl font-black text-white mt-12 mb-8 uppercase tracking-tight">What&apos;s Included</h3>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm font-bold list-none pl-0">
                                    {['Premium Equipment (2025 Gear)', 'Certified Instructor (IKO L2)', 'Hotel Transfer', 'Refreshments', 'Radio Helmet', 'Insurance'].map(item => (
                                        <li key={item} className="flex items-center gap-4 text-white p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                                            <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                                                <CheckCircle size={14} />
                                            </div>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <hr className="border-white/5 mb-12" />

                            <div className="mb-12">
                                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Experience Provider</h3>
                                <div className="flex items-center gap-6 p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-all group">
                                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-3xl font-black shadow-lg shadow-cyan-500/20">
                                        {(listing.provider?.businessName || 'P').charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                                            {listing.provider?.businessName || 'Verified Partner'}
                                        </h4>
                                        <div className="flex items-center gap-4 mt-2 mb-3">
                                            <span className="text-xs font-bold text-slate-400 bg-white/5 px-2 py-1 rounded">Member since 2024</span>
                                            <span className="text-xs font-bold text-green-400 bg-green-500/10 px-2 py-1 rounded flex items-center gap-1"><CheckCircle size={10} /> Verified Pro</span>
                                        </div>
                                        <Button variant="link" size="sm" className="text-cyan-400 hover:text-white p-0 h-auto">
                                            View Profile <ArrowLeft size={12} className="rotate-180 ml-2" />
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            <hr className="border-white/5 mb-12" />

                            <div>
                                <ReviewList reviews={listing.reviews || []} />
                                <div className="mt-12 pt-12 border-t border-white/5">
                                    <h4 className="font-bold text-white mb-6 uppercase tracking-wide">Write a Review</h4>
                                    <ReviewForm activityId={listing.id} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Booking Column */}
                    <aside className="w-full lg:w-[400px] flex-shrink-0 relative">
                        <div className="sticky top-32">
                            <BookingWidget activity={listing} />

                            <div className="mt-8 p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm shadow-none">
                                <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                                    <Ship className="text-cyan-400" size={18} /> Need Help?
                                </h4>
                                <p className="text-slate-400 text-sm mb-4">
                                    Not sure if this is the right level for you? Chat with the provider before booking.
                                </p>
                                <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white hover:text-navy-900 bg-transparent">
                                    Contact Provider
                                </Button>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
