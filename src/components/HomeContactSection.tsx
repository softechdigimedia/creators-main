import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';

export const HomeContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    vertical: 'Experiential Marketing',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
    if (!emailValid) {
      setError('Please enter a valid business email address.');
      return;
    }
    if (formData.phone.trim() && !/^[+\d\s()-]{7,20}$/.test(formData.phone.trim())) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (!formData.message.trim()) {
      setError('Please tell us briefly about your brand challenge or campaign goals.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      vertical: 'Experiential Marketing',
      message: '',
    });
    setError('');
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="gsap-fade-section bg-[#F4F4F6] py-12 sm:py-16 border-t border-neutral-200/80 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Agency Contact Info */}
          <div className="lg:col-span-5 corner-bl gsap-will-change">
            <div className="w-8 h-1.5 bg-[#F5B800] mb-4" />
            <h2 className="font-display font-extrabold text-[26px] sm:text-[32px] leading-[1.08] tracking-tight text-[#1A1A1D] uppercase [text-wrap:balance]">
              GET IN <span className="text-[#F97316]">TOUCH.</span>
            </h2>
            <p className="mt-3 text-[14.5px] text-neutral-700 leading-relaxed max-w-md">
              Ready to launch an experiential activation, grassroots rural outreach, corporate conference, or digital growth campaign? Tell us what you are building.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-neutral-500">
              <span>Experiential Marketing</span>
              <span aria-hidden="true">·</span>
              <span>Rural Outreach</span>
              <span aria-hidden="true">·</span>
              <span>Brand Solutions</span>
              <span aria-hidden="true">·</span>
              <span>Digital Growth</span>
            </div>

            <div className="mt-8 space-y-4 pt-6 border-t border-neutral-300/80">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#1B1B1D] text-[#F5B800] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-bold text-xs uppercase tracking-wider text-neutral-500">
                    Email Us
                  </p>
                  <a
                    href="mailto:hello@crea8ors.in"
                    className="font-display font-bold text-[15px] text-[#1A1A1D] hover:text-[#F97316] transition-colors"
                  >
                    hello@crea8ors.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#1B1B1D] text-[#F5B800] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-bold text-xs uppercase tracking-wider text-neutral-500">
                    Business Desk
                  </p>
                  <p className="font-display font-bold text-[15px] text-[#1A1A1D]">
                    Mon – Sat · 10:00 AM – 7:00 PM IST
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#1B1B1D] text-[#F5B800] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-bold text-xs uppercase tracking-wider text-neutral-500">
                    Presence
                  </p>
                  <p className="font-display font-bold text-[15px] text-[#1A1A1D]">
                    Kolkata · East India &amp; Pan-India Execution
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Inline Home Page Contact Form */}
          <div className="lg:col-span-7 corner-br gsap-will-change">
            <div className="bg-white rounded-xl border border-neutral-200/90 p-6 sm:p-8 shadow-xs">
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#F97316] mx-auto mb-3" />
                  <h3 className="font-display font-extrabold text-xl text-[#1A1A1D] mb-2">
                    Message Received, {formData.name}
                  </h3>
                  <p className="text-sm text-neutral-600 max-w-md mx-auto mb-6 leading-relaxed">
                    Thank you for reaching out about <span className="font-semibold text-neutral-900">{formData.vertical}</span>. Our strategy team will connect with you at{' '}
                    <span className="font-semibold text-neutral-900">{formData.email}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1B1B1D] hover:bg-neutral-800 text-white font-display font-bold text-xs uppercase tracking-wide transition-colors cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="mb-2">
                    <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#1A1A1D]">
                      Send Us a Project Brief
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
                      Fields marked with * are required.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="home-contact-name"
                        className="block text-xs font-semibold text-neutral-700 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="home-contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm text-[#1A1A1D] placeholder:text-neutral-400 focus:outline-none focus:border-[#F97316] transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="home-contact-email"
                        className="block text-xs font-semibold text-neutral-700 mb-1.5"
                      >
                        Business Email *
                      </label>
                      <input
                        id="home-contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm text-[#1A1A1D] placeholder:text-neutral-400 focus:outline-none focus:border-[#F97316] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="home-contact-phone"
                        className="block text-xs font-semibold text-neutral-700 mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="home-contact-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm text-[#1A1A1D] placeholder:text-neutral-400 focus:outline-none focus:border-[#F97316] transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="home-contact-company"
                        className="block text-xs font-semibold text-neutral-700 mb-1.5"
                      >
                        Brand / Organization
                      </label>
                      <input
                        id="home-contact-company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Company name"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm text-[#1A1A1D] placeholder:text-neutral-400 focus:outline-none focus:border-[#F97316] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="home-contact-vertical"
                      className="block text-xs font-semibold text-neutral-700 mb-1.5"
                    >
                      Service Vertical
                    </label>
                    <select
                      id="home-contact-vertical"
                      value={formData.vertical}
                      onChange={(e) => setFormData({ ...formData, vertical: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm text-[#1A1A1D] focus:outline-none focus:border-[#F97316] transition-colors"
                    >
                      <option>Experiential Marketing</option>
                      <option>Rural &amp; Regional Outreach</option>
                      <option>Brand Solutions</option>
                      <option>Digital &amp; Growth Marketing</option>
                      <option>Original IP Sponsorship</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="home-contact-message"
                      className="block text-xs font-semibold text-neutral-700 mb-1.5"
                    >
                      Campaign Brief / Message *
                    </label>
                    <textarea
                      id="home-contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share your target regions, campaign timeline, or brand objectives..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm text-[#1A1A1D] placeholder:text-neutral-400 focus:outline-none focus:border-[#F97316] transition-colors resize-y"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-semibold text-red-600">
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-xs text-neutral-500">
                      Direct response from our strategy &amp; activation leads.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#F5B800] hover:bg-[#eab000] text-[#141416] font-display font-extrabold text-[12px] tracking-wide uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      SUBMIT ENQUIRY
                      <ArrowUpRight className="w-4 h-4 text-[#F97316] stroke-[2.5]" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
