"use client";

const steps = [
  {
    num: "01",
    title: "Discovery & Consultation",
    desc: "We start by deeply understanding your business, goals, and technical challenges. No cookie-cutter solutions — every engagement begins with listening.",
    icon: "💬",
  },
  {
    num: "02",
    title: "Strategy & Design",
    desc: "Our architects and engineers craft a tailored roadmap, technology stack, and solution blueprint aligned with your budget and timeline.",
    icon: "📐",
  },
  {
    num: "03",
    title: "Build & Deliver",
    desc: "We execute with precision — iterative delivery, transparent communication, and quality assurance at every step until your solution is live.",
    icon: "⚡",
  },
];

const scrollToContact = () => {
  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
};

export default function Process() {
  return (
    <section className="py-24 bg-[#0a2540]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-400 font-semibold uppercase tracking-wider text-sm">
            How We Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4">
            Our Proven Process
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A structured, collaborative approach that gets results — every time.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={step.num} className="relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-blue-700/50 z-0 -translate-x-1/2" />
              )}

              <div className="relative z-10 bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
                <div className="text-4xl mb-4">{step.icon}</div>
                <div className="text-blue-400 font-black text-5xl opacity-30 absolute top-6 right-6 leading-none">
                  {step.num}
                </div>
                <h3 className="text-white font-bold text-xl mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <button
            onClick={scrollToContact}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-10 py-4 rounded-xl shadow-lg transition-all duration-200 hover:scale-105"
          >
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
}
