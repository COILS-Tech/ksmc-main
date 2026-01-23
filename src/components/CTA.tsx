export default function CTA() {
  return (
    <section id="contact" className="scroll-mt-40 py-32 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-inter text-sm font-light tracking-[0.3em] uppercase text-[#C9A44B] mb-4">GET IN TOUCH</p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-[#0C1A31] mb-6">
            Let's Work As One
          </h2>
          <p className="font-inter text-xl text-gray-600 font-light max-w-2xl mx-auto mb-6">
            Whatever your vision, we'll help you protect it, grow it, and make it real - together.
          </p>
          <div className="max-w-3xl mx-auto mt-6 space-y-4">
            <p className="font-inter text-lg text-[#0C1A31] font-medium">
              <span className="text-[#C9A44B] font-bold">Joint Venture Partners Welcome:</span> Whether you're in the diaspora looking for trusted partners or a landowner seeking development expertise and funding, KSMC Group is ready to collaborate.
            </p>
          </div>
        </div>

        {/* Contact form */}
        <div className="max-w-3xl mx-auto bg-gray-50 p-10 md:p-14">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <input
                  type="text"
                  placeholder="First Name"
                  className="font-inter w-full px-0 py-4 border-0 border-b-2 border-[#C9A44B]/30 bg-transparent focus:outline-none focus:border-[#C9A44B] transition-colors text-lg"
                />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Last Name"
                  className="font-inter w-full px-0 py-4 border-0 border-b-2 border-[#C9A44B]/30 bg-transparent focus:outline-none focus:border-[#C9A44B] transition-colors text-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="font-inter w-full px-0 py-4 border-0 border-b-2 border-[#C9A44B]/30 bg-transparent focus:outline-none focus:border-[#C9A44B] transition-colors text-lg"
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="font-inter w-full px-0 py-4 border-0 border-b-2 border-[#C9A44B]/30 bg-transparent focus:outline-none focus:border-[#C9A44B] transition-colors text-lg"
                />
              </div>
            </div>

            <div>
              <textarea
                rows={4}
                placeholder="Your Message"
                className="font-inter w-full px-0 py-4 border-0 border-b-2 border-[#C9A44B]/30 bg-transparent focus:outline-none focus:border-[#C9A44B] transition-colors text-lg resize-none"
              />
            </div>

            <div className="flex items-center space-x-3">
              <input type="checkbox" id="consent" className="w-4 h-4" />
              <label htmlFor="consent" className="font-inter text-sm text-gray-600">
                I agree to receive property updates from KSMC Properties
              </label>
            </div>

            <button
              type="submit"
              className="font-inter w-full md:w-auto px-12 py-4 bg-[#C9A44B] text-[#0C1A31] font-medium tracking-wider uppercase hover:bg-[#d4b05f] transition-colors"
            >
              SUBMIT ENQUIRY
            </button>
          </form>
        </div>

        {/* Contact details */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
          <div>
            <p className="font-inter text-sm font-light tracking-wider uppercase text-[#C9A44B] mb-2">EMAIL</p>
            <a href="mailto:info@ksmc-group.com" className="font-inter text-lg font-medium text-[#0C1A31] hover:text-[#C9A44B] transition-colors">
              info@ksmc-group.com
            </a>
          </div>
          <div>
            <p className="font-inter text-sm font-light tracking-wider uppercase text-[#C9A44B] mb-2">PHONE</p>
            <div className="space-y-1">
              <a href="tel:+2348065281411" className="font-inter block text-lg font-medium text-[#0C1A31] hover:text-[#C9A44B] transition-colors">
                +234 806 528 1411 <span className="text-sm text-gray-500">(NG)</span>
              </a>
              <a href="tel:+27787828630" className="font-inter block text-lg font-medium text-[#0C1A31] hover:text-[#C9A44B] transition-colors">
                +27 78 782 8630 <span className="text-sm text-gray-500">(SA)</span>
              </a>
            </div>
          </div>
          <div>
            <p className="font-inter text-sm font-light tracking-wider uppercase text-[#C9A44B] mb-2">LOCATIONS</p>
            <p className="font-inter text-lg font-medium text-[#0C1A31]">Abuja • Enugu • Cape Town • Johannesburg</p>
          </div>
        </div>
      </div>
    </section>
  );
}
