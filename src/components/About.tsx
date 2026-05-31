"use client";

const scrollToContact = () => {
  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
};

const values = [
  {
    icon: "🎯",
    title: "Results-Driven",
    desc: "We measure our success by your outcomes — not hours billed.",
  },
  {
    icon: "🤝",
    title: "True Partnership",
    desc: "We work WITH you, not just FOR you. Your goals are our goals.",
  },
  {
    icon: "🔍",
    title: "Transparency",
    desc: "Clear communication, honest timelines, and no surprise costs.",
  },
  {
    icon: "🚀",
    title: "Innovation First",
    desc: "We stay ahead of the curve so your business always has the edge.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#f0f4ff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text content */}
          <div>
            <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">
              Who We Are
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a2540] mt-2 mb-6 leading-tight">
              Technology Partner You Can{" "}
              <span className="text-blue-600">Trust</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Globyskytek Solutions is a full-service technology company based in
              Raleigh, NC. We help businesses of all sizes harness the power of
              modern technology to solve real problems and unlock new
              opportunities.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              From startups launching their first product to enterprises
              modernizing legacy systems, our team of experienced engineers and
              consultants brings deep expertise across cloud, software,
              cybersecurity, and data — delivering solutions that are built to
              last and designed to scale.
            </p>

            <button
              onClick={scrollToContact}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-xl shadow-md transition-all duration-200 hover:scale-105"
            >
              Let&apos;s Talk
            </button>
          </div>

          {/* Right: value cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-3">{v.icon}</div>
                <h3 className="font-bold text-[#0a2540] text-lg mb-2">
                  {v.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
