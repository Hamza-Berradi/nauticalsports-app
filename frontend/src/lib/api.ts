import axios from 'axios';

export interface User {
    id: string;
    email: string;
    fullName: string;
    role: 'customer' | 'provider' | 'admin';
    provider?: {
        businessName: string;
        isVerified: boolean;
        verificationLevel?: 'basic' | 'verified' | 'federated' | 'premium';
        onboardingStep?: number;
    }
}

// Enums matching Backend
export type DifficultyLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'EXPERT' | 'PRO';
export type ListingStatus = 'DRAFT' | 'PENDING_REVIEW' | 'PUBLISHED' | 'SUSPENDED' | 'ARCHIVED';

export interface Location {
    id: string;
    name: string;
    city: string;
    slug: string;
    description?: string;
    coverImage?: string;
    images?: string[];
}

export interface Provider {
    id: string;
    businessName: string;
    logoUrl?: string;
    isVerified: boolean;
    verificationLevel?: 'none' | 'basic' | 'verified' | 'federated' | 'premium';
    onboardingStep?: number;
    providerProfile?: { // Sometimes backend might nest it, generally it's flattened in API responses but let's check. 
        // The audit said "Activity detail page likely expects providerProfile object, but API returns provider".
        // Backend schema: Listing -> Provider. Provider has businessName.
        // So data.provider.businessName is correct.
        // The frontend code in `listings/[slug]/page.tsx` was doing `listing.provider?.providerProfile?.companyName`.
        // This suggests the frontend WAS WRONG.
        // I'll define Provider correctly here.
        companyName?: string; // Add this if the frontend relies on it, but the backend uses businessName. 
        // I'll stick to backend schema: businessName.
    }
}

export interface Sport {
    id: string;
    name: string;
    slug: string;
}

export interface AvailabilitySlot {
    id: string;
    listingId: string;
    startTime: string;
    endTime: string;
    totalCapacity: number;
    remainingCapacity: number;
    isLocked: boolean;
}

export interface Listing {
    id: string;
    title: string;
    slug: string;
    description: string;
    status: ListingStatus;

    // Relations
    providerId: string;
    provider?: Provider;

    sportId: string;
    sport?: Sport;

    locationId: string;
    location?: Location;

    // Details
    durationMinutes: number;
    price: number;
    currency: string;
    capacityPerSession: number;
    difficultyLevel: DifficultyLevel;

    includedEquipment: string[];
    requirements: string[];
    safetyRules?: string;
    cancellationPolicy?: string;
    images: string[];

    // Added for frontend helper (computed)
    duration?: number; // Helper mapping durationMinutes / 60
    difficulty?: string; // Helper mapping difficultyLevel
    destination?: Location; // Helper mapping location

    availabilitySlots?: AvailabilitySlot[];
    reviews?: Review[];
}

export interface Review {
    id: string;
    rating: number;
    comment?: string;
    createdAt: string;
    user: {
        fullName: string;
        avatarUrl?: string; // Optional
    };
    providerReply?: string;
}

export type Activity = Listing; // Alias for compatibility during refactor


export interface Destination {
    id: string;
    name: string;
    city: string;
    description: string;
    coverImage: string;
}

export interface Gear {
    id: string;
    title: string;
    price: number;
    condition: string;
    images: string[];
}


export interface Booking {
    id: string;
    shortId: string;
    startTime: string;
    totalPrice: number;
    status: 'DRAFT' | 'AWAITING_PAYMENT' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
    user?: User;
    listing?: Activity;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:4000';

export const api = axios.create({
    baseURL: `${API_URL}/api/v1`,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getMediaUrl = (url: string) => {
    if (!url) return null;
    if (url.startsWith('http') || url.startsWith('//')) return url;
    return `${API_URL}${url}`;
};

export const unwrap = <T>(response: any): T => {
    if (response?.data) return response.data as T;
    return response as T;
};

// Fetch Activity Slugs for Static Paths
export const fetchActivitySlugs = async () => {
    const res = await api.get('/listings');
    return res.data;
}

export default api;
