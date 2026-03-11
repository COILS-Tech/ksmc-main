'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

type CountryFilter = 'All' | 'South Africa' | 'Nigeria';

type DevelopmentCard = {
  name: string;
  location: string;
  country: Exclude<CountryFilter, 'All'>;
  image: string;
  source: string;
  href: string;
  badge: string;
  tags: string[];
};

const developmentCards: DevelopmentCard[] = [
  {
    name: 'Aspire Waterfall City',
    location: 'Waterfall City, South Africa',
    country: 'South Africa',
    image: '/developments/aspire-waterfall.jpg',
    source: 'Tricolt Group',
    href: 'https://www.tricolt.co.za/aspire-waterfall/?utm_source=facebook&utm_medium=cpc&utm_campaign=NTRM%3A+FBIG%3A+LEADS%3A+Aspire+Waterfall+City&utm_content=NTRM%3A+FBIG%3A+LEADS%3A+Aspire+Waterfall+City%3A+Hero+Image%3A+Now+Selling',
    badge: 'Hot Launch',
    tags: ['Off-Plan', 'Waterfall City', 'Premium Finish'],
  },
  {
    name: 'Aspire Penthouse View',
    location: 'Waterfall City, South Africa',
    country: 'South Africa',
    image: '/developments/aspire-penthouse.jpg',
    source: 'Tricolt Group',
    href: 'https://www.tricolt.co.za/developments/aspire-waterfall-city/',
    badge: 'High Demand',
    tags: ['Penthouse', 'Terrace', 'Investor Grade'],
  },
  {
    name: 'The Botanist',
    location: 'Gardens, Cape Town',
    country: 'South Africa',
    image: '/developments/the-botanist.jpg',
    source: 'Rawson Developers',
    href: 'https://www.the-botanist.co.za/?utm_source=facebook&utm_medium=cpc&utm_campaign=The+Botanist+%7C+Launch+Campaign+%7C+ZA+%7C+Interested+in+Property+Investing+%7C+Audience+Expansion+Enabled+%7C+Leads+%7C+Maximise+Conversions+%7C+1-day+Click+%7C+Standard+Attribution',
    badge: 'Early Access',
    tags: ['Cape Town', 'Urban Living', 'Lifestyle'],
  },
  {
    name: 'The Botanist Mountain Views',
    location: 'Gardens, Cape Town',
    country: 'South Africa',
    image: '/developments/the-botanist-views.jpg',
    source: 'Rawson Developers',
    href: 'https://www.the-botanist.co.za/',
    badge: 'Scenic Pick',
    tags: ['Mountain Views', 'High Yield', 'Design-Led'],
  },
  {
    name: 'The Everleigh',
    location: 'South Africa',
    country: 'South Africa',
    image: '/developments/the-everleigh.jpg',
    source: 'The Everleigh',
    href: 'https://www.theeverleigh.co.za/?utm_source=meta&utm_medium=paid&utm_campaign=the+everleigh&utm_id=120233568642820319&utm_sub_channel=paid_social&utm_placement=Facebook_Mobile_Feed&utm_site_source_name=fb&utm_adset_name=THE+EVERLEIGH+-+COLD+PRESALE+-+WARM+AUDIENCE&utm_lead_source=on_platform&utm_content=REVO+-+COLD+PRESALE+-+IMAGE+-+AD+3&utm_creative_format=single_image',
    badge: 'New Addition',
    tags: ['South Africa', 'Pre-Sale', 'Strong Demand'],
  },
  {
    name: 'City Mall Enugu',
    location: 'Enugu, Nigeria',
    country: 'Nigeria',
    image: '/developments/city-mall-enugu-exterior.png',
    source: 'KSMC Nigeria Spotlight',
    href: '/enugu-city-mall',
    badge: 'Nigeria Spotlight',
    tags: ['Retail Landmark', 'Enugu', 'Gallery Route'],
  },
];

const socialTours = [
  { label: 'Facebook Tour Reel 1', href: 'https://www.facebook.com/share/r/1DtupAtZnu/?mibextid=wwXIfr' },
  { label: 'Facebook Tour Video 2', href: 'https://www.facebook.com/share/v/1Ba4pirjFs/?mibextid=wwXIfr' },
  { label: 'Facebook Property Post 3', href: 'https://www.facebook.com/share/188eN51Gn6/?mibextid=wwXIfr' },
];

