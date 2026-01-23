'use client';

import { useState, useEffect } from 'react';

export default function Hero() {
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    // Hide banner after 60 seconds (1 minute)
    const timer = setTimeout(() => {
      setShowBanner(false);
    }, 60000);

    // Cleanup timer on unmount
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-[#0C1A31] text-white overflow-hidden">
      {/* Rolling Banner - Only shows for 1 minute */}
      {showBanner && (
        <div className="absolute top-0 left-0 w-full bg-[#C9A44B] py-3 z-50 overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            <span className="font-inter inline-block px-8 text-[#0C1A31] font-semibold text-sm md:text-base">
              🏠 Bridging the Diaspora Trust Deficit • 💼 Joint Venture Partners Welcome • 🌍 Operating in Nigeria & South Africa • 🤝 Land Development Opportunities Available • 
            </span>
            <span className="font-inter inline-block px-8 text-[#0C1A31] font-semibold text-sm md:text-base">
              🏠 Bridging the Diaspora Trust Deficit • 💼 Joint Venture Partners Welcome • 🌍 Operating in Nigeria & South Africa • 🤝 Land Development Opportunities Available • 
            </span>
          </div>
        </div>
      )}

      {/* Video Background - Fades in and out */}
      <div className="absolute inset-0 z-0 animate-fade-in-out">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C1A31]/70 via-[#0C1A31]/60 to-[#0C1A31]" />
      </div>

      {/* Animated Geometric Background - Alternates with video */}
      <div className="absolute inset-0 z-0 animate-fade-in-out-reverse">
        {/* Animated gradient mesh */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0C1A31] via-[#1a2947] to-[#0C1A31] animate-pulse-glow" />
        
        {/* Floating geometric shapes */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-[#C9A44B]/30 rotate-45 animate-float" />
        <div className="absolute bottom-1/3 right-1/4 w-40 h-40 border-2 border-[#C9A44B]/20 rounded-full animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-2/3 left-1/3 w-24 h-24 border-2 border-[#C9A44B]/40 animate-float" style={{ animationDelay: '4s' }} />
        
        {/* Rotating rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-[#C9A44B]/10 rounded-full animate-rotate-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[#C9A44B]/5 rounded-full animate-rotate-slow" style={{ animationDirection: 'reverse', animationDuration: '30s' }} />
      </div>
      
      {/* Animated background blobs */}
      <div className="absolute inset-0 opacity-20 z-0">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-[#C9A44B] rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-[#C9A44B] rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-[#C9A44B]/50 rounded-full blur-3xl animate-blob" style={{ animationDelay: '4s' }} />
      </div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 z-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-[#C9A44B]/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Animated intro text */}
        <div className="mb-8 space-y-2 animate-fade-in">
          <p className="font-inter text-xs md:text-sm font-light tracking-[0.4em] uppercase text-gray-400">
            Real Estate. Finance. Marketing. Management. Development.
          </p>
        </div>

        {/* Main heading */}
        <h1 className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight tracking-tight animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Every Angle.
          <span className="block mt-2 text-[#C9A44B] animate-slide-in-right" style={{ animationDelay: '0.4s' }}>One Ecosystem.</span>
        </h1>

        {/* Subheading */}
        <p className="font-inter text-lg md:text-xl font-light text-gray-300 mb-6 max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          KSMC was built on one belief: real impact happens when everything connects.
        </p>

        {/* Diaspora Message */}
        <div className="mb-12 max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
          <p className="font-inter text-base md:text-lg font-light text-[#C9A44B] leading-relaxed border-l-4 border-[#C9A44B] pl-6 py-3">
            We're poised to bridging the diaspora trust deficit back home, while ensuring they get value for their money.
          </p>
        </div>

        {/* CTA Button */}
        <button className="font-inter group relative px-12 py-4 bg-[#C9A44B] text-[#0C1A31] font-semibold text-base tracking-wide rounded-full hover:bg-[#d4b05f] hover:scale-105 transition-all duration-300 uppercase animate-scale-in shadow-lg hover:shadow-2xl" style={{ animationDelay: '0.8s' }}>
          <span className="relative z-10">Explore K-SMC Ecosystem</span>
        </button>
      </div>
    </section>
  );
}
