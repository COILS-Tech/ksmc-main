export default function HowItWorks() {
  return (
    <section id="impact" className="scroll-mt-40 py-32 px-4 sm:px-6 lg:px-8 bg-[#0C1A31] text-white">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <p className="text-sm font-light tracking-[0.3em] uppercase text-[#C9A44B] mb-4">RESULTS THAT SPEAK FOR THEMSELVES</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            The Metrics
            <span className="block mt-2 text-[#C9A44B]">Of Momentum</span>
          </h2>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="text-center group">
            <div className="mb-4">
              <div className="text-5xl md:text-6xl font-bold mb-2 text-[#C9A44B]">₦50B+</div>
              <p className="text-sm font-light tracking-wider uppercase text-gray-400">Assets Under Management</p>
            </div>
          </div>

          <div className="text-center group">
            <div className="mb-4">
              <div className="text-5xl md:text-6xl font-bold mb-2 text-[#C9A44B]">2000+</div>
              <p className="text-sm font-light tracking-wider uppercase text-gray-400">Properties Under Management</p>
            </div>
          </div>

          <div className="text-center group">
            <div className="mb-4">
              <div className="text-5xl md:text-6xl font-bold mb-2 text-[#C9A44B]">₦75B+</div>
              <p className="text-sm font-light tracking-wider uppercase text-gray-400">In Real Estate Sales</p>
            </div>
          </div>

          <div className="text-center group">
            <div className="mb-4">
              <div className="text-5xl md:text-6xl font-bold mb-2 text-[#C9A44B]">25K+</div>
              <p className="text-sm font-light tracking-wider uppercase text-gray-400">Clients Served</p>
            </div>
          </div>
        </div>

        {/* Additional info */}
        <div className="mt-20 text-center">
          <p className="text-xl font-light text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Operating across Nigeria and South Africa, KSMC delivers precision, scale, and results - making us one of Africa's fastest-growing integrated property ecosystems.
          </p>
        </div>
      </div>
    </section>
  );
}
