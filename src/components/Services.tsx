"use client";

const services = [
  {
    icon: "☁️",
    title: "Cloud Infrastructure",
    desc: "Design, migrate, and optimize your cloud environment on AWS, Azure, or GCP. We build scalable, resilient architectures tailored to your business needs.",
  },
  {
    icon: "🛡️",
    title: "Cybersecurity",
    desc: "Protect your digital assets with comprehensive security assessments, threat monitoring, compliance frameworks, and incident response planning.",
  },
  {
    icon: "💻",
    title: "Software Development",
    desc: "Custom web and mobile applications built with modern frameworks. From MVP to enterprise-scale systems, we deliver quality software on time.",
  },
  {
    icon: "🤖",
    title: "AI & Automation",
    desc: "Harness the power of AI and machine learning to automate processes, generate insights, and create intelligent workflows for your organization.",
  },
  {
    icon: "📊",
    title: "Data Analytics",
    desc: "Transform raw data into actionable intelligence. We build data pipelines, dashboards, and analytics platforms that drive informed decision-making.",
  },
  {
    icon: "🔧",
    title: "IT Consulting",
    desc: "Strategic IT advisory services to align your technology roadmap with business goals. We assess, plan, and execute digital transformation initiatives.",
  },
  {
    icon: "🌐",
    title: "Web & App Development",
    desc: "High-performance websites and progressive web apps built for speed, SEO, and conversion. Every pixel crafted with purpose.",
  },
  {
    icon: "📱",
    title: "Mobile Solutions",
    desc: "Native and cross-platform mobile applications for iOS and Android that deliver seamless user experiences across all devices.",
  },
  {
    icon: "🔗",
    title: "Systems Integration",
    desc: "Connect your existing tools, platforms, and databases into a unified ecosystem. Eliminate silos and streamline operations.",
  },
];

const scrollToContact = () => {
  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a2540] mt-2 mb-4">
            Our Services
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            End-to-end technology solutions designed to accelerate your growth
            and modernize your operations.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default"
            >
              {/* Hover accent */}
              <div className="absolute inset-x-0 top-0 h-0.5 bg-blue-600 rounded-t-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-[#0a2540] mb-3">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {service.desc}
              </p>
              <button
                onClick={scrollToContact}
                className="mt-5 text-blue-600 text-sm font-semibold hover:text-blue-800 transition-colors inline-flex items-center gap-1"
              >
                Learn more →
              </button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button
            onClick={scrollToContact}
            className="bg-[#0a2540] hover:bg-blue-700 text-white font-bold px-10 py-4 rounded-xl shadow-md transition-all duration-200 hover:scale-105"
          >
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
}
