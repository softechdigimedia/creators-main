import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Mail, MapPin, Menu, Phone, Play, X } from 'lucide-react';
import {
  AWARDS,
  CLIENT_BRANDS,
  FEATURED_CAMPAIGNS,
  HERO_CAPABILITIES,
  IMAGES,
  INTELLECTUAL_PROPERTIES,
  NAV_LINKS,
  SERVICE_VERTICALS,
} from './data/crea8orsData';
import {
  GoldTrophySvg,
  IpCardVisual,
  KeyaSethCardArt,
  SilverTrophySvg,
} from './components/BrandVisuals';
import { ActiveModal, Modals } from './components/Modals';
import { HomeContactSection } from './components/HomeContactSection';
import { CareersPage } from './components/CareersPage';
import WhatsAppButton from './components/WhatsAppButton';

gsap.registerPlugin(ScrollTrigger);

const ClientLogoImage: React.FC<{ name: string; image: string }> = ({
  name,
  image,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed || !image) {
    return (
      <span className="font-display font-bold text-sm sm:text-base text-neutral-700 text-center leading-tight px-2">
        {name}
      </span>
    );
  }

  return (
    <img
      src={image}
      alt={`${name} logo`}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className="
        block
        w-auto
        h-auto
        max-w-[145px]
        max-h-[85px]
        sm:max-w-[10px]
        sm:max-h-[90px]
        lg:max-w-[190px]
        lg:max-h-[100px]
        object-contain
        transition-transform
        duration-300
        hover:scale-110
      "
    />
  );
};


