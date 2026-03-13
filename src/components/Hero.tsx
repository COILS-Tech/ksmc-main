'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const particles = [
  { left: '8%', top: '18%', delay: '0s' },
  { left: '16%', top: '64%', delay: '1s' },
  { left: '29%', top: '34%', delay: '2s' },
  { left: '42%', top: '80%', delay: '3s' },
  { left: '55%', top: '22%', delay: '1.6s' },
  { left: '68%', top: '58%', delay: '0.8s' },
  { left: '76%', top: '30%', delay: '2.3s' },
  { left: '88%', top: '72%', delay: '1.4s' },
];

export default function Hero() {
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowBanner(false), 60000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative overflow-hidden px-4 pb-24 pt-36 sm:px-6 lg:px-8 lg:pt-40">
      {showBanner && (
        <div className="absolute inset-x-0 top-24 z-30 mx-auto w-[94%] max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-[#c9a44b] py-2.5 shadow-2xl">
          <div className="flex animate-marquee whitespace-nowrap">
            <span className="px-8 text-xs font-semibold uppercase tracking-[0.15em] text-[#0c1a31] md:text-sm">
              Bridging the diaspora trust deficit • Joint venture partners welcome • Operating in Nigeria and South Africa • Land development opportunities available •
            </span>
            <span className="px-8 text-xs font-semibold uppercase tracking-[0.15em] text-[#0c1a31] md:text-sm">
              Bridging the diaspora trust deficit • Joint venture partners welcome • Operating in Nigeria and South Africa • Land development opportunities available •
            </span>
          </div>
        </div>
      )}

      <div className="container-shell">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0c1a31] px-6 py-20 text-white shadow-[0_30px_80px_rgba(7,13,28,0.55)] sm:px-10 lg:px-14 lg:py-24">
          <div className="absolute inset-0">
            <video autoPlay loop muted playsInline className="h-full w-full object-cover opacity-25">
              <source src="/hero-video.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-[radial-gradient(1000px_500px_at_30%_0%,rgba(201,164,75,0.34),transparent_60%),linear-gradient(155deg,var(--hero-a),var(--hero-b),var(--hero-c))]" />
            <div className="absolute -left-20 top-1/4 h-64 w-64 rounded-full bg-[#c9a44b]/35 blur-3xl animate-pulse-orb" />
            <div className="absolute -right-16 bottom-20 h-72 w-72 rounded-full bg-[#7b8eb8]/25 blur-3xl animate-pulse-orb" style={{ animationDelay: '2s' }} />
          </div>

          <div className="absolute inset-0">
            {particles.map((particle) => (
              <span
                key={`${particle.left}-${particle.top}`}
                className="absolute h-1.5 w-1.5 rounded-full bg-[#c9a44b]/70 animate-drift"
                style={{ left: particle.left, top: particle.top, animationDelay: particle.delay }}
              />
            ))}
          </div>

          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <p className="section-label mb-5 text-[#d2d8e9] animate-fade-up">
              Real Estate • Finance • Marketing • Management • Development
            </p>
            <h1 className="text-5xl font-bold leading-[1.06] text-white sm:text-6xl lg:text-7xl animate-fade-up" style={{ animationDelay: '0.12s' }}>
              Every Angle.
              <span className="mt-2 block text-[#e0bc66]">One Ecosystem.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[#d0d7e6] sm:text-lg animate-fade-up" style={{ animationDelay: '0.24s' }}>
              KSMC Group helps clients pursue smart real estate investments in Nigeria through reliable execution, strong local insight, and carefully structured opportunities across Enugu, Abuja, and South Africa.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row animate-fade-up" style={{ animationDelay: '0.36s' }}>
              <Link href="/#ecosystem" className="button-primary min-w-[220px]">
                Explore Ecosystem
              </Link>
              <Link href="/#contact" className="button-ghost min-w-[220px] border-white/30 bg-white/5 text-white hover:bg-white hover:text-[#0c1a31]">
                Partner With KSMC
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
