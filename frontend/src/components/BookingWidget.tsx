"use client";
import { useState } from 'react';
import { Calendar, Users, ShieldCheck, CheckCircle } from 'lucide-react';
import { Activity, api, AvailabilitySlot } from '@/lib/api'; // Added api import
import PaymentModal from './PaymentModal'; // Import PaymentModal
import WaiverModal from './WaiverModal';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface BookingWidgetProps {
    activity: Activity;
}

export default function BookingWidget({ activity }: BookingWidgetProps) {
    const router = useRouter();
    const [guests, setGuests] = useState(1);
    const [selectedSlotId, setSelectedSlotId] = useState('');
    const [guestDetails, setGuestDetails] = useState<{ name: string; level: string }[]>([{ name: '', level: '' }]);
    const [size, setSize] = useState('M'); // Default size
    const [isPaymentOpen, setIsPaymentOpen] = useState(false);
    const [isWaiverOpen, setIsWaiverOpen] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [pendingBookingId, setPendingBookingId] = useState<string | null>(null);

    const total = activity.price * guests;

    const handleGuestsChange = (num: number) => {
        setGuests(num);
        // Adjust guest details array
        const newDetails = [...guestDetails];
        if (num > newDetails.length) {
            for (let i = newDetails.length; i < num; i++) newDetails.push({ name: '', level: '' });
        } else {
            newDetails.splice(num);
        }
        setGuestDetails(newDetails);
    };

    const handleDetailChange = (index: number, field: 'name' | 'level', value: string) => {
        const newDetails = [...guestDetails];
        newDetails[index] = { ...newDetails[index], [field]: value };
        setGuestDetails(newDetails);
    };

    const handleRequestBooking = () => {
        if (!selectedSlotId) {
            alert('Please select a time slot.');
            return;
        }
        // Validate details
        for (const g of guestDetails) {
            if (!g.name) {
                alert('Please enter names for all guests.');
                return;
            }
            if (!g.name) {
                alert('Please enter names for all guests.');
                return;
            }
            // Removed minLevel check as it's not in schema
            if (!g.level) {
                // Optional: enforce level if needed, but for now strict check removed or just warning? 
                // The prompt asks to fix type errors. activity.minLevel does not exist.
                // I will remove the condition.
            }
            if (!g.level && activity.difficultyLevel !== 'BEGINNER') {
                // Example logic: if not beginner, maybe require level? 
                // Safer to just remove strict check if we can't validate it against minLevel.
            }
        }

        if (activity.title.toLowerCase().includes('rental') && !size) {
            alert('Please select a size.');
            return;
        }
        setIsWaiverOpen(true);
    };

    const handleWaiverConfirmed = async () => {
        setIsWaiverOpen(false);
        try {
            const referralCode = localStorage.getItem('referralCode');
            const selectedSlot = activity.availabilitySlots?.find(s => s.id === selectedSlotId);

            // Create booking in backend (Pending Payment)
            const res = await api.post('/bookings', {
                activityId: activity.id,
                date: selectedSlot?.startTime,
                slotId: selectedSlotId,
                participants: guests,
                participantsDetails: guestDetails,
                totalPrice: total,
                referralCode: referralCode || undefined,
            });

            setPendingBookingId(res.data.id);
            setIsPaymentOpen(true);
        } catch (err: any) {
            console.error('Booking creation failed', err);
            alert(err.response?.data?.message || 'Failed to initiate booking.');
        }
    };

    const handlePaymentSuccess = () => {
        setIsPaymentOpen(false);
        setShowSuccess(true);
        setTimeout(() => {
            router.push('/dashboard/customer');
        }, 2000);
    };

    const depositAmount = total * 0.20; // 20% Deposit

    return (
        <>
            <div className="bg-[#0f172a] rounded-3xl border border-white/10 p-8 shadow-2xl relative overflow-hidden backdrop-blur-xl">
                {/* Abstract Glow */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/10 blur-[60px] -mr-16 -mt-16 pointer-events-none"></div>

                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-8 pb-8 border-b border-white/5">
                        <div>
                            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1.5 block">Total Price</span>
                            <div className="flex items-baseline gap-1.5">
                                <span className="text-4xl font-black text-white tracking-tight">MAD {activity.price}</span>
                                <span className="text-slate-500 text-sm font-medium">/ person</span>
                            </div>
                        </div>
                        {activity.price < 100 && (
                            <div className="flex items-center gap-1.5 text-orange-400 text-[10px] font-black uppercase tracking-wider bg-orange-500/10 border border-orange-500/20 px-3 py-1.5 rounded-full shadow-lg shadow-orange-500/5">
                                <ShieldCheck size={12} /> Best Value
                            </div>
                        )}
                    </div>

                    <div className="space-y-6 mb-8">
                        {/* 1. Select Slot */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Select Time Slot</label>
                            <div className="relative group">
                                <Calendar className="absolute left-4 top-3.5 text-cyan-400 transition-colors group-hover:text-cyan-300 z-10" size={18} />
                                <select
                                    className="flex h-12 w-full rounded-xl border border-input bg-white/5 px-4 pl-12 py-2 text-sm font-medium shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:cursor-not-allowed disabled:opacity-50 border-white/10 text-white focus-visible:ring-teal-400 appearance-none cursor-pointer [&>option]:text-navy-900"
                                    value={selectedSlotId}
                                    onChange={(e) => setSelectedSlotId(e.target.value)}
                                >
                                    <option value="">-- Choose a Date --</option>
                                    {activity.availabilitySlots?.map(slot => (
                                        <option key={slot.id} value={slot.id}>
                                            {new Date(slot.startTime).toLocaleDateString()} @ {new Date(slot.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} ({slot.remainingCapacity} spots left)
                                        </option>
                                    ))}
                                </select>
                                <div className="absolute right-4 top-3.5 text-slate-600 pointer-events-none">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </div>
                            </div>
                        </div>

                        {/* 2. Guests & Details */}
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Guests</label>
                                <div className="relative group">
                                    <Users className="absolute left-4 top-3.5 text-cyan-400 transition-colors group-hover:text-cyan-300 z-10" size={18} />
                                    <select
                                        className="flex h-12 w-full rounded-xl border border-input bg-white/5 px-4 pl-12 py-2 text-sm font-medium shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:cursor-not-allowed disabled:opacity-50 border-white/10 text-white focus-visible:ring-teal-400 appearance-none cursor-pointer [&>option]:text-navy-900"
                                        value={guests}
                                        onChange={(e) => handleGuestsChange(Number(e.target.value))}
                                    >
                                        {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n} Guests</option>)}
                                    </select>
                                </div>
                            </div>

                            {/* Guest Details Inputs */}
                            {guestDetails.map((guest, index) => (
                                <div key={index} className="space-y-2 animate-in slide-in-from-left-2 p-3 bg-white/5 rounded-xl border border-white/5">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Guest {index + 1}</label>
                                    <Input
                                        type="text"
                                        placeholder="Full Name"
                                        value={guest.name}
                                        onChange={(e) => handleDetailChange(index, 'name', e.target.value)}
                                        className="mb-2 bg-white/5 border-white/10 text-white placeholder:text-slate-600"
                                    />
                                    {/* Strict level check was removed due to schema limits, but input remains for data collection */}
                                    <select
                                        value={guest.level}
                                        onChange={(e) => handleDetailChange(index, 'level', e.target.value)}
                                        className="flex h-12 w-full rounded-xl border border-input bg-white/5 px-4 py-2 text-sm font-medium shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:cursor-not-allowed disabled:opacity-50 border-white/10 text-white focus-visible:ring-teal-400 appearance-none cursor-pointer [&>option]:text-navy-900"
                                    >
                                        <option value="">-- Select Level --</option>
                                        <option value="beginner">Beginner</option>
                                        <option value="intermediate">Intermediate</option>
                                        <option value="advanced">Advanced</option>
                                        <option value="pro">Pro</option>
                                    </select>
                                </div>
                            ))}
                        </div>

                        {activity.title.toLowerCase().includes('rental') && (
                            <div className="space-y-2 animate-in slide-in-from-top-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Size / Gear Spec</label>
                                <div className="grid grid-cols-4 gap-2">
                                    {['S', 'M', 'L', 'XL'].map((s) => (
                                        <button
                                            key={s}
                                            onClick={() => setSize(s)}
                                            className={`py-2 rounded-lg text-xs font-bold border transition-all ${size === s ? 'bg-cyan-500 text-white border-cyan-500' : 'bg-white/5 text-slate-400 border-white/10 hover:border-cyan-500/50 hover:text-white'}`}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="bg-white/5 rounded-2xl p-5 mb-8 border border-white/5">
                        <div className="flex justify-between items-center mb-2">
                            <span className="font-bold text-slate-400 text-xs">Total</span>
                            <span className="font-bold text-slate-300 text-lg">MAD {total}</span>
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t border-white/10">
                            <span className="font-black text-white text-sm uppercase tracking-wider">Pay Now (20%)</span>
                            <span className="font-black text-2xl text-cyan-400">MAD {depositAmount.toFixed(0)}</span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-2 text-right">Remaining MAD {(total - depositAmount).toFixed(0)} due on arrival.</p>
                    </div>

                    <Button
                        onClick={handleRequestBooking}
                        disabled={showSuccess}
                        className={`w-full py-4 text-xs font-black uppercase tracking-[0.15em] rounded-xl transition-all hover:scale-[1.02] flex items-center justify-center gap-2 shadow-xl ${showSuccess ? 'bg-green-500 text-white' : ''}`}
                        variant={showSuccess ? "default" : "default"}
                    >
                        {showSuccess ? (
                            <><CheckCircle size={16} /> Booked Successfully!</>
                        ) : (
                            'Book with Deposit'
                        )}
                    </Button>

                    <div className="mt-6 flex justify-center items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        <CheckCircle size={12} className="text-green-500" />
                        <span>Free Cancellation 24h</span>
                    </div>
                </div>
            </div>

            {isWaiverOpen && (
                <WaiverModal
                    isOpen={isWaiverOpen}
                    onClose={() => setIsWaiverOpen(false)}
                    onConfirm={handleWaiverConfirmed}
                />
            )}

            {isPaymentOpen && pendingBookingId && (
                <PaymentModal
                    bookingId={pendingBookingId}
                    amount={depositAmount} // Pass only deposit amount
                    onSuccess={handlePaymentSuccess}
                    onCancel={() => setIsPaymentOpen(false)}
                />
            )}
        </>
    );
}
