import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import EnuguCityMallCarousel from '@/components/EnuguCityMallCarousel';
import Footer from '@/components/Footer';

const highlights = [
  'Modern retail and commercial hub in the heart of Enugu North.',
  'Premium retail spaces for shopping, dining, and business activity.',
  'Secure, high-traffic environment designed for daily commercial movement.',
  'Strong visual presence with organized frontage, circulation, and parking.',
];

const commercialAdvantages = [
  'High-visibility positioning within an active urban district',
  'Retail-ready design language suited to brands, food operators, and service businesses',
  'Integrated parking and customer access that improves visit convenience',
  'A visual package that supports leasing, investor conversations, and sales storytelling',
];

const quickFacts = [
  { label: 'Location', value: 'Enugu North, Enugu, Nigeria' },
  { label: 'Asset Type', value: 'Retail and commercial development' },
  { label: 'Use Case', value: 'Shopping, dining, and business activity' },
  { label: 'Media Package', value: 'Image gallery and walkthrough video' },
];

export const metadata: Metadata = {
  title: 'City Mall Enugu | K-SMC Group',
  description:
    'Explore City Mall Enugu, a modern retail and commercial destination in Enugu North with a curated image gallery, project overview, and walkthrough video.',
};

export default function EnuguCityMallPage() {
  return (
    <main className="min-h-screen overflow-x-clip pt-52 sm:pt-56 lg:pt-60">
      <section className="px-4 pb-8 sm:px-6 lg:px-8">
        <div className="container-shell">
          <div className="ring-card overflow-hidden">
            <div className="relative px-6 py-12 sm:px-10 sm:py-14 lg:px-14">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,164,75,0.18),transparent_30%),linear-gradient(130deg,rgba(12,26,49,0.06),rgba(12,26,49,0))]" />
              <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <div>
                  <p className="section-label mb-4">Nigeria Development Spotlight</p>
                  <h1 className="section-title text-balance">
                    City Mall Enugu
                    <span className="mt-2 block text-[#c9a44b]">Dedicated Project Gallery, Commercial Overview, And Video Tour</span>
                  </h1>
                  <p className="section-body mt-6 max-w-3xl">
                    City Mall Enugu is strategically positioned just adjacent to Holy Ghost, Ogbete, Enugu, placing the development within one of the city&apos;s most active commercial corridors.
                  </p>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Link href="/#contact" className="button-primary">
                      Discuss This Project
                    </Link>
                    <Link href="/#properties" className="button-ghost">
                      Back to Projects
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {quickFacts.map((fact) => (
                    <div key={fact.label} className="rounded-[1.75rem] bg-white/85 p-5 shadow-[0_12px_30px_rgba(16,32,58,0.08)]">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7d8799]">{fact.label}</p>
                      <p className="mt-3 text-sm font-semibold leading-relaxed text-[#0f1f3d]">{fact.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-10 sm:px-6 lg:px-8">
        <div className="container-shell">
          <div className="mb-6 text-center">
            <p className="section-label mb-3">Photo Gallery</p>
            <h2 className="text-3xl font-bold text-[#0f1f3d] sm:text-4xl">Existing Project Visuals In One Place</h2>
            <p className="section-body mx-auto mt-4 max-w-3xl">
              The page includes the full Enugu City Mall image set already in the project so visitors can move from broad exterior views to frontage and interior perspectives.
            </p>
          </div>

          <EnuguCityMallCarousel />
        </div>
      </section>

      <section className="px-4 pb-10 sm:px-6 lg:px-8">
        <div className="container-shell">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="ring-card overflow-hidden bg-[#0b1428]">
              <div className="relative border-b border-white/10 px-6 py-6 sm:px-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e0bc66]">Walkthrough Video</p>
                <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Site Video For Deeper Context</h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/72">
                  This embedded video extends the image gallery with motion, pacing, and a stronger sense of how the development presents as a destination.
                </p>
              </div>

              <div className="p-4 sm:p-6">
                <div className="overflow-hidden rounded-[1.8rem] border border-white/10 bg-black">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full max-h-[780px] w-full bg-black"
                    poster="/developments/city-mall-enugu-exterior.png"
                  >
                    <source src="/videos/enugu-city-mall-walkthrough.mp4" type="video/mp4" />
                    Your browser does not support embedded video playback.
                  </video>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="ring-card overflow-hidden">
                <div className="relative h-[240px]">
                  <Image
                    src="/developments/city-mall-enugu-plaza.png"
                    alt="City Mall Enugu plaza frontage"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="section-label mb-3">Frontage Read</p>
                  <p className="text-sm leading-relaxed text-[#53607a]">
                    The plaza imagery reinforces arrival quality and retail visibility, which are central to how the project should be communicated to tenants and investors.
                  </p>
                </div>
              </div>

              <div className="ring-card overflow-hidden">
                <div className="relative h-[240px]">
                  <Image
                    src="/developments/city-mall-enugu-atrium.png"
                    alt="City Mall Enugu atrium interior"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="section-label mb-3">Interior Impression</p>
                  <p className="text-sm leading-relaxed text-[#53607a]">
                    Interior visuals and video together help frame the project as an organized, modern commercial environment rather than just a static rendering package.
                  </p>
                </div>
              </div>

              <div className="ring-card p-6 sm:p-8">
                <p className="section-label mb-3">Next Step</p>
                <p className="text-sm leading-relaxed text-[#53607a]">
                  If you want leasing, investment, or partnership discussions around City Mall Enugu, use the contact route below and reference this page so the KSMC team can respond with the right context.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <Link href="/#contact" className="button-primary w-full">
                    Contact KSMC
                  </Link>
                  <a href="mailto:info@ksmc-group.com" className="button-ghost w-full">
                    Email Directly
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-10 sm:px-6 lg:px-8">
        <div className="container-shell">
          <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
            <div className="ring-card p-6 sm:p-8">
              <p className="section-label mb-3">Project Highlights</p>
              <ul className="space-y-4 text-sm leading-relaxed text-[#53607a]">
                {highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#c9a44b]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ring-card p-6 sm:p-8">
              <p className="section-label mb-3">Commercial Positioning</p>
              <div className="grid gap-5 md:grid-cols-2">
                <p className="text-sm leading-relaxed text-[#53607a]">
                  Located in the heart of Enugu North, City Mall Enugu is positioned as a retail and business destination that brings modern shopping, dining, and commercial activity into a single well-presented environment.
                </p>
                <p className="text-sm leading-relaxed text-[#53607a]">
                  The project media emphasizes visibility, organized customer circulation, and a polished urban frontage, making it easier to tell a credible story to operators, tenants, and investors.
                </p>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {commercialAdvantages.map((item) => (
                  <div key={item} className="rounded-2xl border border-[#0f1f3d]/10 bg-white/65 px-4 py-4 text-sm leading-relaxed text-[#53607a]">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
