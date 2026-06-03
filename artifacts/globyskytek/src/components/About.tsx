const values = [
  { icon: '🎯', title: 'Client-First', desc: 'Your success is our primary focus. We align every solution with your business objectives.' },
  { icon: '💡', title: 'Innovation', desc: 'We stay ahead of technology trends to bring you cutting-edge solutions.' },
  { icon: '🤝', title: 'Integrity', desc: 'Transparent communication and honest advice in everything we do.' },
  { icon: '⚡', title: 'Excellence', desc: 'High-quality deliverables with meticulous attention to detail.' },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-widest">Who We Are</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 mb-6">About Globyskytek Solutions</h2>
            <p className="text-gray-500 leading-relaxed mb-6">
              Globyskytek Solutions is a technology consulting and services firm headquartered in Raleigh, NC. We partner with businesses of all sizes to solve complex technology challenges and accelerate growth through innovative digital solutions.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Our multidisciplinary team of engineers, architects, and consultants brings deep expertise across cloud, cybersecurity, AI, and software development. We are committed to delivering measurable business value through technology.
            </p>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-3xl font-extrabold text-blue-600">50+</div>
                <div className="text-sm text-gray-500">Projects Delivered</div>
              </div>
              <div className="w-px h-12 bg-gray-200" />
              <div className="text-center">
                <div className="text-3xl font-extrabold text-blue-600">5+</div>
                <div className="text-sm text-gray-500">Years Experience</div>
              </div>
              <div className="w-px h-12 bg-gray-200" />
              <div className="text-center">
                <div className="text-3xl font-extrabold text-blue-600">20+</div>
                <div className="text-sm text-gray-500">Happy Clients</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-gray-50 rounded-2xl p-6">
                <div className="text-3xl mb-3">{v.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}