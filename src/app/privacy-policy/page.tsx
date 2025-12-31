import Link from 'next/link';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white pt-64 pb-16">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Breadcrumb Navigation */}
        <nav className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center text-[#C9A44B] hover:text-[#0C1A31] transition-colors text-sm font-medium uppercase tracking-wider"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>
        </nav>
        
        <h1 className="text-4xl font-bold text-[#0C1A31] mb-4">Privacy Policy</h1>
        <p className="text-gray-600 mb-12">Last updated: December 31, 2025</p>

        {/* Section 1 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0C1A31] mb-4">1. Introduction</h2>
          <p className="text-gray-700 mb-4">
            KSMC Group ("KSMC", "we", "us") respects your privacy and is committed to protecting your Personal 
            Information in accordance with applicable laws, including the Protection of Personal Information Act (POPIA) 
            in South Africa and the Nigeria Data Protection Regulation (NDPR).
          </p>
          <p className="text-gray-700 mb-4">
            This Privacy Policy applies to the KSMC Group website and related online platforms. The site primarily 
            provides information about the KSMC ecosystem and allows users to submit general enquiries.
          </p>
          <p className="text-gray-700">
            Each KSMC division (Real Estate, Marketing & Media, Financial Services, Asset & Property Management, 
            Property Development, Advisory Services) is responsible for its own services and data collection and may 
            have its own Privacy Policies and Terms & Conditions. This group-level Privacy Policy covers only 
            information collected via the KSMC Group website and enquiry forms.
          </p>
        </section>

        {/* Section 2 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0C1A31] mb-4">2. Information We Collect</h2>
          <p className="text-gray-700 mb-4">At a group level, we may collect:</p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
            <li>
              <strong>Identity & Contact Details:</strong> Name, email address, phone number, and company (if applicable) 
              submitted via enquiry forms.
            </li>
            <li>
              <strong>Service-Related Information:</strong> Enquiry details, requests, or preferences shared through forms.
            </li>
            <li>
              <strong>Device & Usage Data:</strong> IP address, browser type, device information, and interactions with 
              the website for performance and analytics purposes.
            </li>
          </ul>
          <p className="text-gray-700">
            No sensitive financial information is collected at the group level. Each division may collect additional 
            information relevant to its services under its own Privacy Policy.
          </p>
        </section>

        {/* Section 3 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0C1A31] mb-4">3. How We Use Your Information</h2>
          <p className="text-gray-700 mb-4">We process your information for the following purposes:</p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
            <li>Responding to enquiries or requests submitted through the group website</li>
            <li>Routing enquiries to the relevant KSMC division</li>
            <li>Improving website performance and user experience</li>
            <li>Administrative communication related to your enquiry</li>
          </ul>
          <p className="text-gray-700">
            Each KSMC division may process your information independently for their services in accordance with their 
            own Privacy Policies.
          </p>
        </section>

        {/* Section 4 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0C1A31] mb-4">4. Sharing of Information</h2>
          <p className="text-gray-700 mb-4">
            Group-level information may be shared internally only to route enquiries and provide appropriate responses.
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
            <li>
              External service providers who support the website (e.g., hosting, analytics, form handling) may also 
              have access, strictly in accordance with applicable law.
            </li>
            <li>
              Each KSMC division is responsible for further processing of enquiries related to its services.
            </li>
          </ul>
          <p className="text-gray-700">
            We will never sell your personal information to third parties.
          </p>
        </section>

        {/* Section 5 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0C1A31] mb-4">5. Cookies & Tracking</h2>
          <p className="text-gray-700 mb-4">
            The KSMC Group website uses cookies and tracking technologies to maintain functionality, improve performance, 
            and enhance user experience.
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
            <li>Each division may also use cookies or tracking tools specific to its services.</li>
            <li>You can control cookies via your browser settings, but some functionality may be limited.</li>
          </ul>
        </section>

        {/* Section 6 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0C1A31] mb-4">6. Security & Retention</h2>
          <p className="text-gray-700 mb-4">
            We take reasonable measures to protect information collected at the group level:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
            <li>
              Data submitted via enquiry forms is retained only as long as necessary to respond to enquiries.
            </li>
            <li>
              Each division retains and protects information collected for its services in line with its own Privacy 
              Policies and legal obligations.
            </li>
            <li>
              We implement industry-standard security measures including encryption, access controls, and regular 
              security assessments.
            </li>
          </ul>
        </section>

        {/* Section 7 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0C1A31] mb-4">7. Your Rights</h2>
          <p className="text-gray-700 mb-4">Under applicable data protection laws, you may:</p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
            <li>Access your group-level information</li>
            <li>Request correction or deletion of your group-level information</li>
            <li>Withdraw consent for the use of your information for enquiry purposes</li>
            <li>Object to processing of your personal information</li>
            <li>Request restriction of processing</li>
            <li>Request data portability</li>
          </ul>
          <p className="text-gray-700">
            Requests regarding division-specific data should be submitted directly to the relevant division using the 
            contact details in their Privacy Policies.
          </p>
        </section>

        {/* Section 8 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0C1A31] mb-4">8. International Data Transfers</h2>
          <p className="text-gray-700">
            KSMC operates across Nigeria and South Africa. Your information may be transferred to and processed in 
            either country. We ensure that appropriate safeguards are in place to protect your information in 
            compliance with applicable data protection laws.
          </p>
        </section>

        {/* Section 9 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0C1A31] mb-4">9. Children's Privacy</h2>
          <p className="text-gray-700">
            Our services are not intended for individuals under the age of 18. We do not knowingly collect personal 
            information from children. If you believe we have collected information from a child, please contact us 
            immediately.
          </p>
        </section>

        {/* Section 10 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0C1A31] mb-4">10. Updates to this Policy</h2>
          <p className="text-gray-700">
            This Privacy Policy may be updated periodically to reflect changes in our practices or legal requirements. 
            We will notify users of any material changes by posting the updated policy on our website with a revised 
            "Last updated" date. Continued use of the KSMC Group website constitutes acceptance of the latest version.
          </p>
        </section>

        {/* Section 11 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0C1A31] mb-4">11. Contact Us</h2>
          <p className="text-gray-700 mb-4">
            If you have any questions about this Privacy Policy or wish to exercise your rights, please contact us:
          </p>
          <div className="text-gray-700 space-y-2">
            <p><strong>Email:</strong> privacy@ksmcgroup.com</p>
            <p><strong>Phone (Nigeria):</strong> +234 XXX XXX XXXX</p>
            <p><strong>Phone (South Africa):</strong> +27 XX XXX XXXX</p>
            <p><strong>Address:</strong> KSMC Group Headquarters</p>
          </div>
        </section>

        {/* Governing Law */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0C1A31] mb-4">12. Governing Law</h2>
          <p className="text-gray-700">
            This Privacy Policy is governed by the laws of Nigeria and South Africa, and you consent to the exclusive 
            jurisdiction of the courts in these countries for any disputes arising from this policy.
          </p>
        </section>
      </div>
    </div>
  );
}
