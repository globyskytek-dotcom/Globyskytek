export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#0a2540] border-t border-blue-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <span className="text-white font-bold text-lg">Globyskytek <span className="text-blue-400">Solutions</span></span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Expert IT consulting, cloud infrastructure, software development, and cybersecurity services based in Raleigh, NC.
            </p>
            <div className="mt-4 space-y-1">
              <p className="text-gray-400 text-sm">📧 <a href="mailto:support@globyskyteksolution.com" className="hover:text-white transition-colors">support@globyskyteksolution.com</a></p>
              <p className="text-gray-400 text-sm">📞 <a href="tel:+18773900052" className="hover:text-white transition-colors">+1 (877) 390-0052</a></p>
              <p className="text-gray-400 text-sm">📍 Raleigh, NC</p>
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {['Cloud Infrastructure', 'Cybersecurity', 'Software Development', 'AI & Automation', 'Data Analytics', 'IT Consulting'].map(s => (
                <li key={s}><a href="#services" className="text-gray-400 text-sm hover:text-white transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {['Home', 'About Us', 'Our Process', 'Contact'].map(link => (
                <li key={link}><a href="#home" className="text-gray-400 text-sm hover:text-white transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-blue-900/30 pt-8 text-center">
          <p className="text-gray-500 text-sm">© {year} Globyskytek Solutions. All rights reserved. | Raleigh, NC</p>
        </div>
      </div>
    </footer>
  );
}