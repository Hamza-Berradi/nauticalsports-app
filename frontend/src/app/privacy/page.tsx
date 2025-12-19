import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function PrivacyPage() {
    return (
        <div className="bg-slate-50 dark:bg-[#020617] min-h-screen">
            <Navbar />
            <main className="container mx-auto px-4 py-20 max-w-4xl">
                <h1 className="text-4xl font-black text-navy-900 dark:text-white mb-8">Privacy Policy</h1>
                <div className="prose prose-slate dark:prose-invert max-w-none">
                    <p>Last updated: December 2025</p>
                    <p>At NauticalSports.ma, we take your privacy seriously. This policy describes how we collect, use, and handle your data.</p>

                    <h3>1. Information We Collect</h3>
                    <p>We collect information you provide directly to us, such as when you create an account, make a booking, or contact us.</p>

                    <h3>2. How We Use Information</h3>
                    <p>We use your information to facilitate bookings, improve our services, and communicate with you.</p>

                    <h3>3. Data Security</h3>
                    <p>We implement appropriate security measures to protect your personal information.</p>
                </div>
            </main>
            <Footer />
        </div>
    );
}
