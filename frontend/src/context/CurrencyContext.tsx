"use client";
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Currency = 'MAD' | 'EUR' | 'USD' | 'GBP';

interface CurrencyContextType {
    currency: Currency;
    setCurrency: (c: Currency) => void;
    formatPrice: (amount: number) => string;
    convertPrice: (amount: number) => number;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

const RATES: Record<Currency, number> = {
    MAD: 1,
    EUR: 0.092, // 1 MAD = 0.092 EUR (approx 1 EUR = 10.8 MAD)
    USD: 0.1,   // 1 MAD = 0.1 USD
    GBP: 0.078, // 1 MAD = 0.078 GBP
};

const SYMBOLS: Record<Currency, string> = {
    MAD: 'MAD',
    EUR: '€',
    USD: '$',
    GBP: '£',
};

export function CurrencyProvider({ children }: { children: ReactNode }) {
    const [currency, setCurrency] = useState<Currency>('MAD');

    // Persist preference
    useEffect(() => {
        const saved = localStorage.getItem('currency') as Currency;
        if (saved && RATES[saved]) setCurrency(saved);
    }, []);

    const handleSetCurrency = (c: Currency) => {
        setCurrency(c);
        localStorage.setItem('currency', c);
    };

    const convertPrice = (amountInMad: number) => {
        return amountInMad * RATES[currency];
    };

    const formatPrice = (amountInMad: number) => {
        const converted = convertPrice(amountInMad);
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency === 'MAD' ? 'MAD' : currency,
            currencyDisplay: 'symbol',
            maximumFractionDigits: 0
        }).format(converted).replace('MAD', 'MAD '); // Ensure space for MAD
    };

    return (
        <CurrencyContext.Provider value={{ currency, setCurrency: handleSetCurrency, formatPrice, convertPrice }}>
            {children}
        </CurrencyContext.Provider>
    );
}

export function useCurrency() {
    const context = useContext(CurrencyContext);
    if (!context) throw new Error('useCurrency must be used within CurrencyProvider');
    return context;
}
