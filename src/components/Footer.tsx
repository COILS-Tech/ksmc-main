import Link from 'next/link';
import Image from 'next/image';

const quickLinks = [
  { href: '/#ecosystem', label: 'Ecosystem' },
  { href: '/#impact', label: 'Impact' },
  { href: '/#properties', label: 'Projects' },
  { href: '/careers', label: 'Careers' },
  { href: '/#contact', label: 'Contact' },
];

const serviceLinks = ['Real Estate', 'Marketing', 'Finance', 'Management'];

export default function Footer() {
  return (
    <footer className="mt-10 bg-[linear-gradient(165deg,#091124,#0f1f3d)] px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="container-shell">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Image
              src="/K-SMC-alternate-no-bg.png"
              alt="KSMC Group"
              width={360}
              height={110}
              className="h-20 w-auto object-contain"
            />
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#cad2e3]">
              KSMC creates a connected ecosystem across real estate, marketing, finance, and management so every investment decision has strategic backing.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e0bc66]">Quick Links</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#d3daea]">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="hover:text-[#e0bc66]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e0bc66]">Services</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#d3daea]">
              {serviceLinks.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#b7c2d8] md:flex-row md:items-center">
          <p>© 2026 KSMC Group. All rights reserved.</p>
          <div className="flex gap-5 uppercase tracking-[0.15em]">
            <Link href="/privacy-policy" className="hover:text-[#e0bc66]">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#e0bc66]">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
