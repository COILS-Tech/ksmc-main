export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-[#0C1A31] text-white overflow-hidden">
      {/* Video or image background overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0C1A31]/40 via-[#0C1A31]/60 to-[#0C1A31] z-0" />
      
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C9A44B] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#C9A44B] rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Animated intro text */}
        <div className="mb-6 space-y-2">
          <p className="text-sm md:text-base font-light tracking-[0.3em] uppercase text-gray-300 animate-fade-in">Real Estate. Finance. Marketing. Management. Development.</p>
        </div>

        {/* Main heading */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight tracking-tight">
          Every Angle.
          <span className="block mt-2 text-[#C9A44B]">One Ecosystem.</span>
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl font-light text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          KSMC was built on one belief: real impact happens when everything connects.
        </p>

        {/* CTA Button */}
        <button className="group relative px-10 py-4 bg-[#C9A44B] text-[#0C1A31] font-medium text-lg rounded-none hover:bg-[#d4b05f] transition-all duration-300">
          <span className="relative z-10">EXPLORE KSMC ECOSYSTEM</span>
        </button>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
