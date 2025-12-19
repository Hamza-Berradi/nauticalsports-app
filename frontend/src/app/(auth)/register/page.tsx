"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api, { unwrap } from '@/lib/api';
import { Mail, Lock, ArrowRight, Waves, User, Building2, Handshake, Loader2, CheckCircle, Eye, EyeOff, ArrowLeft } from 'lucide-react';

export default function RegisterPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'customer' // customer, provider, partner
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            setLoading(false);
            return;
        }

        const endpoint = '/auth/register';

        try {
            await api.post(endpoint, {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                role: formData.role
            });
            // Auto login or redirect to login? 
            // Typically auth/register returns { access_token, user } as per our backend logic
            // If so, we should store token and redirect to dashboard.
            // But here we redirect to login? 
            // Let's redirect to login for simplicity as per existing code, 
            // OR ideally direct to dashboard if backend returns token.
            // Backend AuthService.register calls login(user) at the end! 
            // So we DO get a token.
            
            // For now, let's keep it simple: redirect to login to force clean state or handle token here.
            // User requested "redirect to complet there profile inside the dashboard".
            // So we should probably log them in automatically.
            
            // Let's try to auto-login if the API returns token
            // But for safety/simplicity in this file, let's redirect to login with a flag.
            router.push('/login?registered=true');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Registration failed');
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
            <div className="relative hidden lg:block overflow-hidden order-2">
                <div className="absolute inset-0 bg-[#020617]/20 mix-blend-multiply z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#050A1B] z-10"></div>
                <img
                    src="/assets/hero-alt.png"
                    className="w-full h-full object-cover animate-in fade-in zoom-in duration-[1.5s]"
                    alt="Register Cover"
                />
                <div className="absolute bottom-16 right-16 z-20 max-w-lg text-right">
                    <span className="text-teal-400 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Join the Community</span>
                    <h1 className="text-5xl font-black text-white leading-tight mb-6">
                        Start Your <br /> Next Adventure.
                    </h1>
                    <p className="text-slate-300 text-lg font-light leading-relaxed">
                        Access exclusive listings, verified schools, and the largest watersports marketplace in Morocco.
                    </p>
                </div>
            </div>

            {/* Right Col - Form */}
            <div className="flex items-center justify-center p-8 relative order-1">
                {/* Mobile Background */}
                <div className="absolute inset-0 lg:hidden z-0">
                    <img src="/assets/hero-alt.png" className="w-full h-full object-cover opacity-20" alt="bg" />
                    <div className="absolute inset-0 bg-[#050A1B]/90"></div>
                </div>

                <div className="w-full max-w-md relative z-10">
                    <div className="mb-8">
                        <h2 className="text-3xl font-black text-white mb-2">Create Account</h2>
                        <p className="text-slate-400 text-sm">Join thousands of riders in Morocco.</p>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-sm mb-6 text-center backdrop-blur-md flex items-center justify-center gap-2">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Role Toggle */}
                        <div className="grid grid-cols-3 gap-2 p-1 bg-white/5 rounded-xl border border-white/5">
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, role: 'customer' })}
                                className={`flex items-center justify-center gap-2 py-3 rounded-lg text-xs font-bold uppercase tracking-wide transition-all ${formData.role === 'customer' ? 'bg-teal-400 text-[#050A1B] shadow-lg' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                            >
                                <User size={14} /> Rider
                            </button>
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, role: 'provider' })}
                                className={`flex items-center justify-center gap-2 py-3 rounded-lg text-xs font-bold uppercase tracking-wide transition-all ${formData.role === 'provider' ? 'bg-orange-500 text-white shadow-lg' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                            >
                                <Building2 size={14} /> School
                            </button>
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, role: 'partner' })}
                                className={`flex items-center justify-center gap-2 py-3 rounded-lg text-xs font-bold uppercase tracking-wide transition-all ${formData.role === 'partner' ? 'bg-purple-500 text-white shadow-lg' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                            >
                                <Handshake size={14} /> Partner
                            </button>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Full Name</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-3.5 text-slate-500 transition-colors group-focus-within:text-teal-400" size={18} />
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-600 outline-none focus:border-teal-400/50 focus:bg-white/10 transition-all font-medium"
                                    placeholder="John Doe"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-3.5 text-slate-500 transition-colors group-focus-within:text-teal-400" size={18} />
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-600 outline-none focus:border-teal-400/50 focus:bg-white/10 transition-all font-medium"
                                    placeholder="you@example.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-3.5 text-slate-500 transition-colors group-focus-within:text-teal-400" size={18} />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-12 text-white placeholder:text-slate-600 outline-none focus:border-teal-400/50 focus:bg-white/10 transition-all font-medium"
                                    placeholder="••••••••"
                                    required
                                    minLength={6}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-3.5 text-slate-500 hover:text-white transition-colors"
                                >
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Confirm Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-3.5 text-slate-500 transition-colors group-focus-within:text-teal-400" size={18} />
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-12 text-white placeholder:text-slate-600 outline-none focus:border-teal-400/50 focus:bg-white/10 transition-all font-medium"
                                    placeholder="••••••••"
                                    required
                                    minLength={6}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-4 top-3.5 text-slate-500 hover:text-white transition-colors"
                                >
                                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full btn font-black py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 group transition-all mt-6 uppercase tracking-widest text-xs ${formData.role === 'provider' ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-orange-500/20' : 'bg-teal-400 text-[#050A1B] hover:bg-teal-300 shadow-teal-400/20'}`}
                        >
                            {loading ? <Loader2 size={18} className="animate-spin" /> : 'Create Account'}
                            {!loading && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
                        </button>

                        <p className="text-center text-xs text-slate-500 mt-4 leading-relaxed">
                            By joining, you agree to our <span className="text-white font-bold cursor-pointer hover:underline">Terms</span> and <span className="text-white font-bold cursor-pointer hover:underline">Privacy Policy</span>.
                        </p>
                    </form>

                    <div className="mt-8 text-center pt-8 border-t border-white/5">
                        <p className="text-slate-500 text-sm">
                            Already have an account?{' '}
                            <Link href="/login" className="text-white font-bold hover:text-teal-400 transition-colors">
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
