const steps = [
  { num: '01', title: 'Discovery & Assessment', desc: 'We start by understanding your business goals, current technology landscape, and challenges through in-depth consultation.' },
  { num: '02', title: 'Strategy & Planning', desc: 'Our experts design a tailored technology roadmap with clear milestones, timelines, and measurable outcomes.' },
  { num: '03', title: 'Implementation', desc: 'We execute the plan with precision, keeping you informed at every step with regular updates and transparent communication.' },
  { num: '04', title: 'Support & Optimization', desc: 'Post-deployment, we provide ongoing support and continuously optimize solutions to ensure peak performance.' },
];

export default function Process() {
  return (
    <section className="py-20 bg-[#0a2540]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">How We Work</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">Our Process</h2>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">A proven methodology that ensures successful delivery and lasting results for every engagement.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={step.num} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-blue-800/50 z-0" />
              )}
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mb-6">
                  <span className="text-blue-400 text-xl font-bold">{step.num}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}