import type { Metadata } from 'next';
import Link from 'next/link';
import EnuguCityMallCarousel from '@/components/EnuguCityMallCarousel';

export const metadata: Metadata = {
  title: 'City Mall Enugu | K-SMC Group',
  description:
    'Explore Enugu North Shopping Complex, a modern retail and commercial hub in the heart of Enugu North with premium retail spaces, ample parking, and a secure high-traffic environment.',
};

export default function EnuguCityMallPage() {
  return (
    <main className="min-h-screen overflow-x-clip px-4 pb-20 pt-52 sm:px-6 sm:pt-56 lg:px-8 lg:pt-60">
      <section className="container-shell">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="section-label mb-3">Nigeria Development Spotlight</p>
            <h1 className="section-title text-balance">
              City Mall Enugu
              <span className="mt-2 block text-[#c9a44b]">Project Gallery And Investment Overview</span>
            </h1>
            <p className="section-body mx-auto mt-5 max-w-3xl">
              Enugu North Shopping Complex is a modern retail and commercial hub designed to bring shopping, dining, and business together in one vibrant destination.
            </p>
          </div>

          <div className="mt-10">
            <EnuguCityMallCarousel />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 lg:auto-rows-fr lg:grid-cols-2">
            <div className="ring-card flex h-full flex-col p-6 sm:p-8">
              <p className="section-label mb-3">Project Highlights</p>
              <div className="space-y-3 text-sm leading-relaxed text-[#53607a]">
                <p>Location: Heart of Enugu North, Enugu, Nigeria</p>
                <p>Category: Modern retail and commercial hub</p>
                <p>Offer: Premium retail spaces for shopping, dining, and business activity</p>
                <p>Environment: Secure setting with strong visibility and steady traffic flow</p>
              </div>
            </div>

            <div className="ring-card flex h-full flex-col p-6 sm:p-8">
              <p className="section-label mb-3">Destination Positioning</p>
              <p className="text-sm leading-relaxed text-[#53607a]">
                Located in the heart of Enugu North, the complex is positioned as a destination where retail, hospitality, and commerce meet. The surrounding urban activity and established movement corridors support the kind of exposure businesses need to grow and thrive.
              </p>
            </div>

            <div className="ring-card flex h-full flex-col p-6 sm:p-8">
              <p className="section-label mb-3">Investment Narrative</p>
              <div className="space-y-4 text-sm leading-relaxed text-[#53607a]">
                <p>
                  Enugu North Shopping Complex is positioned as a modern commercial asset built for brands, operators, and investors who want to serve a dense and active urban market.
                </p>
                <p>
                  The visual package emphasizes strong frontage, organized circulation, and a polished mall setting, supporting a clear story around convenience, quality presentation, and everyday commercial relevance.
                </p>
                <p>
                  With premium retail spaces, ample parking, and a secure high-traffic environment, the project is suited to businesses looking for visibility, customer access, and room to scale.
                </p>
              </div>
            </div>

            <div className="ring-card flex h-full flex-col p-6 sm:p-8">
              <p className="section-label mb-3">Why This Opportunity Works</p>
              <div className="space-y-3 text-sm leading-relaxed text-[#53607a]">
                <p>Modern destination combining shopping, dining, and business in one place</p>
                <p>Premium retail spaces designed for businesses that want to grow</p>
                <p>Ample parking that improves convenience for customers and tenants</p>
                <p>Secure, high-traffic environment that supports daily commercial activity</p>
              </div>

              <div className="mt-auto pt-8">
                <div className="border-t border-[#0f1f3d]/10 pt-6">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Link href="/#contact" className="button-primary flex-1">
                      Talk to KSMC
                    </Link>
                    <Link href="/#properties" className="button-ghost flex-1">
                      Back to Projects
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
