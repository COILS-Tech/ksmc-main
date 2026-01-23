export default function HowItWorks() {
  return (
    <section id="impact" className="scroll-mt-40 py-32 px-4 sm:px-6 lg:px-8 bg-[#0C1A31] text-white">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <p className="font-inter text-sm font-light tracking-[0.3em] uppercase text-[#C9A44B] mb-4">RESULTS THAT SPEAK FOR THEMSELVES</p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            The Metrics
            <span className="block mt-2 text-[#C9A44B]">Of Momentum</span>
          </h2>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="text-center group hover:scale-110 transition-transform duration-300 cursor-pointer animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="mb-4">
              <div className="font-playfair text-5xl md:text-6xl font-bold mb-2 text-[#C9A44B] group-hover:text-white transition-colors duration-300">$1M+</div>
              <p className="font-inter text-sm font-light tracking-wider uppercase text-gray-400 group-hover:text-[#C9A44B] transition-colors duration-300">Assets Under Management</p>
            </div>
          </div>

          <div className="text-center group hover:scale-110 transition-transform duration-300 cursor-pointer animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="mb-4">
              <div className="font-playfair text-5xl md:text-6xl font-bold mb-2 text-[#C9A44B] group-hover:text-white transition-colors duration-300">1000+</div>
              <p className="font-inter text-sm font-light tracking-wider uppercase text-gray-400 group-hover:text-[#C9A44B] transition-colors duration-300">Properties Under Management</p>
            </div>
          </div>

          <div className="text-center group hover:scale-110 transition-transform duration-300 cursor-pointer animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="mb-4">
              <div className="font-playfair text-5xl md:text-6xl font-bold mb-2 text-[#C9A44B] group-hover:text-white transition-colors duration-300">$15M+</div>
              <p className="font-inter text-sm font-light tracking-wider uppercase text-gray-400 group-hover:text-[#C9A44B] transition-colors duration-300">In Real Estate Sales</p>
            </div>
          </div>

          <div className="text-center group hover:scale-110 transition-transform duration-300 cursor-pointer animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="mb-4">
              <div className="font-playfair text-5xl md:text-6xl font-bold mb-2 text-[#C9A44B] group-hover:text-white transition-colors duration-300">1000+</div>
              <p className="font-inter text-sm font-light tracking-wider uppercase text-gray-400 group-hover:text-[#C9A44B] transition-colors duration-300">Clients Served</p>
            </div>
          </div>
        </div>

        {/* Land Partnership Section */}
        <div className="mt-24 mb-16 max-w-5xl mx-auto">
          <div className="bg-[#C9A44B]/10 border-2 border-[#C9A44B] p-10 md:p-12 text-center">
            <h3 className="font-playfair text-3xl md:text-4xl font-bold mb-6 text-[#C9A44B]">
              Have Land? Let's Build Together
            </h3>
            <p className="font-inter text-lg md:text-xl font-light text-gray-300 leading-relaxed">
              Do you have a land and want to add value? We come in with our expertise and funding to give you state of the art properties. Partner with KSMC Group for joint venture opportunities that transform your vision into reality.
            </p>
          </div>
        </div>

        {/* Additional info */}
        <div className="mt-20 text-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <p className="font-inter text-xl font-light text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Operating across Nigeria and South Africa, KSMC delivers precision, scale, and results - making us one of Africa's fastest-growing integrated property ecosystems.
          </p>
        </div>
      </div>
    </section>
  );
}
