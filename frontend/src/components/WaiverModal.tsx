"use client";
import { useState } from 'react';
import { ScrollText, CheckSquare, Square, X } from 'lucide-react';

interface WaiverModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export default function WaiverModal({ isOpen, onClose, onConfirm }: WaiverModalProps) {
    const [agreed, setAgreed] = useState(false);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-[#050A1B] border border-white/10 rounded-3xl w-full max-w-lg shadow-2xl animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]">
                
                {/* Header */}
                <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5 rounded-t-3xl">
                    <h3 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
                        <ScrollText className="text-cyan-400" /> Liability Waiver
                    </h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto flex-1 text-slate-300 text-sm leading-relaxed space-y-4">
                    <p className="font-bold text-white">PLEASE READ CAREFULLY BEFORE SIGNING.</p>
                    
                    <p>
                        I acknowledge that participating in nautical sports (kitesurfing, surfing, diving, etc.) involves inherent risks, including but not limited to physical injury, drowning, and equipment failure.
                    </p>

                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                        <h4 className="font-bold text-white mb-2 text-xs uppercase tracking-widest">Risk Acceptance</h4>
                        <p className="text-xs">
                            I voluntarily assume all risks associated with my participation. I certify that I am physically fit and have no medical conditions that would prevent my safe participation.
                        </p>
                    </div>

                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                        <h4 className="font-bold text-white mb-2 text-xs uppercase tracking-widest">Release of Liability</h4>
                        <p className="text-xs">
                            I hereby release Nautical Sports Morocco, its providers, and employees from any and all liability, claims, or causes of action arising out of my participation.
                        </p>
                    </div>

                    <p className="text-[10px] text-slate-500">
                        By checking the box below, I electronically sign this waiver and agree to be bound by its terms under Moroccan Law 09-08.
                    </p>
                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t border-white/5 bg-[#020617] rounded-b-3xl">
                    <label className="flex items-start gap-3 cursor-pointer group mb-6 select-none">
                        <div className={`mt-0.5 transition-colors ${agreed ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300'}`}>
                            {agreed ? <CheckSquare size={20} /> : <Square size={20} />}
                        </div>
                        <span className="text-sm text-slate-300 group-hover:text-white transition-colors">
                            I have read and agree to the <span className="text-white font-bold">Terms of Liability</span> and <span className="text-white font-bold">Safety Guidelines</span>.
                        </span>
                        <input type="checkbox" className="hidden" checked={agreed} onChange={() => setAgreed(!agreed)} />
                    </label>

                    <button
                        onClick={onConfirm}
                        disabled={!agreed}
                        className={`w-full py-4 rounded-xl font-black uppercase tracking-[0.15em] text-xs transition-all ${
                            agreed 
                            ? 'bg-cyan-500 hover:bg-cyan-400 text-white shadow-lg shadow-cyan-500/20' 
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                    >
                        Confirm & Continue
                    </button>
                </div>
            </div>
        </div>
    );
}
