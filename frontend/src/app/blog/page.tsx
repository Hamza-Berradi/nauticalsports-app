
import Link from 'next/link';
import api, { unwrap } from '@/lib/api';
import { ArrowRight, BookOpen, Clock, Tag } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const dynamic = 'force-dynamic';

async function getBlogPosts(query: string = '') {
    try {
        const res = await api.get(`/blog?${query}`);
        const data = unwrap<any>(res);
        if (Array.isArray(data)) return data;
        if (data && Array.isArray(data.data)) return data.data;
        if (data && Array.isArray(data.results)) return data.results;
        return [];
    } catch (err: any) {
        console.error("Failed to fetch blog posts", err);
        return [];
    }
}

export default async function BlogPage({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) {
    const params = new URLSearchParams();
    if (searchParams) {
        Object.entries(searchParams).forEach(([key, value]) => {
            if (typeof value === 'string') params.append(key, value);
        });
    }

    const posts = await getBlogPosts(params.toString());
    const featured = posts.length > 0 && !params.get('category') ? posts[0] : null;
    const gridPosts = featured ? posts.slice(1) : posts;

    return (
        <div className="bg-[#050A1B] min-h-screen font-sans text-white">

            {/* Header */}
            <section className="pt-40 pb-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-[#050A1B]/0 via-[#050A1B]/80 to-[#050A1B]"></div>

                <div className="container relative z-10 px-6 mx-auto text-center">
                    <span className="text-teal-400 font-bold uppercase tracking-[0.2em] text-xs mb-4 block animate-in fade-in slide-in-from-bottom-4 duration-700">Nautical Journal</span>
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-1000">
                        The <span className="text-teal-400">Blog.</span>
                    </h1>
                    <p className="text-slate-400 text-xl font-light max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
                        Expert guides, travel stories, and technical tips for the modern waterman.
                    </p>
                </div>
            </section>

            <div className="container px-6 mx-auto pb-20">
                {featured && (
                    <Link href={`/blog/${featured.slug}`} className="group relative block w-full h-[600px] rounded-[3rem] overflow-hidden shadow-2xl mb-16 border border-white/5 hover:border-teal-400/30 transition-all duration-500">
                        <img
                            src={featured.coverImage || 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80'}
                            alt={featured.title}
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050A1B] via-[#050A1B]/50 to-transparent opacity-90"></div>

                        <div className="absolute bottom-0 left-0 p-8 md:p-16 max-w-4xl">
                            <div className="flex items-center gap-3 mb-6">
                                <span className="px-3 py-1 bg-teal-400 text-[#050A1B] text-[10px] font-black uppercase tracking-widest rounded-full">
                                    Featured
                                </span>
                                <span className="flex items-center gap-1 text-slate-300 text-xs font-bold uppercase tracking-wider">
                                    <Clock size={12} className="text-teal-400" /> 5 min read
                                </span>
                            </div>

                            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight group-hover:text-teal-400 transition-colors duration-300">
                                {featured.title}
                            </h2>
                            <p className="text-slate-300 text-lg md:text-xl line-clamp-2 md:line-clamp-none mb-8 font-light leading-relaxed max-w-2xl">
                                {featured.excerpt || 'Dive into our latest featured story covering the best spots, gear reviews, and pro tips from the community.'}
                            </p>

                            <span className="inline-flex items-center gap-2 text-white font-black uppercase tracking-widest text-xs border-b-2 border-teal-400 pb-1 group-hover:gap-4 transition-all">
                                Read Story <ArrowRight size={16} />
                            </span>
                        </div>
                    </Link>
                )}

                {gridPosts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {gridPosts.map((post: any) => (
                            <Link href={`/blog/${post.slug}`} key={post.id} className="group flex flex-col bg-[#0f172a] rounded-3xl overflow-hidden border border-white/5 hover:border-teal-400/30 hover:-translate-y-2 transition-all duration-300">
                                <div className="h-64 overflow-hidden relative">
                                    <img
                                        src={post.coverImage || 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=800&q=80'}
                                        alt={post.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 left-4 bg-[#050A1B]/80 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-black text-white uppercase tracking-widest border border-white/10">
                                        {post.category || 'Guide'}
                                    </div>
                                </div>
                                <div className="p-8 flex-1 flex flex-col">
                                    <div className="flex items-center gap-3 mb-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                                        <span className="flex items-center gap-1"><Clock size={10} /> {new Date(post.publishedAt || post.createdAt).toLocaleDateString()}</span>
                                    </div>

                                    <h3 className="text-xl font-black text-white mb-4 leading-tight group-hover:text-teal-400 transition-colors">
                                        {post.title}
                                    </h3>

                                    <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 mb-6 flex-1">
                                        {post.excerpt || 'Read more about this topic in our latest journal entry...'}
                                    </p>

                                    <span className="text-teal-400 text-xs font-black uppercase tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all">
                                        Read More <ArrowRight size={14} />
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : !featured && (
                    <div className="bg-[#0f172a] rounded-[3rem] p-20 text-center border border-white/5">
                        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 text-slate-500">
                            <BookOpen size={40} />
                        </div>
                        <h3 className="text-3xl font-black text-white mb-4">No Stories Yet</h3>
                        <p className="text-slate-400 text-lg">Our writers are out chasing swells. Check back soon for new content.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

