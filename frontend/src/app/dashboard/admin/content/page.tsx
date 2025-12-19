"use client";

import { useState, useEffect } from 'react';
import api, { unwrap } from '@/lib/api';
import { Plus, Edit, Trash, FileText, LayoutDashboard } from 'lucide-react';
import { useRouter } from 'next/navigation';


export const dynamic = 'force-dynamic';
export default function AdminContentPage() {
    const router = useRouter();
    const [posts, setPosts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        title: '',
        excerpt: '',
        content: '',
        coverImage: '',
        category: 'Travel'
    });
    const [editId, setEditId] = useState<string | null>(null);

    const fetchPosts = async () => {
        try {
            const res = await api.get('/blog');
            const data = unwrap<any[]>(res);
            setPosts(data);
        } catch (error: any) {
            console.error('Failed to fetch posts', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editId) {
                await api.patch(`/blog/${editId}`, formData);
            } else {
                await api.post('/blog', formData);
            }
            setIsEditing(false);
            setEditId(null);
            setFormData({ title: '', excerpt: '', content: '', coverImage: '', category: 'Travel' });
            fetchPosts();
        } catch (error: any) {
            console.error('Failed to save post', error);
            alert('Failed to save post');
        }
    };

    const handleEdit = (post: any) => {
        setFormData({
            title: post.title,
            excerpt: post.excerpt,
            content: post.content,
            coverImage: post.coverImage,
            category: post.category
        });
        setEditId(post.id);
        setIsEditing(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this post?')) return;
        try {
            await api.delete(`/blog/${id}`);
            fetchPosts();
        } catch (error: any) {
            console.error('Failed to delete post', error);
        }
    };

    if (loading) return <div className="p-8 text-center">Loading content...</div>;

    if (isEditing) {
        return (
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold dark:text-white">{editId ? 'Edit Post' : 'New Post'}</h1>
                    <button
                        onClick={() => { setIsEditing(false); setEditId(null); }}
                        className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                    >
                        Cancel
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-slate-200">Title</label>
                        <input
                            type="text"
                            required
                            className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                            value={formData.title}
                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-slate-200">Category</label>
                        <select
                            className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                            value={formData.category}
                            onChange={e => setFormData({ ...formData, category: e.target.value })}
                        >
                            <option>Travel</option>
                            <option>Gear</option>
                            <option>Tips</option>
                            <option>News</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-slate-200">Cover Image URL</label>
                        <input
                            type="text"
                            className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                            value={formData.coverImage}
                            onChange={e => setFormData({ ...formData, coverImage: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-slate-200">Excerpt</label>
                        <textarea
                            rows={3}
                            className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                            value={formData.excerpt}
                            onChange={e => setFormData({ ...formData, excerpt: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-slate-200">Content (Markdown)</label>
                        <textarea
                            rows={15}
                            required
                            className="w-full p-2 border rounded font-mono text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                            value={formData.content}
                            onChange={e => setFormData({ ...formData, content: e.target.value })}
                        />
                    </div>
                    <div className="flex justify-end gap-3">
                        <button
                            type="submit"
                            className="bg-navy-900 text-white px-6 py-2 rounded hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500"
                        >
                            {editId ? 'Update Post' : 'Publish Post'}
                        </button>
                    </div>
                </form>
            </div>
        );
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-navy-900 dark:text-white">Content Management</h1>
                    <p className="text-slate-500 dark:text-slate-400">Manage blog posts and articles.</p>
                </div>
                <button
                    onClick={() => { setIsEditing(true); setFormData({ title: '', excerpt: '', content: '', coverImage: '', category: 'Travel' }); }}
                    className="flex items-center gap-2 bg-navy-900 text-white px-4 py-2 rounded hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500"
                >
                    <Plus size={18} /> New Post
                </button>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 dark:bg-slate-700/50">
                        <tr>
                            <th className="p-4 font-semibold text-slate-600 dark:text-slate-300">Title</th>
                            <th className="p-4 font-semibold text-slate-600 dark:text-slate-300">Category</th>
                            <th className="p-4 font-semibold text-slate-600 dark:text-slate-300">Date</th>
                            <th className="p-4 font-semibold text-slate-600 dark:text-slate-300">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                        {posts.map((post) => (
                            <tr key={post.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                                <td className="p-4 font-medium text-navy-900 dark:text-white flex items-center gap-3">
                                    <div className="w-8 h-8 bg-slate-100 dark:bg-slate-700 rounded flex items-center justify-center text-slate-400">
                                        <FileText size={16} />
                                    </div>
                                    {post.title}
                                </td>
                                <td className="p-4 text-slate-600 dark:text-slate-400">
                                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs">
                                        {post.category}
                                    </span>
                                </td>
                                <td className="p-4 text-slate-500 dark:text-slate-400 text-sm">
                                    {new Date(post.createdAt).toLocaleDateString()}
                                </td>
                                <td className="p-4">
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => handleEdit(post)}
                                            className="p-1 text-slate-400 hover:text-blue-600 transition-colors"
                                        >
                                            <Edit size={16} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(post.id)}
                                            className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                                        >
                                            <Trash size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {posts.length === 0 && (
                            <tr>
                                <td colSpan={4} className="p-8 text-center text-slate-400">
                                    No posts found. Create your first one!
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