export default function PropertyListings() {
  const [selectedCountry, setSelectedCountry] = useState<CountryFilter>('All');
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredCards = useMemo(() => {
    if (selectedCountry === 'All') {
      return developmentCards;
    }

    return developmentCards.filter((card) => card.country === selectedCountry);
  }, [selectedCountry]);

  const activeCard = filteredCards[activeIndex];

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCountry]);

  useEffect(() => {
    if (activeIndex >= filteredCards.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, filteredCards.length]);

  const handlePrev = () => {
    if (filteredCards.length === 0) return;
    setActiveIndex((prev) => (prev === 0 ? filteredCards.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (filteredCards.length === 0) return;
    setActiveIndex((prev) => (prev === filteredCards.length - 1 ? 0 : prev + 1));
  };

  const activeCardIsExternal = activeCard ? /^https?:\/\//.test(activeCard.href) : false;
  const activeCardIsInternal = activeCard ? activeCard.href.startsWith('/') : false;

  return (
    <section id="properties" className="scroll-mt-36 px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="container-shell">
        <div className="text-center mb-10">
          <p className="section-label mb-3">Featured Developments</p>
          <h2 className="section-title">
            Explore Exciting Opportunities
            <span className="block mt-2 text-[#c9a44b]">Across Nigeria And South Africa</span>
          </h2>
          <p className="section-body mx-auto mt-5 max-w-3xl">
            We position KSMC as your trusted bridge for Nigerians buying property in Nigeria and South Africa. Preview opportunities, then engage us for guidance and execution.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {(['All', 'South Africa', 'Nigeria'] as CountryFilter[]).map((country) => (
              <button
                key={country}
                type="button"
                onClick={() => setSelectedCountry(country)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition ${
                  selectedCountry === country
                    ? 'border-[#c9a44b] bg-[#fff8e7] text-[#0f1f3d]'
                    : 'border-[#0f1f3d]/20 bg-white text-[#64718a] hover:border-[#c9a44b]/60'
                }`}
              >
                {country}
              </button>
            ))}
          </div>
        </div>

        <div className="ring-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr]">
            {activeCard ? (
              <>
            <div className="relative bg-[#111f39]">
              <div className="absolute left-5 top-5 z-20 inline-flex items-center rounded-full bg-[#c9a44b] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.17em] text-[#0f1f3d]">
                {activeCard.badge}
              </div>
              {activeCardIsInternal ? (
                <Link href={activeCard.href} className="block h-full">
                  <Image
                    src={activeCard.image}
                    alt={activeCard.name}
                    width={1400}
                    height={900}
                    className="h-full min-h-[360px] w-full object-cover"
                    priority
                  />
                </Link>
              ) : (
                <a
                  href={activeCard.href}
                  target={activeCardIsExternal ? '_blank' : undefined}
                  rel={activeCardIsExternal ? 'noreferrer' : undefined}
                  className="block h-full"
                >
                  <Image
                    src={activeCard.image}
                    alt={activeCard.name}
                    width={1400}
                    height={900}
                    className="h-full min-h-[360px] w-full object-cover"
                    priority
                  />
                </a>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1428]/85 to-transparent px-6 pb-6 pt-20 sm:px-8">
                <h3 className="text-2xl font-bold text-white sm:text-3xl">{activeCard.name}</h3>
                <p className="mt-1 text-sm text-[#d4dced]">{activeCard.location}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeCard.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#edf2ff]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white p-6 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c9a44b]">{activeCard.source}</p>
              <h4 className="mt-3 text-2xl font-bold text-[#0f1f3d]">Preview, Discuss, Secure</h4>
              <p className="mt-3 text-sm leading-relaxed text-[#5a6780]">
                Explore each featured development visually, then contact KSMC for due diligence support, negotiation guidance, and next-step planning.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                {activeCardIsInternal ? (
                  <Link href={activeCard.href} className="button-ghost flex-1 text-[10px]">
                    Open Gallery
                  </Link>
                ) : (
                  <a
                    href={activeCard.href}
                    target={activeCardIsExternal ? '_blank' : undefined}
                    rel={activeCardIsExternal ? 'noreferrer' : undefined}
                    className="button-ghost flex-1 text-[10px]"
                  >
                    {activeCardIsExternal ? 'View Project Site' : 'Discuss This Project'}
                  </a>
                )}
                <Link href="/#contact" className="button-primary flex-1 text-[10px]">
                  Talk to KSMC
                </Link>
              </div>

              <div className="mt-7">
                <p className="section-label mb-3">Project Carousel</p>
                <div className="grid grid-cols-2 gap-2">
                  {filteredCards.map((card, index) => (
                    <button
                      key={card.name}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold uppercase tracking-[0.12em] transition ${
                        index === activeIndex
                          ? 'border-[#c9a44b] bg-[#fff8e7] text-[#0f1f3d]'
                          : 'border-[#0f1f3d]/15 bg-white text-[#64718a] hover:border-[#c9a44b]/60'
                      }`}
                    >
                      {card.name}
                    </button>
                  ))}
                </div>

                <div className="mt-4 flex gap-2">
                  <button type="button" onClick={handlePrev} className="button-ghost flex-1 text-[10px]">
                    Previous
                  </button>
                  <button type="button" onClick={handleNext} className="button-ghost flex-1 text-[10px]">
                    Next
                  </button>
                </div>
              </div>
            </div>
              </>
            ) : (
              <div className="col-span-2 bg-white p-10 text-center sm:p-14">
                <p className="section-label mb-3">No {selectedCountry} Listings Yet</p>
                <h3 className="text-3xl font-bold text-[#0f1f3d]">New Opportunities Coming Shortly</h3>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#5a6780]">
                  We are currently adding {selectedCountry} developments. In the meantime, reach out and we will discuss suitable options and notify you first when listings are added.
                </p>
                <div className="mt-6">
                  <Link href="/#contact" className="button-primary">
                    Talk to KSMC
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 ring-card p-6 sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="section-label mb-2">Social Walkthroughs</p>
              <p className="text-sm text-[#5a6780]">
                Open these Facebook tours for additional visuals, then continue the conversation with us.
              </p>
            </div>
            <Link href="/#contact" className="button-primary w-full sm:w-auto">
              Start A Property Discussion
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
            {socialTours.map((tour) => (
              <a
                key={tour.label}
                href={tour.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-[#0f1f3d]/12 bg-white px-4 py-4 text-sm font-semibold text-[#0f1f3d] transition hover:border-[#c9a44b] hover:text-[#c9a44b]"
              >
                {tour.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
