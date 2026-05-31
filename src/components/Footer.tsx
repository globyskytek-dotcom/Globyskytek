"use client";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact Us", href: "#contact" },
];

const services = [
  "Cloud Infrastructure",
  "Cybersecurity",
  "Software Development",
  "AI & Automation",
  "Data Analytics",
  "IT Consulting",
];

const scrollTo = (href: string) => {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#06172a] text-gray-400">
      {/* Top bar CTA */}
      <div className="bg-blue-700 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-white text-xl font-bold">
              Ready to Transform Your Business?
            </h3>
            <p className="text-blue-100 text-sm mt-1">
              Book a free consultation today — no commitment required.
            </p>
          </div>
          <button
            onClick={() => scrollTo("#contact")}
            className="flex-shrink-0 bg-white text-blue-700 font-bold px-7 py-3 rounded-xl hover:bg-blue-50 transition-colors shadow-md"
          >
            Book Free Consultation
          </button>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-lg bg-blue-500 flex items-center justify-center font-bold text-white text-lg">
              G
            </div>
            <div>
              <div className="text-white font-bold text-base leading-tight">Globyskytek</div>
              <div className="text-blue-400 text-xs tracking-widest uppercase">Solutions</div>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-gray-400 mb-5">
            Empowering businesses through innovative technology solutions. Your
            trusted IT partner in Raleigh, NC.
          </p>
          <a
            href="mailto:support@globyskyteksolution.com"
            className="text-blue-400 text-sm hover:text-blue-300 transition-colors break-all"
          >
            support@globyskyteksolution.com
          </a>
          <div className="mt-2 text-sm text-gray-500">
            📍 Forsyth Park St, Raleigh, NC
          </div>
          <div className="mt-1 text-sm text-gray-500">
            📞 Coming Soon
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
            Quick Links
          </h4>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => scrollTo(link.href)}
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
            Services
          </h4>
          <ul className="space-y-3">
            {services.map((s) => (
              <li key={s}>
                <button
                  onClick={() => scrollTo("#services")}
                  className="text-sm text-gray-400 hover:text-white transition-colors text-left"
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact box */}
        <div>
          <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
            Get In Touch
          </h4>
          <p className="text-sm text-gray-400 mb-5 leading-relaxed">
            Have a question or want to get started? Reach out and our team will
            respond within 24 hours.
          </p>
          <button
            onClick={() => scrollTo("#contact")}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-xl text-sm transition-colors"
          >
            Contact Us
          </button>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
          <span>© {year} Globyskytek Solutions. All rights reserved.</span>
          <span>Forsyth Park St, Raleigh, NC</span>
        </div>
      </div>
    </footer>
  );
}
