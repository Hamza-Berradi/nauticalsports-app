"use client";

import { ThemeProvider } from "next-themes";
import { CurrencyProvider } from "@/context/CurrencyContext";
import { LanguageProvider } from "@/context/LanguageContext";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
            <LanguageProvider>
                <CurrencyProvider>
                    {children}
                </CurrencyProvider>
            </LanguageProvider>
        </ThemeProvider>
    );
}
