const stats = [
  { value: '$1M+', label: 'Assets Under Management' },
  { value: '1000+', label: 'Properties Under Management' },
  { value: '$15M+', label: 'Real Estate Sales' },
  { value: '1000+', label: 'Clients Served' },
];

export default function HowItWorks() {
  return (
    <section id="impact" className="scroll-mt-36 bg-[#0c1a31] px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-24">
      <div className="container-shell">
        <div className="text-center">
          <p className="section-label text-[#c9a44b]">Results That Speak</p>
          <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            The Metrics
            <span className="block text-[#e0bc66]">Of Momentum</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-white/15 bg-white/5 px-6 py-8 text-center transition-transform duration-300 hover:-translate-y-1"
            >
              <p className="text-4xl font-bold text-[#e0bc66] lg:text-5xl">{stat.value}</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#c5cee1]">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-[#c9a44b]/40 bg-[linear-gradient(165deg,rgba(201,164,75,0.2),rgba(201,164,75,0.06))] p-8 text-center sm:p-10">
          <h3 className="text-3xl font-bold text-[#f2d78f] sm:text-4xl">Have Land? Let's Build Together.</h3>
          <p className="mx-auto mt-4 max-w-4xl text-base leading-relaxed text-[#d4dced] sm:text-lg">
            If you have land and want to create long-term value, we combine development expertise and funding to deliver state-of-the-art projects through joint venture partnerships.
          </p>
        </div>

        <p className="mx-auto mt-12 max-w-4xl text-center text-base leading-relaxed text-[#d2d9e8] sm:text-lg">
          Operating across Nigeria and South Africa, KSMC delivers precision, scale, and reliable outcomes through one connected ecosystem.
        </p>
      </div>
    </section>
  );
}
