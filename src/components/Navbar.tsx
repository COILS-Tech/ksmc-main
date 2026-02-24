'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const navLinks = [
  { href: '/#ecosystem', label: 'Ecosystem' },
  { href: '/#impact', label: 'Impact' },
  { href: '/#properties', label: 'Projects' },
  { href: '/#contact', label: 'Contact' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 sm:px-6 lg:px-8 pt-4">
      <nav className="container-shell glass-card rounded-2xl">
        <div className="flex h-28 items-center justify-between">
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
          <div className="md:hidden border-t border-[#0f1f3d]/10 px-1 pb-4 pt-3 space-y-2">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block rounded-xl px-4 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#0f1f3d] hover:bg-white/80"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              className="button-primary w-full"
              onClick={() => setIsMenuOpen(false)}
            >
              Make Enquiry
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
