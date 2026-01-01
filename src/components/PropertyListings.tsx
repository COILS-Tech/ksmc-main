const properties: any[] = [];

export default function PropertyListings() {
  return (
    <section id="properties" className="scroll-mt-40 py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <p className="text-sm font-light tracking-[0.3em] uppercase text-gray-500 mb-4">FEATURED DEVELOPMENTS</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0C1A31] mb-6">
            Discover Your Perfect
            <span className="block mt-2 text-[#C9A44B]">Investment</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light">
            Explore our exclusive portfolio of luxury properties and developments across Nigeria and South Africa.
          </p>
        </div>

        {/* Coming Soon Message */}
        <div className="flex items-center justify-center py-32 animate-fade-in-up">
          <div className="text-center max-w-2xl">
            <div className="mb-8">
              <div className="inline-block p-6 bg-white rounded-full shadow-lg border-4 border-[#C9A44B] mb-6">
                <svg className="w-16 h-16 text-[#0C1A31]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
            </div>
            <h3 className="text-5xl font-bold text-[#0C1A31] mb-4">
              Coming Soon!
            </h3>
            <p className="text-xl text-gray-600 font-light mb-8">
              We're curating an exclusive collection of premium properties and developments. 
              Check back soon to discover exceptional investment opportunities.
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="flex items-center gap-2 text-[#C9A44B]">
                <div className="w-2 h-2 bg-[#C9A44B] rounded-full animate-pulse"></div>
                <span className="text-sm font-medium uppercase tracking-wider">In Development</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
