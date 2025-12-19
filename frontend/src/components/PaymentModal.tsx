"use client";
import { useState, useEffect } from 'react';
import { Loader2, CheckCircle, AlertCircle, CreditCard, Lock } from 'lucide-react';

import api from '@/lib/api';

interface PaymentModalProps {
    bookingId: string;
    amount: number;
    onSuccess: () => void;
    onCancel: () => void;
}

export default function PaymentModal({ bookingId, amount, onSuccess, onCancel }: PaymentModalProps) {
    const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');

    const processPayment = async () => {
        setStatus('processing');
        try {
            // 1. Create Payment Intent
            const intent = await api.post('/payments/create-intent', { amount });

            // 2. Simulate User entering card details and Stripe confirming
            // In real life, we would use Stripe Elements here

            // 3. Confirm on Backend
            await api.post('/payments/confirm', {
                bookingId,
                transactionId: intent.data.clientSecret
            });

            setStatus('success');
            setTimeout(onSuccess, 1500);
        } catch (error) {
            console.error('Payment failed', error);
            setStatus('error');
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-[#0f172a] w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-white/10">
                {/* Header */}
                <div className="bg-[#020617] p-6 flex justify-between items-center border-b border-white/5">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Lock size={18} className="text-green-400" />
                        Secure Checkout
                    </h3>
                    <div className="text-right">
                        <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Total</div>
                        <div className="text-xl font-black text-white">{amount.toLocaleString()} MAD</div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-8">
                    {status === 'idle' && (
                        <div className="space-y-6">
                            <div className="space-y-4">
                                <label className="block text-sm font-bold text-slate-300 uppercase tracking-wide">Card Details</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="0000 0000 0000 0000"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pl-12 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 transition-colors font-mono"
                                        defaultValue="4242 4242 4242 4242"
                                    />
                                    <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="MM/YY"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-center text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 transition-colors font-mono"
                                        defaultValue="12/25"
                                    />
                                    <input
                                        type="text"
                                        placeholder="CVC"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-center text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 transition-colors font-mono"
                                        defaultValue="123"
                                    />
                                </div>
                            </div>

                            <button
                                onClick={processPayment}
                                className="w-full btn bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-500/20 transition-all active:scale-95"
                            >
                                Pay {amount.toLocaleString()} MAD
                            </button>
                            <button
                                onClick={onCancel}
                                className="w-full text-slate-400 hover:text-white text-sm font-medium transition-colors"
                            >
                                Cancel Transaction
                            </button>
                        </div>
                    )}

                    {status === 'processing' && (
                        <div className="py-12 text-center space-y-4">
                            <div className="relative">
                                <div className="w-16 h-16 border-4 border-slate-700 border-t-cyan-500 rounded-full animate-spin mx-auto"></div>
                                <Loader2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-cyan-500 animate-pulse" size={24} />
                            </div>
                            <h4 className="text-xl font-bold text-white">Processing Payment...</h4>
                            <p className="text-slate-400 text-sm">Please do not close this window.</p>
                        </div>
                    )}

                    {status === 'success' && (
                        <div className="py-8 text-center space-y-4 animate-in zoom-in duration-300">
                            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto text-green-500">
                                <CheckCircle size={40} strokeWidth={3} />
                            </div>
                            <h4 className="text-2xl font-black text-white">Payment Confirmed!</h4>
                            <p className="text-slate-400">Redirecting to your booking...</p>
                        </div>
                    )}

                    {status === 'error' && (
                        <div className="py-8 text-center space-y-4 animate-in shake duration-300">
                            <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto text-red-500">
                                <AlertCircle size={40} strokeWidth={3} />
                            </div>
                            <h4 className="text-xl font-bold text-white">Payment Declined</h4>
                            <p className="text-slate-400 text-sm mb-4">Your card was not charged.</p>
                            <button
                                onClick={() => setStatus('idle')}
                                className="btn bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-lg"
                            >
                                Try Again
                            </button>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="bg-[#020617] p-4 border-t border-white/5 text-center">
                    <p className="text-[10px] text-slate-500 flex items-center justify-center gap-2">
                        <Lock size={10} /> Encrypted by Stripe (Test Mode)
                    </p>
                </div>
            </div>
        </div>
    );
}
