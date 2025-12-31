import Link from 'next/link';

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-white pt-64 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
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
        
        <h1 className="text-4xl md:text-5xl font-bold text-[#0C1A31] mb-8">
          Terms & Conditions
        </h1>
        
        <div className="space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-[#0C1A31] mb-4">1. Introduction</h2>
            <p className="mb-4">
              Welcome to KSMC Group. These terms and conditions outline the rules and regulations 
              for the use of KSMC Group's website and services.
            </p>
            <p>
              By accessing this website and using our services, we assume you accept these terms 
              and conditions. Do not continue to use KSMC Group if you do not agree to all of the 
              terms and conditions stated on this page.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0C1A31] mb-4">2. Intellectual Property Rights</h2>
            <p className="mb-4">
              Other than the content you own, under these Terms, KSMC Group and/or its licensors 
              own all the intellectual property rights and materials contained in this Website.
            </p>
            <p>
              You are granted limited license only for purposes of viewing the material contained 
              on this Website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0C1A31] mb-4">3. Restrictions</h2>
            <p className="mb-4">You are specifically restricted from all of the following:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Publishing any Website material in any other media</li>
              <li>Selling, sublicensing and/or otherwise commercializing any Website material</li>
              <li>Publicly performing and/or showing any Website material</li>
              <li>Using this Website in any way that is or may be damaging to this Website</li>
              <li>Using this Website contrary to applicable laws and regulations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0C1A31] mb-4">4. Your Content</h2>
            <p className="mb-4">
              In these Website Standard Terms and Conditions, "Your Content" shall mean any audio, 
              video text, images or other material you choose to display on this Website. By 
              displaying Your Content, you grant KSMC Group a non-exclusive, worldwide irrevocable, 
              sub licensable license to use, reproduce, adapt, publish, translate and distribute it 
              in any and all media.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0C1A31] mb-4">5. No warranties</h2>
            <p>
              This Website is provided "as is," with all faults, and KSMC Group express no 
              representations or warranties, of any kind related to this Website or the materials 
              contained on this Website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0C1A31] mb-4">6. Limitation of liability</h2>
            <p>
              In no event shall KSMC Group, nor any of its officers, directors and employees, be 
              held liable for anything arising out of or in any way connected with your use of this 
              Website whether such liability is under contract. KSMC Group, including its officers, 
              directors and employees shall not be held liable for any indirect, consequential or 
              special liability arising out of or in any way related to your use of this Website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0C1A31] mb-4">7. Indemnification</h2>
            <p>
              You hereby indemnify to the fullest extent KSMC Group from and against any and/or all 
              liabilities, costs, demands, causes of action, damages and expenses arising in any way 
              related to your breach of any of the provisions of these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0C1A31] mb-4">8. Severability</h2>
            <p>
              If any provision of these Terms is found to be invalid under any applicable law, such 
              provisions shall be deleted without affecting the remaining provisions herein.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0C1A31] mb-4">9. Variation of Terms</h2>
            <p>
              KSMC Group is permitted to revise these Terms at any time as it sees fit, and by using 
              this Website you are expected to review these Terms on a regular basis.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0C1A31] mb-4">10. Assignment</h2>
            <p>
              The KSMC Group is allowed to assign, transfer, and subcontract its rights and/or 
              obligations under these Terms without any notification. However, you are not allowed 
              to assign, transfer, or subcontract any of your rights and/or obligations under these 
              Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0C1A31] mb-4">11. Entire Agreement</h2>
            <p>
              These Terms constitute the entire agreement between KSMC Group and you in relation to 
              your use of this Website, and supersede all prior agreements and understandings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0C1A31] mb-4">12. Governing Law & Jurisdiction</h2>
            <p>
              These Terms will be governed by and interpreted in accordance with the laws of Nigeria 
              and South Africa, and you submit to the non-exclusive jurisdiction of the state and 
              federal courts located in Nigeria and South Africa for the resolution of any disputes.
            </p>
          </section>

          <section className="border-t border-gray-200 pt-8 mt-12">
            <p className="text-sm text-gray-500">
              Last updated: December 31, 2025
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
