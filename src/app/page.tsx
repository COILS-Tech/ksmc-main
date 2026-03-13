import type { Metadata } from 'next';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import PropertyListings from '@/components/PropertyListings';
import HowItWorks from '@/components/HowItWorks';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'K-SMC Group',
  alternateName: ['KSMC', 'KSMCgroup'],
  email: 'info@ksmc-group.com',
  areaServed: ['Nigeria', 'South Africa', 'Enugu', 'Abuja'],
  knowsAbout: [
    'Real estate investments in Nigeria',
    'Reliable real estate in Nigeria',
    'Joint ventures',
    'Smart investments',
    'Solid investment opportunity in the south east of Nigeria',
    'Enugu properties',
    'Abuja properties',
    'Invest in South Africa from Nigeria',
  ],
};

export const metadata: Metadata = {
  title: 'K-SMC Group | Reliable Real Estate In Nigeria',
  description:
    'Discover K-SMC Group for real estate investments in Nigeria, joint ventures, Enugu and Abuja properties, and pathways to invest in South Africa from Nigeria.',
  keywords: [
    'KSMC',
    'KSMCgroup',
    'real estate investments in Nigeria',
    'reliable real estate in Nigeria',
    'joint ventures',
    'smart investments',
    'solid investment opportunity in the south east of Nigeria',
    'Enugu properties',
    'Abuja properties',
    'Invest in South Africa from Nigeria',
  ],
};

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Hero />
      <Features />
      <PropertyListings />
      <HowItWorks />
      <CTA />
      <Footer />
    </main>
  );
}
