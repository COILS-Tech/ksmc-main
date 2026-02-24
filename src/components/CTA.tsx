export default function CTA() {
  return (
    <section id="contact" className="scroll-mt-36 px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="container-shell">
        <div className="text-center mb-12">
          <p className="section-label mb-4">Get In Touch</p>
          <h2 className="section-title">Let's Work As One</h2>
          <p className="section-body mx-auto mt-5 max-w-2xl">
            Whether you are in the diaspora seeking trusted partners, or a landowner ready to build, KSMC is ready to collaborate.
          </p>
        </div>

        <div className="ring-card p-7 sm:p-9 lg:p-12">
          <form className="space-y-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <input
                type="text"
                placeholder="First Name"
                className="w-full rounded-2xl border border-[#0f1f3d]/15 bg-white/85 px-4 py-3.5 text-sm text-[#0f1f3d] outline-none transition focus:border-[#c9a44b]"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="w-full rounded-2xl border border-[#0f1f3d]/15 bg-white/85 px-4 py-3.5 text-sm text-[#0f1f3d] outline-none transition focus:border-[#c9a44b]"
              />
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-2xl border border-[#0f1f3d]/15 bg-white/85 px-4 py-3.5 text-sm text-[#0f1f3d] outline-none transition focus:border-[#c9a44b]"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full rounded-2xl border border-[#0f1f3d]/15 bg-white/85 px-4 py-3.5 text-sm text-[#0f1f3d] outline-none transition focus:border-[#c9a44b]"
              />
            </div>

            <textarea
              rows={5}
              placeholder="Your Message"
              className="w-full rounded-2xl border border-[#0f1f3d]/15 bg-white/85 px-4 py-3.5 text-sm text-[#0f1f3d] outline-none transition focus:border-[#c9a44b]"
            />

            <label className="flex items-start gap-3 text-sm text-[#53607a]">
              <input type="checkbox" className="mt-1 h-4 w-4 accent-[#c9a44b]" />
              I agree to receive property updates from KSMC Properties.
            </label>

            <button type="submit" className="button-primary w-full sm:w-auto">
              Submit Enquiry
            </button>
          </form>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="ring-card p-6 text-center">
            <p className="section-label mb-2">Email</p>
            <a href="mailto:info@ksmc-group.com" className="text-lg font-semibold text-[#0f1f3d] hover:text-[#c9a44b]">
              info@ksmc-group.com
            </a>
          </div>
          <div className="ring-card p-6 text-center">
            <p className="section-label mb-2">Phone</p>
            <a href="tel:+2348065281411" className="block text-base font-semibold text-[#0f1f3d] hover:text-[#c9a44b]">
              +234 806 528 1411 (NG)
            </a>
            <a href="tel:+27787828630" className="mt-1 block text-base font-semibold text-[#0f1f3d] hover:text-[#c9a44b]">
              +27 78 782 8630 (SA)
            </a>
          </div>
          <div className="ring-card p-6 text-center">
            <p className="section-label mb-2">Locations</p>
            <p className="text-base font-semibold text-[#0f1f3d]">Abuja • Enugu • Cape Town • Johannesburg</p>
          </div>
        </div>
      </div>
    </section>
  );
}
