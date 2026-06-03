const services = [
  { icon: '☁️', title: 'Cloud Infrastructure', desc: 'Design, migrate, and optimize your cloud environment on AWS, Azure, or GCP. We build scalable, resilient architectures tailored to your business needs.' },
  { icon: '🛡️', title: 'Cybersecurity', desc: 'Protect your digital assets with comprehensive security assessments, threat monitoring, compliance frameworks, and incident response planning.' },
  { icon: '🖥️', title: 'Software Development', desc: 'Custom web and mobile applications built with modern frameworks. From MVP to enterprise-scale systems, we deliver quality software on time.' },
  { icon: '🤖', title: 'AI & Automation', desc: 'Harness the power of AI and machine learning to automate processes, generate insights, and create intelligent workflows for your organization.' },
  { icon: '📊', title: 'Data Analytics', desc: 'Transform raw data into actionable intelligence. We build data pipelines, dashboards, and analytics platforms that drive informed decision-making.' },
  { icon: '🔧', title: 'IT Consulting', desc: 'Strategic IT advisory services to align your technology roadmap with business goals. We assess, plan, and execute digital transformation initiatives.' },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-600 text-sm font-semibold uppercase tracking-widest">What We Offer</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">Our Services</h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">Comprehensive technology solutions designed to accelerate your business growth and digital transformation.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.title} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-500 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}