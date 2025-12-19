"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api, { unwrap } from '@/lib/api';
import { Mail, Lock, ArrowRight, Waves, User, Loader2, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await api.post('/auth/login', { email, password });
            const data = unwrap<any>(res.data);

            // Store token 
            localStorage.setItem('strapi_jwt', data.access_token);
            localStorage.setItem('strapi_user', JSON.stringify(data.user));

            // Redirect based on role
            if (data.user.role === 'admin') router.push('/dashboard/admin');
            else if (data.user.role === 'provider') router.push('/dashboard/provider');
            else router.push('/dashboard/customer');

        } catch (err: any) {
            setError(err.response?.data?.message || 'Invalid credentials');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 font-sans bg-[#050A1B] relative">
            <Link href="/" className="absolute top-8 left-8 text-white/50 hover:text-white flex items-center gap-2 transition-colors z-50 font-bold text-sm tracking-wide">
                <ArrowLeft size={18} /> Back to Home
            </Link>
            {/* Left Col - Image */}
            <div className="relative hidden lg:block overflow-hidden">
                <div className="absolute inset-0 bg-[#020617]/40 mix-blend-multiply z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#050A1B] z-10"></div>
                <img
                    src="/assets/hero-main.png"
                    className="w-full h-full object-cover animate-in fade-in zoom-in duration-[1.5s]"
                    alt="Login Cover"
                />
                <div className="absolute bottom-16 left-16 z-20 max-w-lg">
                    <span className="text-teal-400 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Nautical Sports Morocco</span>
                    <h1 className="text-5xl font-black text-white leading-tight mb-6">
                        Welcome Back <br /> to the Lineup.
                    </h1>
                    <p className="text-slate-300 text-lg font-light leading-relaxed">
                        Manage your bookings, track your gear sales, and connect with the community.
                    </p>
                </div>
            </div>

            {/* Right Col - Form */}
            <div className="flex items-center justify-center p-8 relative">
                {/* Mobile Background */}
                <div className="absolute inset-0 lg:hidden z-0">
                    <img src="/assets/hero-main.png" className="w-full h-full object-cover opacity-20" alt="bg" />
                    <div className="absolute inset-0 bg-[#050A1B]/90"></div>
                </div>

                <div className="w-full max-w-md relative z-10">
                    <div className="mb-10 text-center lg:text-left">
                        <h2 className="text-3xl font-black text-white mt-8 mb-3">Captain&apos;s Log</h2>
                        <p className="text-slate-400 text-sm">Enter your credentials to access your dashboard.</p>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-sm mb-8 text-center backdrop-blur-md flex items-center justify-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-red-500"></span> {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-3.5 text-slate-500 transition-colors group-focus-within:text-teal-400 z-10" size={18} />
                                <Input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="pl-12 bg-white/5 border-white/10 text-white placeholder:text-slate-600 focus-visible:ring-teal-400/50 focus:bg-white/10"
                                    placeholder="captain@nauticalsports.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center pl-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Password</label>
                                <Link href="/forgot-password" className="text-[10px] text-teal-400 hover:text-teal-300 font-bold uppercase tracking-wide transition-colors">
                                    Forgot?
                                </Link>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-3.5 text-slate-500 transition-colors group-focus-within:text-teal-400 z-10" size={18} />
                                <Input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="pl-12 pr-12 bg-white/5 border-white/10 text-white placeholder:text-slate-600 focus-visible:ring-teal-400/50 focus:bg-white/10"
                                    placeholder="••••••••"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-3.5 text-slate-500 hover:text-white transition-colors z-10"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full h-14 font-black"
                            size="lg"
                        >
                            {loading ? <Loader2 size={18} className="animate-spin" /> : 'Access Account'}
                            {!loading && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform ml-2" />}
                        </Button>
                    </form>

                    <div className="mt-8 text-center pt-8 border-t border-white/5">
                        <p className="text-slate-500 text-sm">
                            New to Nautical?{' '}
                            <Link href="/register" className="text-white font-bold hover:text-teal-400 transition-colors">
                                Create an Account
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
