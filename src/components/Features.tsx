const features = [
  {
    title: 'Real Estate',
    description: 'Maximize performance with accelerated sales, reduced vacancies, and expert management across every asset.',
    link: '#properties',
  },
  {
    title: 'Marketing',
    description: 'Tech-enabled strategy and creativity that connect, convert, and accelerate revenue with brand clarity.',
    link: '#contact',
  },
  {
    title: 'Finance',
    description: 'Build long-term wealth through clear, personalized structures built for Nigeria and South Africa.',
    link: '#contact',
  },
  {
    title: 'Management',
    description: 'Protect assets and strengthen communities with tech-powered, people-first operational systems.',
    link: '#impact',
  },
  {
    title: 'Development',
    description: 'From concept to completion, we deliver projects that shape the future urban landscape.',
    link: '#properties',
  },
  {
    title: 'Advisory',
    description: 'Navigate complex property transactions with expert legal, commercial, and strategic guidance.',
    link: '#contact',
  },
];

export default function Features() {
  return (
    <section id="ecosystem" className="scroll-mt-36 px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="container-shell">
        <div className="text-center mb-14 lg:mb-16">
          <p className="section-label mb-4">The KSMC Ecosystem</p>
          <h2 className="section-title">
            Designed To Work Together.
            <span className="block mt-2 text-[#c9a44b]">Built To Work With You.</span>
          </h2>
          <p className="section-body mx-auto mt-6 max-w-3xl">
            From funding to first impressions, from sales to management, each touchpoint is connected by one system built for joint ventures, long-term value, and solid investment opportunities across Nigeria.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <a
              key={feature.title}
              href={feature.link}
              className="ring-card group block p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(16,32,58,0.16)]"
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-[#c9a44b]">{String(index + 1).padStart(2, '0')}</p>
              <h3 className="mt-4 text-2xl font-bold text-[#0f1f3d]">{feature.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5a6780]">{feature.description}</p>
              <span className="mt-7 inline-flex items-center text-xs font-semibold uppercase tracking-[0.18em] text-[#0f1f3d] group-hover:text-[#c9a44b]">
                Explore
                <svg className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