export function App() {
  const mainRef = useRef<HTMLDivElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modal, setModal] = useState<ActiveModal>({ type: 'none' });
  const [activePage, setActivePage] = useState<'home' | 'careers'>(() =>
    typeof window !== 'undefined' && window.location.hash === '#careers' ? 'careers' : 'home'
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !mainRef.current) return;

    const ctx = gsap.context(() => {
      // Hero immediate above-the-fold entrance
      gsap.fromTo(
        '.hero-corner-bl',
        { x: -48, y: 32, opacity: 0 },
        { x: 0, y: 0, opacity: 1, duration: 0.85, ease: 'power3.out', clearProps: 'transform' }
      );
      gsap.fromTo(
        '.hero-corner-br',
        { x: 40, y: 32, opacity: 0 },
        { x: 0, y: 0, opacity: 1, duration: 0.85, delay: 0.15, ease: 'power3.out', clearProps: 'transform' }
      );

      // Section-level GSAP ScrollTrigger fade in / fade out
      gsap.utils.toArray<HTMLElement>('.gsap-fade-section').forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0.15 },
          {
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 90%',
              end: 'bottom 10%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      });

      // Corner slide-in animations for inner blocks & cards
      const corners: Array<{ selector: string; x: number; y: number }> = [
        { selector: '.corner-tl', x: -46, y: -28 },
        { selector: '.corner-tr', x: 46, y: -28 },
        { selector: '.corner-bl', x: -46, y: 34 },
        { selector: '.corner-br', x: 46, y: 34 },
      ];

      corners.forEach(({ selector, x, y }) => {
        gsap.utils.toArray<HTMLElement>(selector).forEach((el, idx) => {
          gsap.fromTo(
            el,
            { x, y, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.72,
              delay: (idx % 4) * 0.06,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                end: 'bottom 6%',
                toggleActions: 'play reverse play reverse',
              },
            }
          );
        });
      });
    }, mainRef);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [activePage]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#careers') {
        setActivePage('careers');
      } else if (window.location.hash === '' || window.location.hash === '#top') {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);



  const navigateToHome = (targetId?: string) => {
    setMobileMenuOpen(false);
    setActivePage('home');
    if (targetId && targetId !== '#top') {
      window.history.replaceState(null, '', targetId);
      setTimeout(() => {
        const el = document.querySelector(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.history.replaceState(null, '', '#top');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToCareers = () => {
    setMobileMenuOpen(false);
    setActivePage('careers');
    window.history.replaceState(null, '', '#careers');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: (typeof NAV_LINKS)[number]
  ) => {
    setMobileMenuOpen(false);
    if (item.modalTrigger === 'insights') {
      e.preventDefault();
      setModal({ type: 'insights' });
      return;
    }
      if (item.page === 'careers') {
      e.preventDefault();
      navigateToCareers();
    }
        if (activePage !== 'home') {
      e.preventDefault();
      navigateToHome(item.href);
    }
  };

  const handleCapabilityClick = (cap: string) => {
    const lower = cap.toLowerCase();
    if (lower.includes('activation') || lower.includes('retail')) {
      setModal({ type: 'vertical', vertical: SERVICE_VERTICALS[0] });
    } else if (lower.includes('events') || lower.includes('content')) {
      setModal({ type: 'vertical', vertical: SERVICE_VERTICALS[2] });
    } else if (lower === 'ip') {
      setModal({ type: 'ips' });
    }
  };

const topRowBrands = CLIENT_BRANDS.filter((b) => b.row === 1);
const bottomRowBrands = CLIENT_BRANDS.filter((b) => b.row === 2);
const thirdRowBrands = CLIENT_BRANDS.filter((b) => b.row === 3);


  return (
    <div ref={mainRef} className="min-h-screen bg-white text-[#1A1A1D] flex flex-col">
      {/* SEGMENT 1: HEADER / MAIN NAVIGATION */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-neutral-200/80">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-36 sm:h-[94px] flex items-center justify-between gap-8">
        <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              navigateToHome('#top');
            }}
            aria-label="Crea8ors Home"
            className="shrink-0"
          >
            <img
              src="/logo.jpeg"
              alt="Crea8ors logo"
              className="w-52 sm:w-48 h-22"
            />
          </a>

          {/* Desktop Nav */}
              <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {NAV_LINKS.map((link) => {
              const isActive = link.page === 'careers' && activePage === 'careers';
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`font-display font-bold text-[12.5px] tracking-wider transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#F5B800] after:transition-all ${
                    isActive
                      ? 'text-[#F97316] after:w-full'
                      : 'text-[#232326] hover:text-[#F97316] after:w-0 hover:after:w-full'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          {/* Right CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setModal({ type: 'contact', subject: 'New Business Enquiry' })}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#F5B800] hover:bg-[#eab000] text-[#141416] font-display font-extrabold text-[12px] tracking-wide uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              LET&apos;S TALK
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-neutral-300 text-[#1A1A1D] font-display font-bold text-xs uppercase cursor-pointer"
            >
              <span>MENU</span>
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-neutral-200 bg-white px-4 py-4 space-y-2 shadow-lg">
       {NAV_LINKS.map((link) => {
              const isActive = link.page === 'careers' && activePage === 'careers';
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`block py-2.5 px-3 rounded-lg font-display font-bold text-sm hover:bg-[#F7F7F8] ${
                    isActive ? 'text-[#F97316] bg-[#FFF8E6]' : 'text-[#1A1A1D]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setModal({ type: 'contact', subject: 'New Business Enquiry' });
              }}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#F5B800] text-[#141416] font-display font-extrabold text-xs uppercase tracking-wide cursor-pointer"
            >
              LET&apos;S TALK
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
         {activePage === 'careers' ? (
          <CareersPage onBackHome={() => navigateToHome('#top')} />
        ) : (
          <>
        {/* SEGMENT 2: HERO BANNER */}
        <section className="relative w-full bg-[#151414] text-white overflow-hidden">
          <div className="max-w-[1440px] mx-auto relative min-h-[500px] sm:min-h-[540px] lg:min-h-[560px] flex flex-col justify-between">
            {/* Background Stage Image on Right */}
            <div className="absolute inset-0 lg:left-[26%] pointer-events-none">
              <img
                src={IMAGES.heroStage}
                alt="Crea8ors outdoor grand brand experience stage with dramatic lighting and audience"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              {/* Scrim gradient from solid dark charcoal on left to translucent stage photo on right */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#151414] via-[#151414]/88 lg:via-[#151414]/65 to-black/35" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />
            </div>

            {/* Golden-Yellow Diagonal Wedge on Far Right Edge (matches screenshot) */}
            <div
              className="hidden md:block absolute right-0 top-0 bottom-0 w-24 lg:w-36 bg-[#F5B800] pointer-events-none z-10"
              style={{ clipPath: 'polygon(100% 0, 100% 100%, 15% 100%)' }}
              aria-hidden="true"
            />

            {/* Hero Content */}
            <div className="relative z-20 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-10 pt-10 sm:pt-14 pb-8 flex-1 flex flex-col justify-between">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end my-auto">
                <div className="lg:col-span-7 hero-corner-bl gsap-will-change">
                  <div className="w-10 h-1.5 bg-[#F5B800] mb-5" />
                  <h1 className="font-display font-extrabold text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.06] tracking-tight text-white [text-wrap:balance]">
                    Ideas That Move People.
                    <br />
                    Experiences That
                    <br />
                    <span className="text-[#F5B800]">Move Brands.</span>
                  </h1>
                  <p className="mt-5 text-[15px] sm:text-[16px] text-neutral-200 max-w-[490px] leading-relaxed font-normal">
                    We create meaningful connections between brands and people through creativity, experiences and integrated marketing solutions.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3.5">
                    <a
                      href="#our-work"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F5B800] hover:bg-[#eab000] text-[#141416] font-display font-extrabold text-[12px] tracking-wide uppercase transition-colors whitespace-nowrap shrink-0"
                    >
                      EXPLORE OUR WORK
                      <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                    </a>
                    <a
                      href="#what-we-do"
                      className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-white/45 bg-black/30 hover:bg-white/10 text-white font-display font-bold text-[12px] tracking-wide uppercase transition-colors whitespace-nowrap shrink-0"
                    >
                      DISCOVER WHAT WE DO
                    </a>
                  </div>
                </div>

                {/* Watch Our Reel Trigger (Bottom-Right area matching screenshot) */}
                <div className="lg:col-span-5 flex lg:justify-end items-end pb-1 lg:pr-12 hero-corner-br gsap-will-change">
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'reel' })}
                    className="group inline-flex items-center gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5B800] rounded-full p-1"
                  >
                    <span className="w-12 h-12 rounded-full border-2 border-white bg-black/50 group-hover:bg-[#F5B800] group-hover:border-[#F5B800] group-hover:text-[#141416] flex items-center justify-center transition-colors shrink-0">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                    <span className="font-display font-bold text-[11px] leading-tight uppercase tracking-wider text-white group-hover:text-[#F5B800] transition-colors">
                      WATCH
                      <br />
                      OUR REEL
                    </span>
                  </button>
                </div>
              </div>

              {/* Bottom Capabilities Strip inside Hero */}
              <div className="mt-10 pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] font-medium text-neutral-300">
                {HERO_CAPABILITIES.map((cap, i) => (
                  <React.Fragment key={cap}>
                    <button
                      type="button"
                      onClick={() => handleCapabilityClick(cap)}
                      className="hover:text-[#F5B800] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {cap}
                    </button>
                    {i < HERO_CAPABILITIES.length - 1 && (
                      <span className="text-white/30" aria-hidden="true">
                        |
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SEGMENT 3: WHO WE ARE — WE THINK BEYOND THE ORDINARY */}
        <section id="about" className="gsap-fade-section bg-white border-b border-neutral-200/80 overflow-hidden">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-stretch">
              {/* Left Headline Block */}
              <div className="lg:col-span-4 py-10 lg:py-12 flex flex-col justify-center corner-tl gsap-will-change">
                <div className="w-9 h-1.5 bg-[#F5B800] mb-4" />
                <h2 className="font-display font-extrabold text-[40px] sm:text-[46px] lg:text-[48px] leading-[1.05] tracking-tight text-[#1A1A1D] uppercase [text-wrap:balance]">
                  WE THINK
                  <br />
                  BEYOND THE
                  <br />
                  <span className="text-[#F97316]">ORDINARY.</span>
                </h2>
              </div>

              {/* Middle Editorial Copy */}
              <div className="lg:col-span-4 pb-6 lg:py-12 flex flex-col justify-center lg:border-l lg:border-neutral-200 lg:pl-7 corner-bl gsap-will-change">
                <p className="text-[14.5px] font-medium text-[#222225] leading-relaxed mb-3.5">
                  Crea8ors is an integrated marketing and brand experience agency that transforms ideas into meaningful consumer connections.
                </p>
                <p className="text-[14px] text-neutral-600 leading-relaxed mb-5">
                  From immersive brand activations and grassroots outreach to integrated brand solutions and digital growth, we help brands engage, connect and create impact.
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'about' })}
                    className="inline-flex items-center gap-1.5 font-display font-extrabold text-[12px] tracking-wider uppercase text-[#F97316] hover:text-[#1A1A1D] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    KNOW MORE ABOUT US
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>

              {/* Right Truss + Sculptural 8 Visual */}
              <div className="lg:col-span-4 relative min-h-[220px] sm:min-h-[260px] lg:min-h-full -mx-4 sm:-mx-6 lg:mx-0 lg:-mr-10 corner-tr gsap-will-change">
                <div
                  className="w-full h-full overflow-hidden bg-black lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0%_100%)]"
                >
                  <img
                    src={IMAGES.trussEight}
                    alt="Event truss structure with illuminated golden number 8"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEGMENT 4: WHAT WE DO — 4 INTEGRATED VERTICALS */}
        <section id="what-we-do" className="gsap-fade-section bg-white py-12 sm:py-14 overflow-hidden">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
            {/* Header Row */}
            <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-5 mb-8 corner-tl gsap-will-change">
              <div className="flex items-center gap-3.5">
                <span className="inline-block w-8 h-1.5 bg-[#F5B800] shrink-0" />
                <h2 className="font-display font-extrabold text-[24px] sm:text-[28px] tracking-tight text-[#1A1A1D] uppercase whitespace-nowrap">
                  WHAT WE DO
                </h2>
              </div>
              <span className="hidden md:inline-block w-px h-6 bg-neutral-300" aria-hidden="true" />
              <p className="text-[14.5px] font-medium text-neutral-600">
                Four integrated verticals. One unified approach to building brands.
              </p>
            </div>

            {/* 4 Vertical Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SERVICE_VERTICALS.map((vertical, index) => {
                const cornerClass =
                  index === 0
                    ? 'corner-bl'
                    : index === 1
                      ? 'corner-tl'
                      : index === 2
                        ? 'corner-tr'
                        : 'corner-br';

                return (
                  <article
                    key={vertical.id}
                    onClick={() => setModal({ type: 'vertical', vertical })}
                    className={`group relative rounded-xl overflow-hidden bg-[#26272B] text-white border-b-4 border-[#F5B800] shadow-sm hover:shadow-xl transition-transform duration-200 hover:-translate-y-1 cursor-pointer flex flex-col justify-between min-h-[340px] ${cornerClass} gsap-will-change`}
                  >
                    {/* Top Image */}
                    <div className="relative h-44 w-full overflow-hidden">
                      {vertical.image && (
                        <img
                          src={vertical.image}
                          alt={vertical.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#26272B] via-[#26272B]/25 to-transparent" />
                    </div>

                    {/* Card Content */}
                    <div className="relative z-10 px-5 pb-5 -mt-6 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="font-display font-extrabold text-[26px] text-[#F5B800] leading-none block mb-2 tabular-nums">
                          {vertical.number}
                        </span>
                        <h3 className="font-display font-extrabold text-[17px] leading-[1.18] tracking-tight text-white uppercase mb-2">
                          {vertical.title}
                        </h3>
                        <p className="text-[13px] text-neutral-300 leading-snug mb-5">
                          {vertical.shortDesc}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-display font-extrabold text-[11.5px] tracking-wider uppercase text-white group-hover:text-[#F5B800] transition-colors">
                        EXPLORE MORE
                        <ArrowUpRight className="w-4 h-4 text-[#F97316] stroke-[2.5]" />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SEGMENT 5: FEATURED WORK — CAMPAIGNS THAT MAKE AN IMPACT */}
        <section id="our-work" className="gsap-fade-section bg-[#F4F4F6] py-12 sm:py-14 border-y border-neutral-200/80 overflow-hidden">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              {/* Left Intro Column */}
              <div className="lg:col-span-3 corner-tl gsap-will-change">
                <div className="w-8 h-1.5 bg-[#F5B800] mb-4" />
                <h2 className="font-display font-extrabold text-[34px] sm:text-[37px] leading-[1.08] tracking-tight text-[#1A1A1D] uppercase [text-wrap:balance]">
                  CAMPAIGNS <span className="text-[#F97316]">THAT</span>
                  <br />
                  MAKE AN <span className="text-[#F97316]">IMPACT.</span>
                </h2>
                <p className="mt-3 text-[13.5px] text-neutral-600 leading-relaxed max-w-xs">
                  A glimpse of the work we do for leading brands across India.
                </p>
                <button
                  type="button"
                  onClick={() => setModal({ type: 'projects' })}
                  className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-400 bg-white hover:border-[#1A1A1D] text-[#1A1A1D] font-display font-bold text-[11.5px] tracking-wide uppercase transition-colors cursor-pointer whitespace-nowrap"
                >
                  VIEW ALL PROJECTS
                  <ArrowUpRight className="w-4 h-4 text-[#F97316] stroke-[2.5]" />
                </button>
              </div>

              {/* Right 4 Campaign Cards */}
              <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {FEATURED_CAMPAIGNS.map((campaign, idx) => {
                  const cornerClass =
                    idx % 2 === 0 ? 'corner-bl' : 'corner-br';
                  return (
                    <article
                      key={campaign.id}
                      onClick={() => setModal({ type: 'campaign', campaign })}
                      className={`group cursor-pointer flex flex-col justify-between ${cornerClass} gsap-will-change`}
                    >
                      <div>
                        <div className="relative h-36 sm:h-40 w-full rounded-xl overflow-hidden bg-neutral-900 mb-3 shadow-xs">
                          {campaign.image ? (
                            <img
                              src={campaign.image}
                              alt={campaign.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <KeyaSethCardArt />
                          )}
                          {campaign.badgeText && (
                            <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-white/95 text-[#141416] font-display font-extrabold text-[9.5px] tracking-wider uppercase shadow-xs">
                              {campaign.badgeText}
                            </span>
                          )}
                        </div>
                        <h3 className="font-display font-bold text-[14.5px] leading-snug text-[#1A1A1D] group-hover:text-[#F97316] transition-colors">
                          {campaign.title}
                        </h3>
                        <p className="mt-1 text-[12.5px] text-neutral-600 leading-snug mb-3">
                          {campaign.shortDesc}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 font-display font-extrabold text-[11px] tracking-wider uppercase text-[#1A1A1D] group-hover:text-[#F97316] transition-colors">
                        VIEW CASE STUDY
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#F97316] stroke-[2.5]" />
                      </span>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

                {/* SEGMENT 6: OUR CLIENTS — BRANDS THAT TRUST US */}



<section className="gsap-fade-section bg-white py-12 sm:py-16 overflow-hidden">
  <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">

    {/* Centered Heading */}
    <div className="corner-tl gsap-will-change text-center mb-10 sm:mb-12">
      <div className="w-8 h-1.5 bg-[#F5B800] mb-4 mx-auto" />

      <h2 className="font-display font-extrabold text-[36px] sm:text-[42px] leading-[1.08] tracking-tight text-[#1A1A1D] uppercase">
        BRANDS THAT <span className="text-[#F97316]">TRUST US.</span>
      </h2>

      <button
        type="button"
        onClick={() => setModal({ type: 'projects' })}
        className="mt-3 inline-flex items-center gap-1 font-display font-bold text-[11px] uppercase tracking-wider text-neutral-600 hover:text-[#F97316] transition-colors cursor-pointer"
      >
        EXPLORE OUR ASSOCIATIONS
        <ArrowUpRight className="w-3.5 h-3.5 text-[#F97316]" />
      </button>
    </div>

    {/* Infinite Logo Marquees */}
    <div className="space-y-4 sm:space-y-5 corner-br gsap-will-change">

      {[topRowBrands, bottomRowBrands, thirdRowBrands].map(
        (rowBrands, rowIdx) => (
          <div
            key={rowIdx}
            className="marquee-row"
          >
            <div
              className={`marquee-track ${
                rowIdx === 1 ? 'marquee-reverse' : ''
              }`}
            >
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="marquee-group"
                  aria-hidden={copy === 1}
                >
                  {rowBrands.map((brand) => (
                    <div
                      key={`${brand.id}-${copy}`}
                      className="marquee-item"
                      title={brand.name}
                    >
                      <ClientLogoImage
                        name={brand.name}
                        image={brand.image}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )
      )}

    </div>
  </div>
</section>


        {/* SEGMENT 5B: OUR IPs — IDEAS WE OWN. EXPERIENCES WE CREATE. */}
        <section className="gsap-fade-section bg-white py-10 sm:py-12 border-b border-neutral-200/80 overflow-hidden">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left Intro */}
              <div className="lg:col-span-2 corner-tl gsap-will-change">
                <div className="w-8 h-1.5 bg-[#F5B800] mb-3" />
                <h2 className="font-display font-extrabold text-[22px] sm:text-[24px] tracking-tight text-[#1A1A1D] uppercase leading-tight">
                  OUR IPs
                </h2>
                <p className="mt-2 text-[12.5px] text-neutral-600 leading-snug">
                  Ideas We Own.
                  <br />
                  Experiences We Create.
                </p>
              </div>

              {/* 4 IP Cards + 1 Explore Properties Box */}
              <div className="lg:col-span-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {INTELLECTUAL_PROPERTIES.map((ip, idx) => (
                  <button
                    key={ip.id}
                    type="button"
                    onClick={() => setModal({ type: 'ips' })}
                    className={`h-28 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-transform duration-200 hover:-translate-y-0.5 text-left cursor-pointer ${
                      idx % 2 === 0 ? 'corner-bl' : 'corner-tr'
                    } gsap-will-change`}
                  >
                    <IpCardVisual variant={ip.variant} title={ip.title} subtitle={ip.subtitle} />
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => setModal({ type: 'ips' })}
                  className="h-28 rounded-xl border border-neutral-200 bg-white hover:border-[#F97316] hover:bg-[#FFFBF2] px-4 flex flex-col items-start justify-center transition-colors cursor-pointer corner-br gsap-will-change"
                >
                  <span className="font-display font-extrabold text-[13px] leading-snug text-[#F97316] uppercase text-left">
                    EXPLORE
                    <br />
                    OUR
                    <br />
                    PROPERTIES{' '}
                    <ArrowUpRight className="inline-block w-3.5 h-3.5 stroke-[2.5] -mt-0.5" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>



        {/* SEGMENT 7: CREATIVITY THAT GETS RECOGNISED */}
        <section className="gsap-fade-section relative bg-[#222427] text-white overflow-hidden">
          {/* Subtle geometric dark facets matching screenshot */}
          <div
            className="absolute inset-0 opacity-25 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(125deg, #2F3237 0%, #1C1D20 45%, #2B2D31 70%, #18191B 100%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-9 sm:py-11">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              {/* Left Title */}
              <div className="lg:col-span-3 corner-tl gsap-will-change">
                <div className="w-8 h-1.5 bg-[#F5B800] mb-3" />
                <h2 className="font-display font-extrabold text-[22px] sm:text-[25px] leading-[1.1] tracking-tight uppercase">
                  CREATIVITY THAT
                  <br />
                  GETS <span className="text-[#F5B800]">RECOGNISED.</span>
                </h2>
              </div>

              {/* Award 1 & Award 2 */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {AWARDS.map((award, idx) => (
                  <div
                    key={award.id}
                    className={`flex items-center gap-4 ${
                      idx === 0 ? 'corner-bl' : 'corner-tr'
                    } gsap-will-change`}
                  >
                    {award.tier === 'gold' ? <GoldTrophySvg /> : <SilverTrophySvg />}
                    <div>
                      <h3 className="font-display font-bold text-[15px] text-white">
                        {award.title}
                      </h3>
                      <p className="mt-1 text-[12.5px] text-neutral-300 leading-snug max-w-[260px]">
                        {award.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Action Button */}
              <div className="lg:col-span-2 flex lg:justify-end corner-br gsap-will-change">
                <button
                  type="button"
                  onClick={() => setModal({ type: 'about' })}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/55 hover:border-[#F5B800] hover:bg-white/5 text-white font-display font-bold text-[11px] leading-tight uppercase tracking-wide transition-colors cursor-pointer text-left"
                >
                  <span>
                    MORE ABOUT
                    <br />
                    CREA<span className="text-[#F5B800]">8</span>ORS
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#F97316] shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SEGMENT 8: FINAL CTA BANNER */}
        <section className="gsap-fade-section relative bg-[#F5B800] text-[#141416] overflow-hidden">
          {/* Right Orange Diagonal Block matching screenshot */}
          <div
            className="hidden md:block absolute right-0 top-0 bottom-0 w-[38%] lg:w-[34%] bg-[#F97316] pointer-events-none"
            style={{ clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0% 100%)' }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-9 sm:py-11 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="corner-bl gsap-will-change">
              <h2 className="font-display font-extrabold text-[23px] sm:text-[28px] lg:text-[31px] leading-tight tracking-tight text-[#141416] [text-wrap:balance]">
                Have a Brand Challenge? Let&apos;s Create an Impact.
              </h2>
              <p className="mt-1.5 text-[14.5px] font-medium text-[#1F1F23]">
                Let&apos;s collaborate, innovate and create experiences that make your brand matter.
              </p>
            </div>

            <div className="shrink-0 corner-br gsap-will-change">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-neutral-100 text-[#141416] font-display font-extrabold text-[12.5px] tracking-wide uppercase shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                START A CONVERSATION
                <ArrowUpRight className="w-4 h-4 text-[#F97316] stroke-[2.5]" />
              </a>
            </div>
          </div>
        </section>

        {/* SEGMENT 8B: INLINE CONTACT FORM */}
        <HomeContactSection />
        </>
        )}
      </main>

      {/* SEGMENT 9: FOOTER (Contact / Social Links) */}
      <footer className="bg-black text-neutral-300 border-t border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5">
        <a href="#top" aria-label="Crea8ors Home" className="shrink-0">
            <img
              src="/logo1.jpeg"
              alt="Crea8ors logo"
              className="w-32 sm:w-52  rounded-lg object-contain object-left-top"
            />
          </a>
              <p className="mt-4 text-xs text-neutral-400 leading-relaxed max-w-sm">
                Integrated marketing and brand experience agency crafting experiential activations, rural outreach, brand solutions, digital growth, and original IPs across India.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-3">
                Explore
              </h3>
              <ul className="space-y-2 text-xs">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link)}
                      className="text-neutral-400 hover:text-[#F5B800] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-3">
                Business Enquiries
              </h3>
              <ul className="space-y-2.5 text-xs text-neutral-400">
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#F5B800] shrink-0" />
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'contact' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    hello@crea8ors.in
                  </button>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#F5B800] shrink-0" />
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'contact' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Request a Callback
                  </button>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#F5B800] shrink-0" />
                  <span>Kolkata · East India &amp; Pan-India Operations</span>
                </li>
              </ul>
               <div className="mt-5 pt-4 border-t border-white/10">
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-3">
                  Follow Us
                </h4>
                <div className="flex items-center gap-3">
                  <a
                    href="https://www.facebook.com/share/1Cc34pe8zS/?mibextid=wwXIfr"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Crea8ors on Facebook"
                    title="Facebook"
                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/15 text-neutral-300 hover:bg-[#F5B800] hover:border-[#F5B800] hover:text-[#141416] flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.linkedin.com/company/crea8ors/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Crea8ors on LinkedIn"
                    title="LinkedIn"
                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/15 text-neutral-300 hover:bg-[#F5B800] hover:border-[#F5B800] hover:text-[#141416] flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.youtube.com/@Crea8ors_"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Crea8ors on YouTube"
                    title="YouTube"
                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/15 text-neutral-300 hover:bg-[#F5B800] hover:border-[#F5B800] hover:text-[#141416] flex items-center justify-center transition-colors"
                  >
                    <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.52 3.55 12 3.55 12 3.55s-7.52 0-9.38.5A3.02 3.02 0 0 0 .5 6.19 31.56 31.56 0 0 0 0 12a31.56 31.56 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.86.5 9.38.5 9.38.5s7.52 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14A31.56 31.56 0 0 0 24 12a31.56 31.56 0 0 0-.5-5.81zM9.6 15.62V8.38L15.87 12 9.6 15.62z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11.5px] text-neutral-500">
            <p>© {new Date().getFullYear()} Crea8ors. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setModal({ type: 'about' })}
                className="hover:text-neutral-300 transition-colors cursor-pointer"
              >
                About Us
              </button>
                    <button
                type="button"
                onClick={navigateToCareers}
                className="hover:text-neutral-300 transition-colors cursor-pointer"
              >
                Careers
              </button>
              <button
                type="button"
                onClick={() => setModal({ type: 'ips' })}
                className="hover:text-neutral-300 transition-colors cursor-pointer"
              >
                Our Properties
              </button>
              <button
                type="button"
                onClick={() => setModal({ type: 'contact' })}
                className="hover:text-neutral-300 transition-colors cursor-pointer"
              >
                Contact
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />

      {/* Interactive Modals */}
      <Modals modal={modal} setModal={setModal} />
    </div>
  );
}

export default App;
