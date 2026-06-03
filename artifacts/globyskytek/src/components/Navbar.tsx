import { useState, useEffect } from 'react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact Us', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#0a2540]/95 backdrop-blur-md shadow-lg' : 'bg-[#0a2540]'
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <button onClick={() => handleNavClick('#home')} className="flex items-center gap-2 focus:outline-none">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">G</span>
          </div>
          <span className="text-white font-bold text-lg">Globyskytek <span className="text-blue-400">Solutions</span></span>
        </button>
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button key={link.href} onClick={() => handleNavClick(link.href)}
              className="text-gray-200 hover:text-white hover:bg-blue-600/30 px-4 py-2 rounded-md text-sm font-medium transition-colors">
              {link.label}
            </button>
          ))}
          <button onClick={() => handleNavClick('#contact')}
            className="ml-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors shadow-md">
            Book Free Consultation
          </button>
        </div>
        <button className="md:hidden text-white p-2" onClick={() => setMenuOpen(!menuOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </nav>
      {menuOpen && (
        <div className="md:hidden bg-[#0a2540] border-t border-blue-800/30 px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <button key={link.href} onClick={() => handleNavClick(link.href)}
              className="block w-full text-left text-gray-200 hover:text-white hover:bg-blue-600/30 px-4 py-3 rounded-md text-sm font-medium transition-colors">
              {link.label}
            </button>
          ))}
          <button onClick={() => handleNavClick('#contact')}
            className="block w-full text-center bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 rounded-lg text-sm font-semibold transition-colors mt-2">
            Book Free Consultation
          </button>
        </div>
      )}
    </header>
  );
}