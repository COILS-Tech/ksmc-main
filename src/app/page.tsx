import Hero from '@/components/Hero';
import Features from '@/components/Features';
import PropertyListings from '@/components/PropertyListings';
import HowItWorks from '@/components/HowItWorks';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <Hero />
      <Features />
      <PropertyListings />
      <HowItWorks />
      <CTA />
      <Footer />
    </main>
  );
}
