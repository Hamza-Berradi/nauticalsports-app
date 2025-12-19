"use client";
import { useRouter, useSearchParams } from 'next/navigation';

export default function BlogSidebar() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const currentCategory = searchParams.get('category');

    const categories = ['Guides', 'News', 'Events', 'Tips'];

    const handleCategory = (cat: string) => {
        if (cat === currentCategory) {
            router.push('/blog');
        } else {
            router.push(`/blog?category=${cat}`);
        }
    };

    return (
        <aside className="w-full lg:w-64 space-y-8">
            <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-white/5 p-6">
                <h3 className="font-bold text-navy-900 dark:text-white uppercase tracking-wider mb-4 border-b border-slate-200 dark:border-white/10 pb-2">Categories</h3>
                <div className="space-y-2">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => handleCategory(cat)}
                            className={`block w-full text-left transition-colors text-sm font-medium ${currentCategory === cat ? 'text-cyan-500 font-bold' : 'text-slate-600 dark:text-slate-400 hover:text-cyan-500'}`}
                        >
                            {cat}
                        </button>
                    ))}
                    <button onClick={() => router.push('/blog')} className="block text-orange-500 hover:text-orange-600 transition-colors text-sm font-bold mt-4">View All</button>
                </div>
            </div>
        </aside>
    );
}
