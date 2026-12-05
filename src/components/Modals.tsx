import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Play, X } from 'lucide-react';
import {
  AWARDS,
  CampaignItem,
  FEATURED_CAMPAIGNS,
  FOUNDERS,
  INSIGHT_ARTICLES,
  INTELLECTUAL_PROPERTIES,
  ServiceVertical,
} from '../data/crea8orsData';
import { GoldTrophySvg, IpCardVisual, KeyaSethCardArt, SilverTrophySvg } from './BrandVisuals';

export type ActiveModal =
  | { type: 'none' }
  | { type: 'vertical'; vertical: ServiceVertical }
  | { type: 'campaign'; campaign: CampaignItem }
  | { type: 'projects' }
  | { type: 'ips' }
  | { type: 'about' }
  | { type: 'insights' }
  | { type: 'reel' }
  | { type: 'contact'; subject?: string };

interface ModalShellProps {
  onClose: () => void;
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({ onClose, title, eyebrow, children }) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-white text-[#1A1A1D] shadow-2xl border border-neutral-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 bg-white/95 backdrop-blur-xs px-6 py-5 border-b border-neutral-200">
          <div>
            {eyebrow && (
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-block w-6 h-1 bg-[#F5B800]" />
                <span className="text-xs font-bold tracking-wider uppercase text-[#F97316]">
                  {eyebrow}
                </span>
              </div>
            )}
            <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#1A1A1D] leading-tight">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-10 h-10 rounded-lg border border-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

interface ModalsProps {
  modal: ActiveModal;
  setModal: React.Dispatch<React.SetStateAction<ActiveModal>>;
}

export const Modals: React.FC<ModalsProps> = ({ modal, setModal }) => {
  const [projectFilter, setProjectFilter] = useState<string>('All');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    vertical: 'Experiential Marketing',
    message: '',
  });
  const [formError, setFormError] = useState<string>('');
  const [submitted, setSubmitted] = useState(false);

  if (modal.type === 'none') return null;

  const close = () => {
    setFormError('');
    setSubmitted(false);
    setModal({ type: 'none' });
  };

  if (modal.type === 'vertical') {
    const v = modal.vertical;
    return (
      <ModalShell onClose={close} eyebrow={`${v.number} Service Vertical`} title={v.title}>
        {v.image && (
          <div className="w-full h-52 sm:h-64 rounded-lg overflow-hidden mb-5 bg-neutral-900">
            <img
              src={v.image}
              alt={v.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <p className="text-neutral-700 text-base leading-relaxed mb-6">{v.fullSummary}</p>
        <h4 className="font-display font-bold text-sm uppercase tracking-wider text-neutral-900 mb-3">
          Core Capabilities
        </h4>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {v.services.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 p-3 rounded-lg bg-[#F7F7F8] border border-neutral-200/80 text-sm font-medium text-neutral-800"
            >
              <span className="w-2 h-2 rounded-full bg-[#F97316] mt-1.5 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-neutral-200">
          <span className="text-sm text-neutral-600">
            Looking to plan a campaign in {v.title.toLowerCase()}?
          </span>
          <button
            type="button"
            onClick={() => setModal({ type: 'contact', subject: v.title })}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F5B800] hover:bg-[#eab000] text-[#141416] font-display font-bold text-xs uppercase tracking-wide transition-colors cursor-pointer whitespace-nowrap"
          >
            Start a Conversation
            <ArrowUpRight className="w-4 h-4 text-[#F97316]" />
          </button>
        </div>
      </ModalShell>
    );
  }

  if (modal.type === 'campaign') {
    const c = modal.campaign;
    return (
      <ModalShell onClose={close} eyebrow={`${c.client} · ${c.vertical}`} title={c.title}>
        <div className="w-full h-56 sm:h-68 rounded-lg overflow-hidden mb-6 bg-neutral-900">
          {c.image ? (
            <img
              src={c.image}
              alt={c.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <KeyaSethCardArt />
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          <div className="p-4 rounded-lg bg-[#F7F7F8] border border-neutral-200">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-[#F97316] mb-2">
              The Challenge
            </h4>
            <p className="text-sm text-neutral-700 leading-relaxed">{c.challenge}</p>
          </div>
          <div className="p-4 rounded-lg bg-[#F7F7F8] border border-neutral-200">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-[#F97316] mb-2">
              Our Execution
            </h4>
            <p className="text-sm text-neutral-700 leading-relaxed">{c.execution}</p>
          </div>
        </div>
        <h4 className="font-display font-bold text-sm uppercase tracking-wider text-neutral-900 mb-3">
          Campaign Outcomes
        </h4>
        <ul className="space-y-2.5 mb-6">
          {c.impact.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm text-neutral-800">
              <CheckCircle2 className="w-4 h-4 text-[#F97316] mt-0.5 shrink-0" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-neutral-200">
          <button
            type="button"
            onClick={() => setModal({ type: 'projects' })}
            className="text-xs font-display font-bold uppercase tracking-wide text-neutral-700 hover:text-[#F97316] transition-colors cursor-pointer"
          >
            View All Projects
          </button>
          <button
            type="button"
            onClick={() => setModal({ type: 'contact', subject: c.title })}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F5B800] hover:bg-[#eab000] text-[#141416] font-display font-bold text-xs uppercase tracking-wide transition-colors cursor-pointer whitespace-nowrap"
          >
            Plan a Similar Campaign
            <ArrowUpRight className="w-4 h-4 text-[#F97316]" />
          </button>
        </div>
      </ModalShell>
    );
  }

  if (modal.type === 'projects') {
    const categories = ['All', 'Experiential Marketing', 'Rural & Regional Outreach', 'Brand Solutions'];
    const filtered =
      projectFilter === 'All'
        ? FEATURED_CAMPAIGNS
        : FEATURED_CAMPAIGNS.filter((c) =>
            c.vertical.toLowerCase().includes(projectFilter.split(' ')[0].toLowerCase())
          );

    return (
      <ModalShell onClose={close} eyebrow="Our Work" title="Campaigns That Make an Impact">
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setProjectFilter(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                projectFilter === cat
                  ? 'bg-[#1B1B1D] text-white'
                  : 'bg-[#F7F7F8] text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-neutral-200 overflow-hidden bg-white flex flex-col"
            >
              <div className="h-44 w-full bg-neutral-900 overflow-hidden">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <KeyaSethCardArt />
                )}
              </div>
              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-xs font-medium text-neutral-500 mb-1">
                    {item.client} · {item.vertical}
                  </p>
                  <h4 className="font-display font-bold text-base text-[#1A1A1D] mb-1">
                    {item.title}
                  </h4>
                  <p className="text-sm text-neutral-600 mb-4">{item.shortDesc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setModal({ type: 'campaign', campaign: item })}
                  className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wide text-[#1A1A1D] hover:text-[#F97316] transition-colors cursor-pointer self-start"
                >
                  View Case Study
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#F97316]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </ModalShell>
    );
  }

  if (modal.type === 'ips') {
    return (
      <ModalShell onClose={close} eyebrow="Our IPs" title="Ideas We Own. Experiences We Create.">
        <p className="text-neutral-700 text-sm sm:text-base leading-relaxed mb-6">
          Crea8ors conceptualizes, builds, and scales original intellectual properties designed to connect communities, industry leaders, and emerging talent with forward-thinking brands.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {INTELLECTUAL_PROPERTIES.map((ip) => (
            <div key={ip.id} className="rounded-xl border border-neutral-200 overflow-hidden bg-white flex flex-col">
              <div className="h-36 w-full">
                <IpCardVisual variant={ip.variant} title={ip.title} subtitle={ip.subtitle} />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#F97316] mb-1">{ip.status}</p>
                  <h4 className="font-display font-bold text-base text-[#1A1A1D] mb-1.5">
                    {ip.title}
                  </h4>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-3">{ip.description}</p>
                  <ul className="space-y-1.5 mb-4">
                    {ip.highlights.map((h) => (
                      <li key={h} className="text-xs text-neutral-700 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F5B800] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => setModal({ type: 'contact', subject: `IP Partnership: ${ip.title}` })}
                  className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wide text-[#F97316] hover:text-[#1A1A1D] transition-colors cursor-pointer self-start"
                >
                  Partner With This IP
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </ModalShell>
    );
  }

  if (modal.type === 'about') {
    return (
      <ModalShell onClose={close} eyebrow="About Us" title="We Think Beyond The Ordinary.">
        <p className="text-neutral-700 text-base leading-relaxed mb-3">
          Crea8ors is an integrated marketing and brand experience agency that transforms ideas into meaningful consumer connections. From immersive brand activations and grassroots outreach to integrated brand solutions and digital growth, we help brands engage, connect and create impact.
        </p>
        <p className="text-neutral-600 text-sm leading-relaxed mb-6">
          Headquartered in East India and executing pan-India campaigns, our multidisciplinary team brings together strategists, experiential producers, rural activation specialists, and digital growth marketers under one unified roof.
        </p>

        {/* Founders Section */}
        <div className="mb-7">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="inline-block w-6 h-1 bg-[#F5B800]" />
            <h4 className="font-display font-extrabold text-sm uppercase tracking-wider text-[#1A1A1D]">
              Meet The Founders
            </h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FOUNDERS.map((founder) => (
              <div
                key={founder.id}
                className="rounded-xl border border-neutral-200 bg-[#F7F7F8] overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/4.3] w-full bg-neutral-900 overflow-hidden">
                  <img
                    src={founder.image}
                    alt={`${founder.name} — ${founder.role}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-4 sm:p-5 flex-1 flex flex-col">
                  <h5 className="font-display font-extrabold text-base sm:text-lg text-[#1A1A1D] leading-snug">
                    {founder.name}
                  </h5>
                  <p className="text-xs font-bold uppercase tracking-wide text-[#F97316] mt-0.5 mb-2.5">
                    {founder.role}
                  </p>
                  <p className="text-sm text-neutral-700 leading-relaxed">
                    {founder.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {AWARDS.map((award) => (
            <div
              key={award.id}
              className="flex items-center gap-4 p-4 rounded-xl bg-[#1F2124] text-white"
            >
              {award.tier === 'gold' ? <GoldTrophySvg /> : <SilverTrophySvg />}
              <div>
                <h4 className="font-display font-bold text-sm text-[#F5B800]">{award.title}</h4>
                <p className="text-xs text-neutral-300 leading-relaxed mt-1">{award.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-end pt-4 border-t border-neutral-200">
          <button
            type="button"
            onClick={() => setModal({ type: 'contact', subject: 'Agency Credentials & Partnership' })}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F5B800] hover:bg-[#eab000] text-[#141416] font-display font-bold text-xs uppercase tracking-wide transition-colors cursor-pointer"
          >
            Connect With Our Team
            <ArrowUpRight className="w-4 h-4 text-[#F97316]" />
          </button>
        </div>
      </ModalShell>
    );
  }

  if (modal.type === 'insights') {
    return (
      <ModalShell onClose={close} eyebrow="Insights" title="Blogs, News & Agency Perspectives">
        <div className="space-y-4">
          {INSIGHT_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="p-5 rounded-xl border border-neutral-200 bg-[#F7F7F8] hover:border-neutral-300 transition-colors"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 mb-2">
                <span className="font-semibold text-[#F97316]">{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.date}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
              <h4 className="font-display font-bold text-lg text-[#1A1A1D] mb-2">
                {article.title}
              </h4>
              <p className="text-sm text-neutral-700 leading-relaxed">{article.excerpt}</p>
            </article>
          ))}
        </div>
      </ModalShell>
    );
  }

  if (modal.type === 'reel') {
    return (
      <ModalShell onClose={close} eyebrow="Agency Showreel" title="Ideas That Move People. Experiences That Move Brands.">
        <div className="relative rounded-xl overflow-hidden bg-[#141416] text-white mb-5">
          <div className="grid grid-cols-2 gap-1 p-1">
            {FEATURED_CAMPAIGNS.map((camp) => (
              <div key={camp.id} className="relative h-36 sm:h-44 overflow-hidden rounded-lg">
                {camp.image ? (
                  <img
                    src={camp.image}
                    alt={camp.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <KeyaSethCardArt />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex items-end p-3">
                  <div>
                    <p className="text-[11px] font-semibold text-[#F5B800]">{camp.vertical}</p>
                    <p className="font-display font-bold text-xs sm:text-sm text-white">{camp.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="px-4 py-3 bg-[#1C1C1F] flex items-center justify-between border-t border-white/10">
            <div className="flex items-center gap-2 text-xs text-neutral-300">
              <Play className="w-4 h-4 text-[#F5B800] fill-[#F5B800]" />
              <span>Highlights across Experiential, Rural Outreach, Brand Solutions & Digital</span>
            </div>
            <button
              type="button"
              onClick={() => setModal({ type: 'projects' })}
              className="text-xs font-display font-bold text-[#F5B800] hover:underline whitespace-nowrap cursor-pointer"
            >
              Explore Case Studies
            </button>
          </div>
        </div>
      </ModalShell>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) {
      setFormError('Please enter your name and business email address.');
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim());
    if (!emailOk) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  return (
    <ModalShell
      onClose={close}
      eyebrow="Contact"
      title="Have a Brand Challenge? Let's Create an Impact."
    >
      {submitted ? (
        <div className="py-8 text-center">
          <CheckCircle2 className="w-12 h-12 text-[#F97316] mx-auto mb-3" />
          <h4 className="font-display font-bold text-xl text-[#1A1A1D] mb-2">
            Thank you, {formState.name}.
          </h4>
          <p className="text-sm text-neutral-600 max-w-md mx-auto mb-6">
            Your enquiry has been received by the Crea8ors team. Our strategy and account leads will reach out to{' '}
            <span className="font-semibold text-neutral-900">{formState.email}</span> shortly.
          </p>
          <button
            type="button"
            onClick={close}
            className="px-6 py-2.5 rounded-lg bg-[#1B1B1D] text-white font-display font-bold text-xs uppercase tracking-wide cursor-pointer"
          >
            Back to Website
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-sm text-neutral-600">
            Let&apos;s collaborate, innovate and create experiences that make your brand matter.
          </p>
          {modal.subject && (
            <div className="px-3.5 py-2 rounded-lg bg-[#F5B800]/15 border border-[#F5B800]/40 text-xs font-semibold text-neutral-800">
              Enquiry Topic: {modal.subject}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1.5" htmlFor="c-name">
                Full Name *
              </label>
              <input
                id="c-name"
                type="text"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="Your name"
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#F97316]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1.5" htmlFor="c-email">
                Business Email *
              </label>
              <input
                id="c-email"
                type="email"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="you@company.com"
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#F97316]"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1.5" htmlFor="c-company">
                Brand / Organization
              </label>
              <input
                id="c-company"
                type="text"
                value={formState.company}
                onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                placeholder="Company name"
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#F97316]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1.5" htmlFor="c-vertical">
                Service Vertical
              </label>
              <select
                id="c-vertical"
                value={formState.vertical}
                onChange={(e) => setFormState({ ...formState, vertical: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm bg-white focus:outline-none focus:border-[#F97316]"
              >
                <option>Experiential Marketing</option>
                <option>Rural &amp; Regional Outreach</option>
                <option>Brand Solutions</option>
                <option>Digital &amp; Growth Marketing</option>
                <option>Original IP Sponsorship</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-1.5" htmlFor="c-msg">
              Brief / Campaign Goals
            </label>
            <textarea
              id="c-msg"
              rows={3}
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              placeholder="Tell us about your target markets, timeline, and objectives..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#F97316]"
            />
          </div>
          {formError && (
            <p role="alert" className="text-xs font-semibold text-red-600">
              {formError}
            </p>
          )}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={close}
              className="px-4 py-2.5 rounded-lg text-xs font-semibold text-neutral-600 hover:bg-neutral-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#F5B800] hover:bg-[#eab000] text-[#141416] font-display font-bold text-xs uppercase tracking-wide transition-colors cursor-pointer"
            >
              Start a Conversation
              <ArrowUpRight className="w-4 h-4 text-[#F97316]" />
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
};
