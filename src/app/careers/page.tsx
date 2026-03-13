import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';

const requirements = [
  'Proven track record in similar job roles either in banking or real estate.',
  'Excellent communication and client management skills.',
  'Project management, problem solving, and adaptability skills.',
  'Proficiency in Microsoft Office (Excel, Word, PowerPoint), plus data management and reporting.',
  'Digital marketing and social media management experience; UI/UX design skills are a plus.',
];

const responsibilities = [
  'Lead operations, marketing, and client relations across K-SMC Group real estate developments.',
  'Coordinate projects with a high level of professionalism and follow-through.',
  'Support sales and marketing execution for ongoing developments.',
  'Manage client relationships and maintain a strong service experience from enquiry through delivery.',
];

export const metadata: Metadata = {
  title: 'Careers | K-SMC Group',
  description:
    'Explore career opportunities at K-SMC Group and apply for current openings across operations, marketing, project coordination, and client relations.',
};

export default function CareersPage() {
  return (
    <main className="min-h-screen overflow-x-clip pt-52 sm:pt-56 lg:pt-60">
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="container-shell">
          <div className="ring-card overflow-hidden">
            <div className="relative px-6 py-12 sm:px-10 sm:py-14 lg:px-14">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,164,75,0.18),transparent_28%),linear-gradient(135deg,rgba(12,26,49,0.04),rgba(12,26,49,0))]" />
              <div className="relative grid gap-10 lg:grid-cols-[1.4fr_0.8fr] lg:items-end">
                <div>
                  <p className="section-label mb-4">Careers At K-SMC Group</p>
                  <h1 className="section-title max-w-4xl text-balance">
                    Join The Team Building Real Estate Operations That Actually Move Projects Forward
                  </h1>
                  <p className="section-body mt-6 max-w-3xl">
                    We are currently hiring for a cross-functional role spanning operations, marketing, project coordination, sales support, and client management for our real estate developments.
                  </p>
                </div>

                <div className="rounded-[2rem] bg-[#0f1f3d] p-6 text-white shadow-[0_20px_45px_rgba(15,31,61,0.25)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e0bc66]">Now Open</p>
                  <p className="mt-3 font-playfair text-2xl font-bold leading-tight">
                    Operations, Marketing & Client Relations Lead
                  </p>
                  <div className="mt-6 space-y-3 text-sm text-white/80">
                    <p>Application deadline: March 25, 2026</p>
                    <p>Application email: info@ksmc-group.com</p>
                    <p>Sector focus: Real estate development</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="container-shell">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <article className="ring-card p-6 sm:p-8 lg:p-10">
              <p className="section-label mb-3">Open Position</p>
              <h2 className="text-3xl font-bold text-[#0f1f3d] sm:text-4xl">
                Operations, Marketing & Client Relations Lead
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#53607a]">
                K-SMC Group seeks a dynamic goal-getter to lead operations, marketing, and client relations for our real estate developments. This role is suited to someone who can coordinate moving parts, support business growth, and manage client-facing execution in a professional manner.
              </p>

              <div className="mt-10 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="text-lg font-semibold text-[#0f1f3d]">Key Responsibilities</h3>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#53607a]">
                    {responsibilities.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#c9a44b]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-[#0f1f3d]">Candidate Profile</h3>
                  <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#53607a]">
                    <p>
                      Strong fit for candidates with relevant experience in banking, real estate, or adjacent client-facing operational roles.
                    </p>
                    <p>
                      The strongest applicants will combine commercial awareness, project coordination discipline, and confident communication with clients and internal stakeholders.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            <aside className="space-y-6">
              <div className="ring-card p-6 sm:p-8">
                <p className="section-label mb-3">Requirements</p>
                <ul className="space-y-3 text-sm leading-relaxed text-[#53607a]">
                  {requirements.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#0f1f3d]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ring-card p-6 sm:p-8">
                <p className="section-label mb-3">How To Apply</p>
                <div className="space-y-4 text-sm leading-relaxed text-[#53607a]">
                  <p>Send your CV and cover letter to the K-SMC Group team before March 25, 2026.</p>
                  <a
                    href="mailto:info@ksmc-group.com?subject=Application%20for%20Operations%2C%20Marketing%20%26%20Client%20Relations%20Lead"
                    className="button-primary w-full"
                  >
                    Apply via Email
                  </a>
                  <p>
                    Email address:{' '}
                    <a href="mailto:info@ksmc-group.com" className="font-semibold text-[#0f1f3d] hover:text-[#c9a44b]">
                      info@ksmc-group.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="ring-card p-6 sm:p-8">
                <p className="section-label mb-3">Looking For Other Information?</p>
                <div className="flex flex-col gap-3">
                  <Link href="/#contact" className="button-ghost w-full">
                    General Enquiries
                  </Link>
                  <Link href="/#properties" className="button-ghost w-full">
                    View Projects
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
