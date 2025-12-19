import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function TermsPage() {
    return (
        <div className="bg-slate-50 dark:bg-[#020617] min-h-screen">
            <Navbar />
            <main className="container mx-auto px-4 py-20 max-w-4xl">
                <h1 className="text-4xl font-black text-navy-900 dark:text-white mb-8">Terms of Service</h1>
                <div className="prose prose-slate dark:prose-invert max-w-none">
                    <p>Last updated: December 2025</p>
                    <p>Please read these terms and conditions carefully before using NauticalSports.ma.</p>

                    <h3>1. Acceptance of Terms</h3>
                    <p>By accessing and using this service, you accept and agree to be bound by the terms and provisions of this agreement.</p>

                    <h3>2. User Responsibilities</h3>
                    <p>You agree to use the platform responsibly and in compliance with all applicable laws.</p>

                    <h3>3. Booking & Cancellations</h3>
                    <p>Booking policies are set by individual providers. Please review specific cancellation policies before booking.</p>
                </div>
            </main>
            <Footer />
        </div>
    );
}
