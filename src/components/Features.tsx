const features = [
  {
    title: 'Real Estate',
    description: 'Maximise performance with accelerated sales, reduced vacancies, and expert management across every asset.',
    link: '#property',
  },
  {
    title: 'Marketing',
    description: 'Tech-enabled strategy and creativity that connect, convert, and accelerate sales while amplifying brands.',
    link: '#marketing',
  },
  {
    title: 'Finance',
    description: 'Build long-term wealth through clear, personalised strategies designed for Nigeria and South Africa.',
    link: '#finance',
  },
  {
    title: 'Management',
    description: 'Protecting assets and strengthening communities with tech-powered, people-first solutions.',
    link: '#management',
  },
  {
    title: 'Development',
    description: 'From concept to completion, delivering development projects that shape the African landscape.',
    link: '#development',
  },
  {
    title: 'Advisory',
    description: 'Navigate complex property transactions with expert legal and strategic advisory services.',
    link: '#advisory',
  },
];

export default function Features() {
  return (
    <section id="ecosystem" className="scroll-mt-40 py-32 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <p className="font-inter text-sm font-light tracking-[0.3em] uppercase text-gray-500 mb-4">THE KSMC ECOSYSTEM</p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-[#0C1A31] mb-6">
            Designed To Work Together.
            <span className="block mt-2">Built To Work With You.</span>
          </h2>
          <p className="font-inter text-xl text-gray-600 max-w-3xl mx-auto font-light mb-6">
            From funding to first impressions, from the sale to the stay - each step is handled by experts, seamlessly connected.
          </p>
          <div className="mt-8 max-w-4xl mx-auto">
            <p className="font-inter text-lg text-[#0C1A31] font-medium mb-4">
              <span className="text-[#C9A44B] font-bold">Open to Joint Ventures:</span> We're willing partners ready to collaborate on your vision.
            </p>
          </div>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-[#C9A44B]/30">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-10 border-b border-r border-[#C9A44B]/30 hover:bg-[#0C1A31] hover:text-white transition-all duration-500 cursor-pointer hover:scale-105 hover:z-10 hover:shadow-2xl"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-6">
                <span className="font-inter text-sm font-light tracking-widest text-[#C9A44B] group-hover:text-[#C9A44B] transition-all duration-300">0{index + 1}</span>
              </div>
              <h3 className="font-playfair text-2xl font-bold mb-4 text-[#0C1A31] group-hover:text-white transition-colors duration-300">{feature.title}</h3>
              <p className="font-inter text-gray-600 group-hover:text-gray-300 font-light leading-relaxed mb-6 transition-colors duration-300">{feature.description}</p>
              <a href={feature.link} className="font-inter inline-flex items-center text-sm font-medium tracking-wider uppercase text-[#0C1A31] group-hover:text-[#C9A44B] transition-colors duration-300">
                EXPLORE
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
