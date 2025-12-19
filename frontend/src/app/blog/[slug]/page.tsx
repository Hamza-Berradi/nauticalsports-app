import Link from 'next/link';
import api, { unwrap } from '@/lib/api';
import { ArrowLeft, Clock, Calendar, User, Share2 } from 'lucide-react';

async function getBlogPost(slug: string) {
    try {
        const res = await api.get(`/blog/${slug}`);
        return unwrap<any>(res.data);
    } catch (err: any) {
        return null;
    }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = await getBlogPost(slug);

    if (!post) return <div className="p-20 text-center">Post not found</div>;

    const dateStr = post.publishedAt
        ? new Date(post.publishedAt).toLocaleDateString()
        : new Date(post.createdAt).toLocaleDateString();

    return (
        <article className="bg-white dark:bg-[#020617] min-h-screen pb-24 font-inter text-lg transition-colors duration-300">
            {/* Header */}
            <div className="relative h-[60vh] w-full overflow-hidden">
                <img
                    src={post.coverImage || 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600&q=80'}
                    alt={post.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-navy-900/60 transition-opacity"></div>
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
                    <Link href="/blog" className="absolute top-24 left-4 md:left-12 text-white/80 hover:text-white flex items-center gap-2 font-bold uppercase tracking-widest text-xs transition-colors">
                        <ArrowLeft size={16} /> Back to Journal
                    </Link>

                    <span className="inline-block px-3 py-1 bg-cyan-500 text-white text-xs font-bold uppercase tracking-wider rounded-md mb-6 animate-in fade-in slide-in-from-bottom-4">
                        {post.category || 'Guide'}
                    </span>
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-6 max-w-4xl leading-tight drop-shadow-xl animate-in fade-in slide-in-from-bottom-6 delay-100">
                        {post.title}
                    </h1>
                    <div className="flex items-center gap-6 text-white/80 text-sm font-medium animate-in fade-in slide-in-from-bottom-8 delay-200">
                        <span className="flex items-center gap-2"><Calendar size={16} /> {dateStr}</span>
                        <span className="flex items-center gap-2"><User size={16} /> {post.author?.name || 'Editorial Team'}</span>
                        <span className="flex items-center gap-2"><Clock size={16} /> 5 min read</span>
                    </div>
                </div>
            </div>

            <div className="container px-4 max-w-3xl mx-auto -mt-20 relative z-10 bg-white dark:bg-[#0f172a] p-8 md:p-12 rounded-t-3xl shadow-xl transition-colors duration-300">
                <div className="prose prose-lg prose-slate dark:prose-invert max-w-none first-letter:text-5xl first-letter:font-black first-letter:text-navy-900 dark:first-letter:text-white first-letter:float-left first-letter:mr-3">
                    <p className="lead text-xl text-slate-600 dark:text-slate-300 font-medium mb-8">
                        {post.excerpt}
                    </p>
                    {/* Simplified content rendering - in real app use MDX or dangerouslySetInnerHTML safely */}
                    <div dangerouslySetInnerHTML={{ __html: post.content || '<p>Content coming soon...</p>' }} />
                </div>

                <hr className="my-12 border-slate-100 dark:border-white/5" />

                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-navy-900 dark:bg-white text-white dark:text-navy-900 flex items-center justify-center font-bold">
                            {(post.author?.name || 'E').charAt(0)}
                        </div>
                        <div>
                            <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Written by</div>
                            <div className="font-bold text-navy-900 dark:text-white">{post.author?.name || 'NauticalSports Team'}</div>
                        </div>
                    </div>
                    <button className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors font-bold text-sm">
                        <Share2 size={18} /> Share
                    </button>
                </div>
            </div>
        </article>
    );
}
