"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';
import { event } from '@/lib/gtag';
import { Eye, EyeOff, Store, User, Mail, Lock, Phone, Upload, Loader2, ArrowRight, CheckCircle } from 'lucide-react';

export default function ProviderSignup() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        providerName: '',
        bio: '',
        phone: '',
    });
    const [profileImage, setProfileImage] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setProfileImage(e.target.files[0]);
        }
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
            // 1. Register User
            const authRes = await api.post('/auth/local/register', {
                username: formData.username,
                email: formData.email,
                password: formData.password,
                user_role: 'provider'
            });
            const { jwt, user } = authRes.data;

            // 2. Upload Image (if any)
            let imageId = null;
            if (profileImage) {
                const uploadData = new FormData();
                uploadData.append('files', profileImage);
                const uploadRes = await api.post('/storage/upload', uploadData, {
                    headers: { Authorization: `Bearer ${jwt}`, 'Content-Type': 'multipart/form-data' }
                });
                // New StorageService returns { url: "..." }
                // We need to pass this URL to the create provider endpoint
                // But wait, the backend createProvider expects `profile_image` as ID or URL? 
                // Let's assume we update backend to accept URL string for profile_image or we store it differently.
                // Looking at providers.service.ts earlier, createProfile accepts { businessName, bio }. 
                // It seems the frontend was sending `profile_image: imageId` (Strapi style).
                // We should probably change the frontend to send `profile_image_url`: uploadRes.data.url
                imageId = uploadRes.data.url;
            }

            // 3. Create Provider Profile
            await api.post('/providers', {
                data: {
                    name: formData.providerName,
                    bio: formData.bio,
                    phone: formData.phone,
                    email: formData.email,
                    user_reference: user.id,
                    profile_image_url: imageId, // Changed from profile_image (id) to profile_image_url (string)
                    is_approved: false
                }
            }, {
                headers: { Authorization: `Bearer ${jwt}` }
            });

            // 4. Store session & Redirect
            localStorage.setItem('strapi_jwt', jwt);
            localStorage.setItem('strapi_user', JSON.stringify(user));

            event({
                action: 'provider_signup',
                category: 'engagement',
                label: formData.providerName
            });

            // Redirect to dashboard (which will show "Under Review")
            router.push('/dashboard/provider');

        } catch (err: any) {
            console.error(err);
            setError(err.response?.data?.error?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 font-sans bg-[#050A1B]">
            {/* Left Col - Image */}
            <div className="relative hidden lg:block overflow-hidden">
                <div className="absolute inset-0 bg-[#020617]/40 mix-blend-multiply z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#050A1B] z-10"></div>
                <img
                    src="/assets/hero-alt.png"
                    className="w-full h-full object-cover animate-in fade-in zoom-in duration-[1.5s]"
                    alt="Provider Signup Cover"
                />
                <div className="absolute bottom-16 left-16 z-20 max-w-lg">
                    <span className="text-teal-400 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Provider Program</span>
                    <h1 className="text-5xl font-black text-white leading-tight mb-6">
                        Grow Your Business <br /> with Nautical.
                    </h1>
                    <ul className="space-y-4 text-slate-300 text-lg font-light">
                        <li className="flex items-center gap-3"><CheckCircle className="text-teal-400" size={20} /> Access thousands of water sports enthusiasts</li>
                        <li className="flex items-center gap-3"><CheckCircle className="text-teal-400" size={20} /> Manage bookings and inventory easily</li>
                        <li className="flex items-center gap-3"><CheckCircle className="text-teal-400" size={20} /> Guaranteed secure payments</li>
                    </ul>
                </div>
            </div>

            {/* Right Col - Form */}
            <div className="flex items-center justify-center p-8 relative">
                {/* Mobile Background */}
                <div className="absolute inset-0 lg:hidden z-0">
                    <img src="/assets/hero-alt.png" className="w-full h-full object-cover opacity-20" alt="bg" />
                    <div className="absolute inset-0 bg-[#050A1B]/90"></div>
                </div>

                <div className="w-full max-w-md relative z-10">
                    <div className="mb-10">

                        <h2 className="text-3xl font-black text-white mb-2">Register as Provider</h2>
                        <p className="text-slate-400 text-sm">Create your school or instructor profile.</p>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-sm mb-8 text-center backdrop-blur-md flex items-center justify-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-red-500"></span> {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Account Details Section */}
                        <div className="space-y-4">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-white/5 pb-2">Account Login</h3>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Username</label>
                                    <div className="relative group">
                                        <User className="absolute left-4 top-3.5 text-slate-500 transition-colors group-focus-within:text-teal-400" size={16} />
                                        <input
                                            name="username"
                                            value={formData.username}
                                            onChange={handleChange}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-600 outline-none focus:border-teal-400/50 focus:bg-white/10 transition-all font-medium text-sm"
                                            placeholder="johndoe"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Email</label>
                                    <div className="relative group">
                                        <Mail className="absolute left-4 top-3.5 text-slate-500 transition-colors group-focus-within:text-teal-400" size={16} />
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-600 outline-none focus:border-teal-400/50 focus:bg-white/10 transition-all font-medium text-sm"
                                            placeholder="john@school.com"
                                            required
                                        />
                                    </div>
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

                        {/* Business Details Section */}
                        <div className="space-y-4 pt-4">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-white/5 pb-2">Business Profile</h3>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Business Name</label>
                                <div className="relative group">
                                    <Store className="absolute left-4 top-3.5 text-slate-500 transition-colors group-focus-within:text-teal-400" size={16} />
                                    <input
                                        name="providerName"
                                        value={formData.providerName}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-600 outline-none focus:border-teal-400/50 focus:bg-white/10 transition-all font-medium text-sm"
                                        placeholder="Dakhla Kite School"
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

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Short Bio</label>
                                <textarea
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder:text-slate-600 outline-none focus:border-teal-400/50 focus:bg-white/10 transition-all font-medium text-sm min-h-[80px]"
                                    placeholder="Tell us about your school, experience, and what you offer..."
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Logo / Profile Image</label>
                                <div className="relative group">
                                    <input
                                        type="file"
                                        onChange={handleFileChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-slate-400 file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-teal-500/10 file:text-teal-400 hover:file:bg-teal-500/20 transition-all text-sm cursor-pointer"
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn bg-teal-400 hover:bg-teal-300 text-[#050A1B] font-black py-4 rounded-xl shadow-lg shadow-teal-400/20 flex items-center justify-center gap-2 group transition-all uppercase tracking-widest text-xs mt-6"
                        >
                            {loading ? <Loader2 size={18} className="animate-spin" /> : 'Submit Application'}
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
