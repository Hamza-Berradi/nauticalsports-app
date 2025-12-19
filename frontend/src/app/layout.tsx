import type { Metadata } from 'next';
import './globals.css';
import { Montserrat } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Analytics from '@/components/Analytics';
import ClientRefTracker from '@/components/ClientRefTracker';
import { Providers } from './providers';
import { Suspense } from 'react';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['400', '500', '600', '700', '800']
});

export const metadata: Metadata = {
  title: {
    template: '%s | Nautical Sports Morocco',
    default: 'Nautical Sports Morocco | Surf, Kitesurf & Gear',
  },
  description: 'The premier platform for booking watersports adventures and buying gear in Morocco. Discover Taghazout, Dakhla, and Essaouira.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nauticalsports.ma',
    siteName: 'Nautical Sports Morocco',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1540206351-d6465b3ac5c1?q=80&w=1200',
        width: 1200,
        height: 630,
        alt: 'Nautical Sports Morocco',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${montserrat.variable} font-sans antialiased bg-background text-foreground min-h-screen selection:bg-teal-500/30 selection:text-teal-200`}>
        <Providers>
          <Suspense fallback={null}>
            <Analytics />
            <ClientRefTracker />
          </Suspense>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
