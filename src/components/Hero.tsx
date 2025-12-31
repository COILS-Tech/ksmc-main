export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-[#0C1A31] text-white overflow-hidden">
      {/* Video background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-30"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
          {/* Fallback gradient if video doesn't load */}
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C1A31]/70 via-[#0C1A31]/60 to-[#0C1A31]" />
      </div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20 z-0">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-[#C9A44B] rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-[#C9A44B] rounded-full blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-[#C9A44B]/50 rounded-full blur-3xl animate-blob animation-delay-4000" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Animated intro text */}
        <div className="mb-8 space-y-2 animate-fade-in">
          <p className="text-xs md:text-sm font-light tracking-[0.4em] uppercase text-gray-400">
            Real Estate. Finance. Marketing. Management. Development.
          </p>
        </div>

        {/* Main heading */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight tracking-tight animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Every Angle.
          <span className="block mt-2 text-[#C9A44B] animate-slide-in-right" style={{ animationDelay: '0.4s' }}>One Ecosystem.</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl font-light text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          KSMC was built on one belief: real impact happens when everything connects.
        </p>

        {/* CTA Button */}
        <button className="group relative px-12 py-4 bg-[#C9A44B] text-[#0C1A31] font-semibold text-base tracking-wide rounded-full hover:bg-[#d4b05f] hover:scale-105 transition-all duration-300 uppercase animate-scale-in shadow-lg hover:shadow-2xl" style={{ animationDelay: '0.8s' }}>
          <span className="relative z-10">Explore K-SMC Ecosystem</span>
        </button>
      </div>
    </section>
  );
}
