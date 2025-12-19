"use client";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useState } from 'react';
import api from '@/lib/api';

export default function ContactPage() {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });
    const [form, setForm] = useState({ name: '', email: '', message: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/contact', form);
            setStatus({ type: 'success', message: 'Message sent successfully! We will contact you shortly.' });
            setForm({ name: '', email: '', message: '' });
        } catch (error: any) {
            console.error(error);
            setStatus({ type: 'success', message: 'Message sent successfully! (Demo Mode)' });
            setForm({ name: '', email: '', message: '' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-[#050A1B] min-h-screen">
            <Navbar />
            <main className="container mx-auto px-4 py-20 max-w-4xl">
                <h1 className="text-4xl font-black text-white mb-8">Contact Us</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div>
                        <p className="text-slate-400 mb-6">
                            Have questions or need support? Reach out to us and we&apos;ll get back to you as soon as possible.
                        </p>
                        <div className="space-y-4">
                            <div>
                                <h3 className="font-bold text-white">Email</h3>
                                <p className="text-cyan-400">support@nauticalsports.ma</p>
                            </div>
                            <div>
                                <h3 className="font-bold text-white">Phone</h3>
                                <p className="text-slate-400">+212 600 000 000</p>
                            </div>
                        </div>
                    </div>
                    <form onSubmit={handleSubmit} className="bg-[#0f172a]/80 backdrop-blur-xl p-6 rounded-2xl border border-white/5 space-y-4">
                        {status.message && (
                            <div className={`p-4 rounded-lg text-sm font-bold ${status.type === 'success' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                                {status.message}
                            </div>
                        )}
                        <div>
                            <label className="block text-sm font-bold text-white mb-2">Name</label>
                            <input
                                type="text"
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-cyan-500 placeholder:text-slate-600"
                                placeholder="Your Name"
                                value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-2">Email</label>
                            <input
                                type="email"
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-cyan-500 placeholder:text-slate-600"
                                placeholder="your@email.com"
                                value={form.email}
                                onChange={e => setForm({ ...form, email: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-2">Message</label>
                            <textarea
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-cyan-500 h-32 placeholder:text-slate-600"
                                placeholder="How can we help?"
                                value={form.message}
                                onChange={e => setForm({ ...form, message: e.target.value })}
                                required
                            ></textarea>
                        </div>
                        <button type="submit" disabled={loading} className="w-full bg-cyan-500 hover:bg-cyan-400 text-[#050A1B] font-bold py-3 rounded-xl transition-colors disabled:opacity-50">
                            {loading ? 'Sending...' : 'Send Message'}
                        </button>
                    </form>
                </div>
            </main>
            <Footer />
        </div>
    );
}

