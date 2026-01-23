'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white shadow-md z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-40">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image 
              src="/K-SMC-main-logo-no-bg.png" 
              alt="KSMC Group" 
              width={600} 
              height={200}
              className="h-32 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-3">
            <Link href="/#ecosystem" className="font-inter text-[#0C1A31] hover:bg-[#0C1A31] hover:text-white transition-all text-xs font-medium tracking-wider uppercase px-6 py-2.5 border border-[#0C1A31] rounded-full">
              ECOSYSTEM
            </Link>
            <Link href="/#impact" className="font-inter text-[#0C1A31] hover:bg-[#0C1A31] hover:text-white transition-all text-xs font-medium tracking-wider uppercase px-6 py-2.5 border border-[#0C1A31] rounded-full">
              IMPACT
            </Link>
            <Link href="/#team" className="font-inter text-[#0C1A31] hover:bg-[#0C1A31] hover:text-white transition-all text-xs font-medium tracking-wider uppercase px-6 py-2.5 border border-[#0C1A31] rounded-full">
              TEAM
            </Link>
            <Link href="/#contact" className="font-inter text-[#0C1A31] hover:bg-[#0C1A31] hover:text-white transition-all text-xs font-medium tracking-wider uppercase px-6 py-2.5 border border-[#0C1A31] rounded-full">
              CONNECT
            </Link>
            <Link href="/#contact" className="font-inter bg-[#C9A44B] text-white px-8 py-2.5 text-xs font-medium tracking-wider uppercase hover:bg-[#d4b05f] transition-all border border-[#C9A44B] rounded-full">
              MAKE AN ENQUIRY
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-[#0C1A31]"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-6 space-y-6 border-t border-gray-200">
            <Link
              href="/#ecosystem"
              className="font-inter block text-[#0C1A31] hover:text-[#C9A44B] transition-colors text-sm font-light tracking-wider uppercase"
              onClick={() => setIsMenuOpen(false)}
            >
              ECOSYSTEM
            </Link>
            <Link
              href="/#impact"
              className="font-inter block text-[#0C1A31] hover:text-[#C9A44B] transition-colors text-sm font-light tracking-wider uppercase"
              onClick={() => setIsMenuOpen(false)}
            >
              IMPACT
            </Link>
            <Link
              href="/#team"
              className="font-inter block text-[#0C1A31] hover:text-[#C9A44B] transition-colors text-sm font-light tracking-wider uppercase"
              onClick={() => setIsMenuOpen(false)}
            >
              TEAM
            </Link>
            <Link
              href="/#contact"
              className="font-inter block text-[#0C1A31] hover:text-[#C9A44B] transition-colors text-sm font-light tracking-wider uppercase"
              onClick={() => setIsMenuOpen(false)}
            >
              CONNECT
            </Link>
            <Link
              href="/#contact"
              className="font-inter w-full bg-[#C9A44B] text-[#0C1A31] px-6 py-3 text-sm font-medium tracking-wider uppercase block text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              MAKE AN ENQUIRY
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
