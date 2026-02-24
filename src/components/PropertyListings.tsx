export default function PropertyListings() {
  return (
    <section id="properties" className="scroll-mt-36 px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="container-shell">
        <div className="ring-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="bg-[linear-gradient(165deg,#0c1a31,#1a2d50)] px-8 py-12 text-white sm:px-10 lg:px-12">
              <p className="section-label text-[#c9a44b]">Featured Developments</p>
              <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
                Curated Investment Opportunities Are On The Way.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#d4dced] sm:text-lg">
                We are preparing a premium portfolio of high-potential developments across Nigeria and South Africa. Each listing will include transparent data, visuals, and investment context.
              </p>
            </div>

            <div className="relative bg-[#f5f7fb] px-8 py-12 sm:px-10 lg:px-12">
              <div className="absolute -right-20 -top-16 h-48 w-48 rounded-full bg-[#c9a44b]/20 blur-3xl" />
              <div className="relative">
                <div className="mb-7 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#0f1f3d] shadow-lg">
                  <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-[#0f1f3d]">Coming Soon</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-[#5a6780]">
                  Be first in line when listings go live. Reach out now to get notified and receive early access updates.
                </p>
                <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#c9a44b]/35 bg-white px-4 py-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#c9a44b] animate-pulse" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0f1f3d]">Portfolio in development</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
