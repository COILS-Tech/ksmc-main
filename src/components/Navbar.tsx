'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const navLinks = [
  { href: '/#ecosystem', label: 'Ecosystem' },
  { href: '/#impact', label: 'Impact' },
  { href: '/#properties', label: 'Projects' },
  { href: '/careers', label: 'Careers' },
  { href: '/#contact', label: 'Contact' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const shouldCompact = window.scrollY > 72;
      setIsCompact(shouldCompact);

      if (!shouldCompact) {
        setIsExpanded(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isCompact || !isExpanded) return;

    const timeoutId = window.setTimeout(() => {
      setIsExpanded(false);
      setIsMenuOpen(false);
    }, 4500);

    return () => window.clearTimeout(timeoutId);
  }, [isCompact, isExpanded, isMenuOpen]);

  const showFullNav = !isCompact || isExpanded;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="container-shell relative">
        <div
          className={`transition-all duration-300 ${
            showFullNav ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-4 opacity-0'
          }`}
        >
          <nav className="glass-card rounded-2xl">
            <div className="flex h-28 items-center justify-between px-6 lg:px-10">
              <Link href="/" className="flex items-center" aria-label="KSMC Home">
                <Image
                  src="/K-SMC-main-logo-no-bg.png"
                  alt="KSMC Group"
                  width={480}
                  height={140}
                  className="h-20 w-auto object-contain lg:h-24"
                  priority
                />
              </Link>

              <div className="hidden md:flex items-center gap-2 lg:gap-3">
                {navLinks.map((item) => (
                  <Link key={item.label} href={item.href} className="button-ghost">
                    {item.label}
                  </Link>
                ))}
                <Link href="/#contact" className="button-primary ml-2">
                  Make Enquiry
                </Link>
              </div>

              <button
                type="button"
                aria-label="Toggle menu"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0f1f3d]/20 text-[#0f1f3d]"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>

            {isMenuOpen && (
              <div className="md:hidden border-t border-[#0f1f3d]/10 px-3 pb-4 pt-3 space-y-2">
                {navLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block rounded-xl px-4 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#0f1f3d] hover:bg-white/80"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsExpanded(false);
                    }}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/#contact"
                  className="button-primary w-full"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsExpanded(false);
                  }}
                >
                  Make Enquiry
                </Link>
              </div>
            )}
          </nav>
        </div>

        {isCompact && !isExpanded && (
          <div className="pointer-events-auto absolute right-0 top-0">
            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              className="glass-card inline-flex items-center gap-3 rounded-full px-4 py-3 text-[#0f1f3d] shadow-[0_14px_35px_rgba(16,32,58,0.18)] transition hover:scale-[1.02]"
              aria-label="Expand navigation"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0f1f3d] text-white">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <circle cx="5" cy="12" r="2.2" />
                  <circle cx="12" cy="12" r="2.2" />
                  <circle cx="19" cy="12" r="2.2" />
                </svg>
              </span>
              <span className="hidden text-xs font-semibold uppercase tracking-[0.18em] sm:inline">Menu</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
