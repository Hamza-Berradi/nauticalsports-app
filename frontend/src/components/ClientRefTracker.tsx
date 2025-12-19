"use client";
import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import api from '@/lib/api';

export default function ClientRefTracker() {
    const searchParams = useSearchParams();

    useEffect(() => {
        const ref = searchParams?.get('ref');
        if (ref) {
            // Store locally for eventual signup/booking
            localStorage.setItem('referralCode', ref);

            // Track the visit immediately
            // We use the api instance which already has the base URL
            api.post(`/referrals/track`, { code: ref }).catch(err => {
                // Silent fail is fine for tracking
                console.debug('Referral tracking failed:', err);
            });
        }
    }, [searchParams]);

    return null;
}
