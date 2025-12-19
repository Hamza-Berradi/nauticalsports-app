import HeroSection from '@/components/HeroSection';
import LiveConditionsBar from '@/components/LiveConditionsBar';
import ExploreBySport from '@/components/ExploreBySport';
import TopExperiences from '@/components/TopExperiences';
import MarketplaceCTA from '@/components/MarketplaceCTA';
import TrustSection from '@/components/TrustSection';
import ValueProps from '@/components/ValueProps';

export const dynamic = 'force-dynamic'; // Force dynamic to support runtime API calls during build checks
export const revalidate = 3600; // Revalidate every hour

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section - Full viewport */}
      <HeroSection />

      {/* Live Conditions Strip */}
      <LiveConditionsBar />

      {/* Why NauticalSports */}
      <ValueProps />

      {/* Explore by Sport - Category Grid */}
      <ExploreBySport />

      {/* Top Experiences - API Driven */}
      <TopExperiences />

      {/* Marketplace CTA Banner */}
      <MarketplaceCTA />

      {/* Trust Section - Partner Logos */}
      <TrustSection />
    </main>
  );
}
