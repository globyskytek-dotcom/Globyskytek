import { useState } from 'react';

const SERVICES = [
  'Cloud Infrastructure', 'Cybersecurity', 'Software Development', 'AI & Automation',
  'Data Analytics', 'IT Consulting', 'Web & App Development', 'Mobile Solutions',
  'Systems Integration', 'Other',
];

export default function Contact() {
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', service: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ fullName: '', email: '', phone: '', service: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-600 text-sm font-semibold uppercase tracking-widest">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">Contact Us</h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">Ready to transform your business with technology? Fill out the form and we'll get back to you within 24 hours.</p>
        </div>
        <div className="max-w-2xl mx-auto">
          {status === 'success' ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">✅</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
              <p className="text-gray-500 mb-8">Thank you for contacting Globyskytek Solutions. We'll get back to you soon.</p>
              <button onClick={() => setStatus('idle')} className="text-blue-600 font-semibold hover:text-blue-800 transition-colors">Send another message →</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                  <input name="fullName" type="text" required value={form.fullName} onChange={handleChange}
                    placeholder="John Smith" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                  <input name="email" type="email" required value={form.email} onChange={handleChange}
                    placeholder="john@company.com" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                  <input name="phone" type="tel" value={form.phone} onChange={handleChange}
                    placeholder="+1 (877) 390-0052" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Service Needed *</label>
                  <select name="service" required value={form.service} onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                    <option value="" disabled>Select a service...</option>
                    {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
                <textarea name="message" required rows={5} value={form.message} onChange={handleChange}
                  placeholder="Tell us about your project..." className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
              </div>
              {status === 'error' && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
                  Something went wrong. Please try again or email us at <a href="mailto:support@globyskyteksolution.com" className="underline">support@globyskyteksolution.com</a>.
                </div>
              )}
              <button type="submit" disabled={status === 'loading'}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-4 rounded-xl transition-colors">
                {status === 'loading' ? 'Sending...' : 'Book Free Consultation'}
              </button>
              <p className="text-center text-gray-400 text-xs">We'll respond within 24 hours. Your information is kept private.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}