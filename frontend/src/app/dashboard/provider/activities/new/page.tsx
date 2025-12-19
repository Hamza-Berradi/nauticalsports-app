"use client";
import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { ArrowLeft, Wind, Anchor, AlertTriangle, ShieldCheck, MapPin, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const dynamic = 'force-dynamic';

export default function CreateActivityPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(1); // 1: Basic, 2: Technical/Spot, 3: Logistics

    // Comprehensive Form State
    const [formData, setFormData] = useState({
        // Basic
        title: '',
        description: '',
        price: '',
        duration: '2',
        groupSize: '4',

        // Spot & Technical
        sport: 'Kitesurfing',
        destination: 'Taghazout',
        skillLevel: 'Beginner', // Beginner, Intermediate, Advanced, Pro
        windDirection: 'Side-shore', // Side-shore, On-shore, Off-shore
        waterConditions: 'Flat water', // Flat, Chop, Waves, Big Waves
        hazards: '', // Reef, Rocks, Current

        // Logistics
        gearIncluded: true,
        insuranceIncluded: false,
        pickupIncluded: false
    });

    const isStepValid = () => {
        if (step === 1) return formData.title && formData.price && formData.description;
        if (step === 2) return true; // Defaults are fine
        return true;
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            // Transform for backend
            const skillLevelMap: Record<string, string> = {
                'Beginner': 'easy',
                'Intermediate': 'medium',
                'Advanced': 'hard',
                'Pro': 'extreme'
            };

            const payload = {
                title: formData.title,
                slug: formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString().slice(-4),
                description: formData.description,
                price: parseFloat(formData.price),
                difficulty: skillLevelMap[formData.skillLevel.split(' ')[0]] || 'easy',
                duration: parseFloat(formData.duration),

                // Connect relations
                sport: { connect: { name: formData.sport } },
                destination: { connect: { name: formData.destination } },

                // Additional JSON data
                safetyInfo: {
                    windDirection: formData.windDirection,
                    waterConditions: formData.waterConditions,
                    hazards: formData.hazards
                },
                equipmentIncluded: formData.gearIncluded ? ['Gear included'] : [],
            };

            await api.post('/activities', payload);
            alert('Expedition published!');
            router.push('/dashboard/provider/activities');
        } catch (error: any) {
            console.error(error);
            alert('Failed to publish activity');
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout role="provider">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <Link href="/dashboard/provider/activities" className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors text-xs font-bold uppercase tracking-widest mb-4">
                            <ArrowLeft size={14} /> Cancel
                        </Link>
                        <h1 className="text-3xl font-black text-navy-900 dark:text-white tracking-tight uppercase">Design new Expedition</h1>
                    </div>
                    <div className="flex items-center gap-2">
                        {[1, 2, 3].map(i => (
                            <div key={i} className={`h-2 w-12 rounded-full transition-colors ${step >= i ? 'bg-cyan-500' : 'bg-slate-200 dark:bg-white/10'}`} />
                        ))}
                    </div>
                </div>

                <div className="bg-white dark:bg-[#0f172a]/80 backdrop-blur-xl border border-slate-200 dark:border-white/5 rounded-3xl p-8 md:p-12 shadow-xl">

                    {/* STEP 1: THE BASICS */}
                    {step === 1 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
                            <div>
                                <h3 className="text-lg font-black text-navy-900 dark:text-white uppercase tracking-tight mb-6 flex items-center gap-3">
                                    <Anchor className="text-cyan-500" /> The Basics
                                </h3>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Expedition Title</label>
                                        <input
                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            type="text"
                                            className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-lg font-bold text-navy-900 dark:text-white outline-none focus:border-cyan-500"
                                            placeholder="e.g. Advanced Strapless Kitesurf Clinic"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Sport</label>
                                            <select
                                                value={formData.sport}
                                                onChange={(e) => setFormData({ ...formData, sport: e.target.value })}
                                                className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 font-bold text-navy-900 dark:text-white outline-none focus:border-cyan-500"
                                            >
                                                <option>Kitesurfing</option>
                                                <option>Surfing</option>
                                                <option>Wingfoil</option>
                                                <option>Diving</option>
                                                <option>Sailing</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Destination</label>
                                            <select
                                                value={formData.destination}
                                                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                                                className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 font-bold text-navy-900 dark:text-white outline-none focus:border-cyan-500"
                                            >
                                                <option>Taghazout</option>
                                                <option>Dakhla</option>
                                                <option>Essaouira</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Price per Person (MAD)</label>
                                            <input
                                                value={formData.price}
                                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                                type="number"
                                                className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 font-bold text-navy-900 dark:text-white outline-none focus:border-cyan-500"
                                                placeholder="0.00"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Description</label>
                                        <textarea
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            className="w-full h-32 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 font-medium text-navy-900 dark:text-white outline-none focus:border-cyan-500 resize-none"
                                            placeholder="Describe the experience, spot, and what makes it unique..."
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STEP 2: TECHNICAL & SPOT */}
                    {step === 2 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
                            <div>
                                <h3 className="text-lg font-black text-navy-900 dark:text-white uppercase tracking-tight mb-6 flex items-center gap-3">
                                    <Wind className="text-cyan-500" /> Captain's Brief (Technical)
                                </h3>
                                <div className="space-y-6">
                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Skill Level Required</label>
                                            <select
                                                value={formData.skillLevel}
                                                onChange={(e) => setFormData({ ...formData, skillLevel: e.target.value })}
                                                className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 font-bold text-navy-900 dark:text-white outline-none focus:border-cyan-500"
                                            >
                                                <option>Beginner (First time)</option>
                                                <option>Intermediate (Riding upwind)</option>
                                                <option>Advanced (Jumps/Tricks)</option>
                                                <option>Pro (Competition)</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Water Conditions</label>
                                            <select
                                                value={formData.waterConditions}
                                                onChange={(e) => setFormData({ ...formData, waterConditions: e.target.value })}
                                                className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 font-bold text-navy-900 dark:text-white outline-none focus:border-cyan-500"
                                            >
                                                <option>Flat water (Lagoon)</option>
                                                <option>Chop (Open Ocean)</option>
                                                <option>Small Waves (1-2m)</option>
                                                <option>Big Waves (2m+)</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Wind Direction</label>
                                            <select
                                                value={formData.windDirection}
                                                onChange={(e) => setFormData({ ...formData, windDirection: e.target.value })}
                                                className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 font-bold text-navy-900 dark:text-white outline-none focus:border-cyan-500"
                                            >
                                                <option>Side-shore (Safest)</option>
                                                <option>Side-on</option>
                                                <option>Side-off (Boat required)</option>
                                                <option>On-shore</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Hazards (Optional)</label>
                                            <div className="relative">
                                                <AlertTriangle className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500" size={18} />
                                                <input
                                                    value={formData.hazards}
                                                    onChange={(e) => setFormData({ ...formData, hazards: e.target.value })}
                                                    type="text"
                                                    className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl pl-12 pr-4 py-3 font-bold text-navy-900 dark:text-white outline-none focus:border-cyan-500"
                                                    placeholder="e.g. Strong currents at high tide, Reef bottom"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STEP 3: LOGISTICS */}
                    {step === 3 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
                            <div>
                                <h3 className="text-lg font-black text-navy-900 dark:text-white uppercase tracking-tight mb-6 flex items-center gap-3">
                                    <ShieldCheck className="text-cyan-500" /> Logistics & Safety
                                </h3>

                                <div className="space-y-4">
                                    <label className="flex items-center justify-between p-4 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/10 cursor-pointer hover:border-cyan-500 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${formData.gearIncluded ? 'bg-cyan-500 text-white' : 'bg-slate-200 dark:bg-white/10 text-slate-400'}`}>
                                                <Anchor size={20} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-navy-900 dark:text-white">Equipment Included</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">Kites, boards, wetsuits provided by the school.</p>
                                            </div>
                                        </div>
                                        <input
                                            type="checkbox"
                                            checked={formData.gearIncluded}
                                            onChange={() => setFormData({ ...formData, gearIncluded: !formData.gearIncluded })}
                                            className="w-6 h-6 rounded-md bg-transparent border-2 border-slate-300 dark:border-white/20 checked:bg-cyan-500 checked:border-cyan-500 transition-all"
                                        />
                                    </label>

                                    <label className="flex items-center justify-between p-4 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/10 cursor-pointer hover:border-cyan-500 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${formData.insuranceIncluded ? 'bg-green-500 text-white' : 'bg-slate-200 dark:bg-white/10 text-slate-400'}`}>
                                                <ShieldCheck size={20} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-navy-900 dark:text-white">Insurance Coverage</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">Public liability and accident insurance included.</p>
                                            </div>
                                        </div>
                                        <input
                                            type="checkbox"
                                            checked={formData.insuranceIncluded}
                                            onChange={() => setFormData({ ...formData, insuranceIncluded: !formData.insuranceIncluded })}
                                            className="w-6 h-6 rounded-md bg-transparent border-2 border-slate-300 dark:border-white/20 checked:bg-cyan-500 checked:border-cyan-500 transition-all"
                                        />
                                    </label>

                                    <label className="flex items-center justify-between p-4 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/10 cursor-pointer hover:border-cyan-500 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${formData.pickupIncluded ? 'bg-orange-500 text-white' : 'bg-slate-200 dark:bg-white/10 text-slate-400'}`}>
                                                <MapPin size={20} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-navy-900 dark:text-white">Hotel Transfer</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">Pickup and drop-off from local accommodation.</p>
                                            </div>
                                        </div>
                                        <input
                                            type="checkbox"
                                            checked={formData.pickupIncluded}
                                            onChange={() => setFormData({ ...formData, pickupIncluded: !formData.pickupIncluded })}
                                            className="w-6 h-6 rounded-md bg-transparent border-2 border-slate-300 dark:border-white/20 checked:bg-cyan-500 checked:border-cyan-500 transition-all"
                                        />
                                    </label>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* NAVIGATION FOOTER */}
                    <div className="pt-8 mt-8 border-t border-slate-200 dark:border-white/5 flex items-center justify-between">
                        {step > 1 ? (
                            <button onClick={() => setStep(step - 1)} className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-navy-900 dark:hover:text-white transition-colors">
                                Back
                            </button>
                        ) : (
                            <div></div>
                        )}

                        {step < 3 ? (
                            <Button size="lg" onClick={() => setStep(step + 1)} disabled={!isStepValid()} className="rounded-full px-8 font-black uppercase tracking-widest text-xs bg-navy-900 dark:bg-white text-white dark:text-navy-900">
                                Next Step
                            </Button>
                        ) : (
                            <Button size="lg" onClick={handleSubmit} disabled={loading} className="rounded-full px-8 font-black uppercase tracking-widest text-xs bg-cyan-500 hover:bg-cyan-400 text-white">
                                {loading ? 'Publishing...' : 'Publish Expedition'}
                            </Button>
                        )}
                    </div>
                </div>

            </div>
        </DashboardLayout>
    );
}

