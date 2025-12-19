"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';
import { event } from '@/lib/gtag';
import { Eye, EyeOff, Globe, User, Mail, Lock, Phone, Megaphone, Loader2, ArrowRight, TrendingUp } from 'lucide-react';

export default function PartnerSignup() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        website: '',
        marketingChannels: '',
        phone: '',
    });
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            setLoading(false);
            return;
        }

        try {
            // 1. Register User as 'partner'
            const authRes = await api.post('/auth/register', {
                name: formData.username,
                email: formData.email,
                password: formData.password,
                role: 'partner',
                companyName: formData.username,
                partnerType: 'affiliate'
            });

            // Backend returns { access_token, user }
            const { access_token, user } = authRes.data;

            // 2. Store session & Redirect
            localStorage.setItem('strapi_jwt', access_token);
            localStorage.setItem('strapi_user', JSON.stringify(user));

            event({
                action: 'partner_signup',
                category: 'engagement',
                label: formData.username
            });

            // Redirect to Partner Dashboard
            router.push('/dashboard/partner');

        } catch (err: any) {
            console.error(err);
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 font-sans bg-[#050A1B]">
            {/* Left Col - Image */}
            <div className="relative hidden lg:block overflow-hidden">
                <div className="absolute inset-0 bg-blue-900/40 mix-blend-multiply z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#050A1B] z-10"></div>
                <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=2000&q=80"
                    className="w-full h-full object-cover animate-in fade-in zoom-in duration-[1.5s]"
                    alt="Partner Signup Cover"
                />
                <div className="absolute bottom-16 left-16 z-20 max-w-lg">
                    <span className="text-teal-400 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Partner Program</span>
                    <h1 className="text-5xl font-black text-white leading-tight mb-6">
                        Earn While They <br /> Ride the Waves.
                    </h1>
                    <ul className="space-y-4 text-slate-300 text-lg font-light">
                        <li className="flex items-center gap-3"><TrendingUp className="text-teal-400" size={20} /> Competitive 10% commission on all bookings</li>
                        <li className="flex items-center gap-3"><TrendingUp className="text-teal-400" size={20} /> Real-time tracking dashboard</li>
                        <li className="flex items-center gap-3"><TrendingUp className="text-teal-400" size={20} /> Monthly payouts via Bank Transfer</li>
                    </ul>
                </div>
            </div>

            {/* Right Col - Form */}
            <div className="flex items-center justify-center p-8 relative">
                {/* Mobile Background */}
                <div className="absolute inset-0 lg:hidden z-0">
                    <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=2000&q=80" className="w-full h-full object-cover opacity-20" alt="bg" />
                    <div className="absolute inset-0 bg-[#050A1B]/90"></div>
                </div>

                <div className="w-full max-w-md relative z-10">
                    <div className="mb-10">
                        <Link href="/" className="inline-flex items-center gap-2 text-white font-black text-xl mb-8 hover:text-teal-400 transition-colors">
                            <span className="tracking-widest uppercase text-xs">← Back to Home</span>
                        </Link>
                        <h2 className="text-3xl font-black text-white mb-2">Become a Partner</h2>
                        <p className="text-slate-400 text-sm">Join our affiliate network and start earning.</p>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-sm mb-8 text-center backdrop-blur-md flex items-center justify-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-red-500"></span> {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Account Details Section */}
                        <div className="space-y-4">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-white/5 pb-2">Login Details</h3>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Username</label>
                                <div className="relative group">
                                    <User className="absolute left-4 top-3.5 text-slate-500 transition-colors group-focus-within:text-teal-400" size={16} />
                                    <input
                                        name="username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-600 outline-none focus:border-teal-400/50 focus:bg-white/10 transition-all font-medium text-sm"
                                        placeholder="agency_name"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Email Address</label>
                                <div className="relative group">
                                    <Mail className="absolute left-4 top-3.5 text-slate-500 transition-colors group-focus-within:text-teal-400" size={16} />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-600 outline-none focus:border-teal-400/50 focus:bg-white/10 transition-all font-medium text-sm"
                                        placeholder="partner@agency.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Password</label>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-3.5 text-slate-500 transition-colors group-focus-within:text-teal-400" size={16} />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-12 text-white placeholder:text-slate-600 outline-none focus:border-teal-400/50 focus:bg-white/10 transition-all font-medium text-sm"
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
                                    <Lock className="absolute left-4 top-3.5 text-slate-500 transition-colors group-focus-within:text-teal-400" size={16} />
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-12 text-white placeholder:text-slate-600 outline-none focus:border-teal-400/50 focus:bg-white/10 transition-all font-medium text-sm"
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
                        </div>

                        {/* Marketing Details Section */}
                        <div className="space-y-4 pt-4">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-white/5 pb-2">Marketing Info</h3>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Website / Social URL</label>
                                <div className="relative group">
                                    <Globe className="absolute left-4 top-3.5 text-slate-500 transition-colors group-focus-within:text-teal-400" size={16} />
                                    <input
                                        name="website"
                                        value={formData.website}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-600 outline-none focus:border-teal-400/50 focus:bg-white/10 transition-all font-medium text-sm"
                                        placeholder="https://myagency.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Primary Channels</label>
                                <div className="relative group">
                                    <Megaphone className="absolute left-4 top-3.5 text-slate-500 transition-colors group-focus-within:text-teal-400" size={16} />
                                    <input
                                        name="marketingChannels"
                                        value={formData.marketingChannels}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-600 outline-none focus:border-teal-400/50 focus:bg-white/10 transition-all font-medium text-sm"
                                        placeholder="Instagram, Blog, Travel Agency..."
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Phone Number</label>
                                <div className="relative group">
                                    <Phone className="absolute left-4 top-3.5 text-slate-500 transition-colors group-focus-within:text-teal-400" size={16} />
                                    <input
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-600 outline-none focus:border-teal-400/50 focus:bg-white/10 transition-all font-medium text-sm"
                                        placeholder="+212 600 000 000"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn bg-teal-400 hover:bg-teal-300 text-[#050A1B] font-black py-4 rounded-xl shadow-lg shadow-teal-400/20 flex items-center justify-center gap-2 group transition-all uppercase tracking-widest text-xs mt-6"
                        >
                            {loading ? <Loader2 size={18} className="animate-spin" /> : 'Join Partner Program'}
                            {!loading && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
                        </button>
                    </form>

                    <div className="mt-8 text-center pt-8 border-t border-white/5">
                        <p className="text-slate-500 text-sm">
                            Already a partner?{' '}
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
