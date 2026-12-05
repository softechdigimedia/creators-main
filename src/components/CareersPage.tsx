import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Mail,
  MapPin,
  Upload,
} from 'lucide-react';
import {
  CAREER_PILLARS,
  CareerRole,
  IMAGES,
  OPEN_ROLES,
} from '../data/crea8orsData';

interface CareersPageProps {
  onBackHome: () => void;
}

const DEPARTMENTS = [
  'All',
  'Experiential & Events',
  'Rural Outreach',
  'Brand Solutions',
  'Digital & Growth',
] as const;

export const CareersPage: React.FC<CareersPageProps> = ({ onBackHome }) => {
  const [selectedDept, setSelectedDept] = useState<(typeof DEPARTMENTS)[number]>('All');
  const [selectedRole, setSelectedRole] = useState<string>(OPEN_ROLES[0].title);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    portfolioUrl: '',
    note: '',
  });
  const [resumeFileName, setResumeFileName] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const filteredRoles: CareerRole[] =
    selectedDept === 'All'
      ? OPEN_ROLES
      : OPEN_ROLES.filter((role) => role.department === selectedDept);

  const handleApplyClick = (roleTitle: string) => {
    setSelectedRole(roleTitle);
    setSubmitted(false);
    setError('');
    const target = document.getElementById('apply-now');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setResumeFileName(file.name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
    if (!emailValid) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!formData.phone.trim() || !/^[+\d\s()-]{7,20}$/.test(formData.phone.trim())) {
      setError('Please enter a valid contact phone number.');
      return;
    }
    if (!formData.note.trim()) {
      setError('Please share a brief note about your experience and why you want to join Crea8ors.');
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
      city: '',
      portfolioUrl: '',
      note: '',
    });
    setResumeFileName('');
    setError('');
    setSubmitted(false);
  };

  return (
    <div className="bg-white text-[#1A1A1D]">
      {/* CAREERS HERO */}
      <section className="relative w-full bg-[#151414] text-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto relative min-h-[420px] sm:min-h-[460px] flex flex-col justify-center">
          <div className="absolute inset-0 lg:left-[30%] pointer-events-none">
            <img
              src={IMAGES.corporateStage}
              alt="Crea8ors team executing large-scale corporate brand experience"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#151414] via-[#151414]/90 lg:via-[#151414]/70 to-black/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35" />
          </div>

          <div
            className="hidden md:block absolute right-0 top-0 bottom-0 w-24 lg:w-36 bg-[#F5B800] pointer-events-none z-10"
            style={{ clipPath: 'polygon(100% 0, 100% 100%, 15% 100%)' }}
            aria-hidden="true"
          />

          <div className="relative z-20 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
            <div className="max-w-[660px] hero-corner-bl gsap-will-change">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-neutral-300 hover:text-[#F5B800] transition-colors mb-5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Home
              </button>
              <div className="w-10 h-1.5 bg-[#F5B800] mb-4" />
              <h1 className="font-display font-extrabold text-[34px] sm:text-[44px] lg:text-[52px] leading-[1.06] tracking-tight text-white [text-wrap:balance]">
                Careers at Crea<span className="text-[#F5B800]">8</span>ors.
                <br />
                Build Ideas That <span className="text-[#F5B800]">Move Brands.</span>
              </h1>
              <p className="mt-4 text-[15px] sm:text-[16px] text-neutral-200 max-w-[540px] leading-relaxed">
                Join a multidisciplinary crew of experiential producers, rural outreach specialists, brand storytellers, and digital growth architects shaping consumer connections across India.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#open-roles"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F5B800] hover:bg-[#eab000] text-[#141416] font-display font-extrabold text-[12px] tracking-wide uppercase transition-colors whitespace-nowrap shrink-0"
                >
                  EXPLORE OPEN ROLES
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </a>
                <button
                  type="button"
                  onClick={() => handleApplyClick('General / Open Application')}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-white/45 bg-black/30 hover:bg-white/10 text-white font-display font-bold text-[12px] tracking-wide uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  PITCH YOUR PROFILE
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CREA8ORS — CULTURE PILLARS */}
      <section className="gsap-fade-section bg-white py-12 sm:py-14 border-b border-neutral-200/80 overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-5 mb-8 corner-tl gsap-will-change">
            <div className="flex items-center gap-3.5">
              <span className="inline-block w-8 h-1.5 bg-[#F5B800] shrink-0" />
              <h2 className="font-display font-extrabold text-[24px] sm:text-[28px] tracking-tight text-[#1A1A1D] uppercase whitespace-nowrap">
                LIFE AT CREA8ORS
              </h2>
            </div>
            <span className="hidden md:inline-block w-px h-6 bg-neutral-300" aria-hidden="true" />
            <p className="text-[14.5px] font-medium text-neutral-600">
              Where strategy, regional insight, and bold execution meet every day.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAREER_PILLARS.map((pillar, idx) => {
              const cornerClass =
                idx === 0
                  ? 'corner-bl'
                  : idx === 1
                    ? 'corner-tl'
                    : idx === 2
                      ? 'corner-tr'
                      : 'corner-br';
              return (
                <div
                  key={pillar.number}
                  className={`rounded-xl bg-[#26272B] text-white p-6 border-b-4 border-[#F5B800] flex flex-col justify-between ${cornerClass} gsap-will-change`}
                >
                  <div>
                    <span className="font-display font-extrabold text-[26px] text-[#F5B800] leading-none block mb-3 tabular-nums">
                      {pillar.number}
                    </span>
                    <h3 className="font-display font-extrabold text-[16px] tracking-tight uppercase text-white mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-[13.5px] text-neutral-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OPEN ROLES */}
      <section
        id="open-roles"
        className="gsap-fade-section bg-[#F4F4F6] py-12 sm:py-16 border-b border-neutral-200/80 overflow-hidden"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="corner-tl gsap-will-change">
              <div className="w-8 h-1.5 bg-[#F5B800] mb-3" />
              <h2 className="font-display font-extrabold text-[26px] sm:text-[30px] leading-tight tracking-tight text-[#1A1A1D] uppercase">
                OPEN <span className="text-[#F97316]">POSITIONS.</span>
              </h2>
              <p className="mt-2 text-[14px] text-neutral-600 max-w-xl">
                Explore current openings across our Kolkata headquarters and regional field teams.
              </p>
            </div>

            {/* Department Filter Controls */}
            <div
              className="flex flex-wrap items-center gap-2 corner-tr gsap-will-change"
              role="tablist"
              aria-label="Filter roles by department"
            >
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={selectedDept === dept}
                  onClick={() => setSelectedDept(dept)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-display font-bold tracking-wide transition-colors cursor-pointer whitespace-nowrap ${
                    selectedDept === dept
                      ? 'bg-[#1B1B1D] text-white'
                      : 'bg-white text-neutral-700 border border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          {/* Roles List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredRoles.map((role, idx) => (
              <article
                key={role.id}
                className={`rounded-xl bg-white border border-neutral-200/90 p-6 flex flex-col justify-between hover:border-neutral-300 transition-colors ${
                  idx % 2 === 0 ? 'corner-bl' : 'corner-br'
                } gsap-will-change`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500 mb-2">
                    <span className="font-bold text-[#F97316]">{role.department}</span>
                    <span aria-hidden="true">·</span>
                    <span>{role.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{role.experience}</span>
                    <span aria-hidden="true">·</span>
                    <span>{role.employmentType}</span>
                  </div>

                  <h3 className="font-display font-extrabold text-[19px] text-[#1A1A1D] leading-snug mb-2.5">
                    {role.title}
                  </h3>
                  <p className="text-[13.5px] text-neutral-600 leading-relaxed mb-4">
                    {role.summary}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {role.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13px] text-neutral-700"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F5B800] mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-neutral-200/80 flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600">
                    <MapPin className="w-3.5 h-3.5 text-[#F97316]" />
                    {role.location}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleApplyClick(role.title)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#F5B800] hover:bg-[#eab000] text-[#141416] font-display font-extrabold text-[11.5px] tracking-wide uppercase transition-colors cursor-pointer whitespace-nowrap"
                  >
                    APPLY NOW
                    <ArrowUpRight className="w-4 h-4 text-[#F97316] stroke-[2.5]" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATION FORM SECTION */}
      <section id="apply-now" className="gsap-fade-section bg-white py-12 sm:py-16 overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Hiring Process & Direct Careers Contact */}
            <div className="lg:col-span-5 corner-bl gsap-will-change">
              <div className="w-8 h-1.5 bg-[#F5B800] mb-4" />
              <h2 className="font-display font-extrabold text-[26px] sm:text-[30px] leading-[1.08] tracking-tight text-[#1A1A1D] uppercase [text-wrap:balance]">
                READY TO <span className="text-[#F97316]">CREATE</span> WITH US?
              </h2>
              <p className="mt-3 text-[14.5px] text-neutral-700 leading-relaxed">
                Don&apos;t see an exact fit? Send us an open application—we are always looking for sharp producers, designers, field marketers, and storytellers.
              </p>

              <div className="mt-7 space-y-4">
                <h3 className="font-display font-bold text-xs uppercase tracking-wider text-neutral-500">
                  Our Hiring Process
                </h3>
                <ol className="space-y-3 text-sm text-neutral-700">
                  <li className="flex items-start gap-3">
                    <span className="font-display font-extrabold text-[#F97316] tabular-nums">01.</span>
                    <span>Application &amp; portfolio review by our functional leads</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-display font-extrabold text-[#F97316] tabular-nums">02.</span>
                    <span>Introductory conversation on experience and agency fit</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-display font-extrabold text-[#F97316] tabular-nums">03.</span>
                    <span>Practical campaign walkthrough with leadership</span>
                  </li>
                </ol>
              </div>

              <div className="mt-8 pt-6 border-t border-neutral-200 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#1B1B1D] text-[#F5B800] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-bold text-xs uppercase tracking-wider text-neutral-500">
                    Talent Desk
                  </p>
                  <a
                    href="mailto:careers@crea8ors.in"
                    className="font-display font-bold text-[15px] text-[#1A1A1D] hover:text-[#F97316] transition-colors"
                  >
                    careers@crea8ors.in
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Application Form */}
            <div className="lg:col-span-7 corner-br gsap-will-change">
              <div className="rounded-xl border border-neutral-200 bg-[#F7F7F8] p-6 sm:p-8">
                {submitted ? (
                  <div className="py-10 text-center">
                    <CheckCircle2 className="w-12 h-12 text-[#F97316] mx-auto mb-3" />
                    <h3 className="font-display font-extrabold text-xl text-[#1A1A1D] mb-2">
                      Application Submitted, {formData.name}
                    </h3>
                    <p className="text-sm text-neutral-600 max-w-md mx-auto mb-6 leading-relaxed">
                      We have received your application for{' '}
                      <span className="font-semibold text-neutral-900">{selectedRole}</span>. Our hiring team will review your profile and reach out to{' '}
                      <span className="font-semibold text-neutral-900">{formData.email}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 rounded-lg bg-[#1B1B1D] hover:bg-neutral-800 text-white font-display font-bold text-xs uppercase tracking-wide transition-colors cursor-pointer"
                    >
                      Submit Another Application
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="flex items-center gap-2.5 mb-2">
                      <Briefcase className="w-5 h-5 text-[#F97316] shrink-0" />
                      <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#1A1A1D]">
                        Apply for a Role
                      </h3>
                    </div>

                    <div>
                      <label
                        htmlFor="career-role"
                        className="block text-xs font-semibold text-neutral-700 mb-1.5"
                      >
                        Position *
                      </label>
                      <select
                        id="career-role"
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm text-[#1A1A1D] focus:outline-none focus:border-[#F97316]"
                      >
                        {OPEN_ROLES.map((r) => (
                          <option key={r.id} value={r.title}>
                            {r.title}
                          </option>
                        ))}
                        <option value="General / Open Application">
                          General / Open Application
                        </option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="career-name"
                          className="block text-xs font-semibold text-neutral-700 mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="career-name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your full name"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm text-[#1A1A1D] placeholder:text-neutral-400 focus:outline-none focus:border-[#F97316]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="career-email"
                          className="block text-xs font-semibold text-neutral-700 mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="career-email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="you@email.com"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm text-[#1A1A1D] placeholder:text-neutral-400 focus:outline-none focus:border-[#F97316]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="career-phone"
                          className="block text-xs font-semibold text-neutral-700 mb-1.5"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="career-phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm text-[#1A1A1D] placeholder:text-neutral-400 focus:outline-none focus:border-[#F97316]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="career-city"
                          className="block text-xs font-semibold text-neutral-700 mb-1.5"
                        >
                          Current City
                        </label>
                        <input
                          id="career-city"
                          type="text"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          placeholder="e.g., Kolkata"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm text-[#1A1A1D] placeholder:text-neutral-400 focus:outline-none focus:border-[#F97316]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="career-portfolio"
                          className="block text-xs font-semibold text-neutral-700 mb-1.5"
                        >
                          Portfolio / LinkedIn URL
                        </label>
                        <input
                          id="career-portfolio"
                          type="url"
                          value={formData.portfolioUrl}
                          onChange={(e) =>
                            setFormData({ ...formData, portfolioUrl: e.target.value })
                          }
                          placeholder="https://linkedin.com/in/..."
                          className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm text-[#1A1A1D] placeholder:text-neutral-400 focus:outline-none focus:border-[#F97316]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="career-resume"
                          className="block text-xs font-semibold text-neutral-700 mb-1.5"
                        >
                          Resume / CV (PDF or DOCX)
                        </label>
                        <label
                          htmlFor="career-resume"
                          className="flex items-center justify-between gap-2 w-full px-3.5 py-2.5 rounded-lg border border-dashed border-neutral-400 bg-white text-sm text-neutral-600 hover:border-[#F97316] transition-colors cursor-pointer"
                        >
                          <span className="truncate text-xs">
                            {resumeFileName || 'Upload Resume / CV'}
                          </span>
                          <Upload className="w-4 h-4 text-[#F97316] shrink-0" />
                        </label>
                        <input
                          id="career-resume"
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="career-note"
                        className="block text-xs font-semibold text-neutral-700 mb-1.5"
                      >
                        Experience &amp; Why Crea8ors? *
                      </label>
                      <textarea
                        id="career-note"
                        rows={4}
                        value={formData.note}
                        onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                        placeholder="Highlight relevant campaigns, field projects, or creative work you have led..."
                        className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm text-[#1A1A1D] placeholder:text-neutral-400 focus:outline-none focus:border-[#F97316] resize-y"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-semibold text-red-600">
                        {error}
                      </p>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <span className="text-xs text-neutral-500">
                        Reviewed directly by Crea8ors hiring leads.
                      </span>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#F5B800] hover:bg-[#eab000] text-[#141416] font-display font-extrabold text-[12px] tracking-wide uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        SUBMIT APPLICATION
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
    </div>
  );
};
