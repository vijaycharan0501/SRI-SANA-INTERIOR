import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link, NavLink } from 'react-router-dom';
import LuxuryCursor from '@components/ui/LuxuryCursor';

// ─────────────────────────────────────────────────────────────
// SERVICES DATA — seven architectural disciplines
// ─────────────────────────────────────────────────────────────
const SERVICES_DATA = [
  {
    id: 'architectural-design',
    num: '01',
    title: 'Interior Architectural Design',
    heading: 'Spaces with Purpose.',
    desc: 'End-to-end interior planning and spatial design that brings together aesthetics, functionality and the way you live.',
    image: '/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg',
    path: '/services/architectural-design',
  },
  {
    id: 'lighting-design',
    num: '02',
    title: 'Lighting Design',
    heading: 'Light that Transforms.',
    desc: 'Thoughtfully planned lighting solutions that enhance architectural details, create atmosphere and bring depth to every space.',
    image: '/images/projects/lighting/cage-chandelier-accent-lighting.jpg',
    path: '/services/lighting-design',
  },
  {
    id: 'office-design',
    num: '03',
    title: 'Office Space Design',
    heading: 'Workspaces that Inspire.',
    desc: 'Functional and refined office interiors designed to encourage productivity, collaboration and a professional identity.',
    image: '/images/projects/commercial/sri-sana-design-studio-consultation.jpg',
    path: '/services/office-design',
  },
  {
    id: 'stone-design',
    num: '04',
    title: 'Stone Design',
    heading: 'The Beauty of Natural Stone.',
    desc: 'Elegant applications of marble and natural stone that add character, durability and timeless sophistication.',
    image: '/images/projects/stone-work/marble-pooja-room-inlay.jpg',
    path: '/services/stone-design',
  },
  {
    id: 'brick-design',
    num: '05',
    title: 'Brick Design',
    heading: 'Texture with Character.',
    desc: 'Distinctive brick finishes that bring warmth, texture and architectural character to interior and exterior spaces.',
    image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=1000&q=85&auto=format&fit=crop',
    path: '/services/brick-design',
  },
  {
    id: 'stucco-design',
    num: '06',
    title: 'Stucco Design',
    heading: 'Refined Textures.',
    desc: 'Sophisticated stucco finishes that create elegant, textured surfaces and distinctive architectural details.',
    image: '/images/projects/wooden-interiors/custom-wooden-partition-screen.jpg',
    path: '/services/stucco-design',
  },
  {
    id: 'window-design',
    num: '07',
    title: 'Window Design',
    heading: 'Framing Better Views.',
    desc: 'Thoughtful window design that brings natural light, enhances ventilation and connects interior spaces with the outdoors.',
    image: '/images/projects/bedrooms/master-bedroom-arched-fluted-cove.jpg',
    path: '/services/window-design',
  },
];

// Navigation links for the floating pill
const PILL_LINKS = [
  { label: 'Home',     path: '/' },
  { label: 'About',    path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Services', path: '/services' },
  { label: 'Contact',  path: '/contact' },
];

// ─────────────────────────────────────────────────────────────
// COMPACT SVG PATH & REVEAL MILESTONES (1200 × 3800)
// Curves left for Odd services (01, 03, 05, 07) at x=400
// Curves right for Even services (02, 04, 06) at x=800
// ─────────────────────────────────────────────────────────────
const MILESTONES = [
  { id: 'architectural-design', num: '01', x: 400, y: 360 },
  { id: 'lighting-design',       num: '02', x: 800, y: 880 },
  { id: 'office-design',         num: '03', x: 400, y: 1400 },
  { id: 'stone-design',          num: '04', x: 800, y: 1920 },
  { id: 'brick-design',          num: '05', x: 400, y: 2440 },
  { id: 'stucco-design',         num: '06', x: 800, y: 2960 },
  { id: 'window-design',         num: '07', x: 400, y: 3480 },
];

const JOURNEY_PATH =
  'M 600,0 ' +
  'C 600,120 400,200 400,360 ' +    // Milestone 1 (01 - Left)
  'C 400,560 800,680 800,880 ' +   // Milestone 2 (02 - Right)
  'C 800,1080 400,1200 400,1400 ' + // Milestone 3 (03 - Left)
  'C 400,1600 800,1720 800,1920 ' + // Milestone 4 (04 - Right)
  'C 800,2120 400,2240 400,2440 ' + // Milestone 5 (05 - Left)
  'C 400,2640 800,2760 800,2960 ' + // Milestone 6 (06 - Right)
  'C 800,3160 400,3280 400,3480 ' + // Milestone 7 (07 - Left)
  'C 400,3640 600,3720 600,3800';   // Centers for CTA

// ─────────────────────────────────────────────────────────────
// COMPACT SERVICE SECTION COMPONENT
// ─────────────────────────────────────────────────────────────
function ServiceSection({ service, index, isRevealed, shouldReduceMotion }) {
  const isLeft = index % 2 === 0;

  const textVariants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
  };

  return (
    <section
      id={service.id}
      className="relative min-h-[360px] sm:min-h-[440px] flex items-center scroll-mt-20 sm:scroll-mt-24 py-6 sm:py-12"
      aria-labelledby={`heading-${service.id}`}
    >
      {/* Refined ghost number */}
      <div
        className={`
          absolute select-none pointer-events-none z-0
          font-black leading-none text-[#35312C]/35 sm:text-[#35312C]/65
          text-[4.5rem] xs:text-[5.5rem] sm:text-[7.5rem] lg:text-[8.5rem]
          top-1/2 -translate-y-1/2 transition-opacity duration-700
          ${isLeft ? '-left-2 lg:left-4' : '-right-2 lg:right-4'}
        `}
        aria-hidden="true"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {service.num}
      </div>

      {/* Content wrapper */}
      <div
        className={`
          relative z-10 w-full max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-12
          flex justify-center ${isLeft ? 'lg:justify-start' : 'lg:justify-end'}
        `}
      >
        {/* Inner block — compact max width */}
        <div className="w-full max-w-[420px] lg:max-w-[48%] xl:max-w-[45%]">
          {/* Small number badge (11-13px) */}
          <motion.div
            className="flex items-center gap-2.5 mb-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={textVariants}
          >
            <span
              className="text-[#C2A477] font-semibold text-sm sm:text-base tracking-wider"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {service.num}
            </span>
            <span className="w-6 sm:w-8 h-px bg-[#4A443E]" />
            <span className="text-[0.62rem] sm:text-[0.68rem] tracking-[0.22em] uppercase text-[#DED4C5]/70 font-medium">
              Discipline {service.num}
            </span>
          </motion.div>

          {/* Heading (reduced ~20% to 30-34px) */}
          <motion.h2
            id={`heading-${service.id}`}
            className="text-xl xs:text-2xl sm:text-[1.75rem] lg:text-[2.05rem] font-bold text-[#F5F1E9] leading-[1.2] tracking-tight mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={textVariants}
          >
            {service.heading}
          </motion.h2>

          {/* Description (reduced to 15-16.5px, max-w-[390px]) */}
          <motion.p
            className="text-[#C4BBB0] text-[0.88rem] sm:text-[0.98rem] leading-[1.7] mb-5 sm:mb-6 font-light max-w-[390px]"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={textVariants}
          >
            {service.desc}
          </motion.p>

          {/* ── SERVICE IMAGE — CONCEALED UNTIL TRAVELLING POINTER ARRIVES ── */}
          <div
            className="relative overflow-hidden rounded-xl bg-[#201E1C] border border-[#3E3832] shadow-[0_20px_50px_rgba(0,0,0,0.5)] w-full max-w-[420px] xl:max-w-[470px] aspect-[16/10] sm:aspect-[16/9]"
            data-cursor="explore"
          >
            {/* Architectural clipping reveal container */}
            <div
              className="w-full h-full relative"
              style={{
                clipPath: isRevealed || shouldReduceMotion
                  ? 'inset(0 0% 0 0 round 12px)'
                  : 'inset(0 100% 0 0 round 12px)',
                opacity: isRevealed || shouldReduceMotion ? 1 : 0,
                transform: isRevealed || shouldReduceMotion ? 'scale(1.0)' : 'scale(1.03)',
                transition: shouldReduceMotion
                  ? 'opacity 0.4s ease-out'
                  : 'clip-path 0.85s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease-out, transform 0.85s cubic-bezier(0.16, 1, 0.3, 1)',
                willChange: 'clip-path, opacity, transform',
              }}
            >
              <Link
                to={service.path}
                className="block w-full h-full group"
                aria-label={`View ${service.title} details`}
                tabIndex={isRevealed ? 0 : -1}
              >
                <img
                  src={service.image}
                  alt={`${service.title} — Sri Sana Interior`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="eager"
                  decoding="async"
                />

                {/* Subtle vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#201E1C]/80 via-transparent to-transparent pointer-events-none" />

                {/* Hover gold tint */}
                <div className="absolute inset-0 bg-[#C2A477]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Caption overlay */}
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between pointer-events-none">
                  <span className="text-[#F5F1E9] text-[0.75rem] font-medium tracking-wide drop-shadow-sm">
                    {service.title}
                  </span>
                  <span className="text-[#C2A477] text-[0.65rem] tracking-[0.2em] uppercase font-semibold">
                    {service.num} / 07
                  </span>
                </div>
              </Link>
            </div>

            {/* Concealed placeholder note */}
            {!isRevealed && !shouldReduceMotion && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-25">
                <span className="text-[0.62rem] tracking-[0.26em] uppercase text-[#C2A477] font-mono">
                  {service.num} · REVEALS ON ARRIVAL
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// ELEGANT COMPASS-STYLE TRAVELLING POINTER & COMPACT JOURNEY PATH
// ─────────────────────────────────────────────────────────────
function JourneyPath({ containerRef, onMilestonesChange }) {
  const pathRef = useRef(null);
  const activePathRef = useRef(null);
  const pointerGroupRef = useRef(null);

  const [milestoneLengths, setMilestoneLengths] = useState([]);
  const [totalLength, setTotalLength] = useState(0);
  const [activePulseIndex, setActivePulseIndex] = useState(-1);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const lastRevealsRef = useRef([false, false, false, false, false, false, false]);
  const rafIdRef = useRef(null);

  // 1. Measure path and compute exact distances for milestones
  useEffect(() => {
    if (!pathRef.current) return;
    const pathEl = pathRef.current;
    const len = pathEl.getTotalLength();
    setTotalLength(len);

    const lengths = MILESTONES.map(m => {
      let low = 0;
      let high = len;
      for (let i = 0; i < 35; i++) {
        const mid = (low + high) / 2;
        const pt = pathEl.getPointAtLength(mid);
        if (pt.y < m.y) low = mid;
        else high = mid;
      }
      return low;
    });

    setMilestoneLengths(lengths);
  }, []);

  // 2. Track window scroll and calculate normalized progress
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      const startOffset = viewportHeight * 0.4;
      const endOffset = rect.height - viewportHeight * 0.35;
      const currentScroll = startOffset - rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / Math.max(1, endOffset)));

      targetProgressRef.current = progress;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [containerRef]);

  // 3. Smooth animation frame loop
  useEffect(() => {
    if (!totalLength || milestoneLengths.length === 0) return;
    const pathEl = pathRef.current;
    if (!pathEl) return;

    let isRunning = true;

    const tick = () => {
      if (!isRunning) return;

      const diff = targetProgressRef.current - currentProgressRef.current;
      currentProgressRef.current += diff * 0.15;

      const progress = Math.max(0, Math.min(1, currentProgressRef.current));
      const currentDist = progress * totalLength;

      const pt = pathEl.getPointAtLength(currentDist);
      const pBehind = pathEl.getPointAtLength(Math.max(0, currentDist - 2.5));
      const pAhead  = pathEl.getPointAtLength(Math.min(totalLength, currentDist + 2.5));
      const dx = pAhead.x - pBehind.x;
      const dy = pAhead.y - pBehind.y;
      // Pointer points UP (0, -14), rotate by atan2 + 90deg
      const angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;

      if (pointerGroupRef.current) {
        pointerGroupRef.current.setAttribute(
          'transform',
          `translate(${pt.x}, ${pt.y}) rotate(${angle})`
        );
      }

      if (activePathRef.current) {
        const offset = Math.max(0, totalLength - currentDist);
        activePathRef.current.style.strokeDashoffset = `${offset}`;
      }

      // Check reveals at milestones
      const newReveals = milestoneLengths.map(mLen => currentDist >= mLen - 6);
      let revealsChanged = false;
      let activeIndex = -1;

      for (let i = 0; i < 7; i++) {
        if (newReveals[i] !== lastRevealsRef.current[i]) {
          revealsChanged = true;
          lastRevealsRef.current[i] = newReveals[i];
        }
        if (Math.abs(currentDist - milestoneLengths[i]) < 40) {
          activeIndex = i;
        }
      }

      if (revealsChanged && onMilestonesChange) {
        onMilestonesChange([...newReveals]);
      }

      setActivePulseIndex(activeIndex);

      rafIdRef.current = requestAnimationFrame(tick);
    };

    rafIdRef.current = requestAnimationFrame(tick);

    return () => {
      isRunning = false;
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [totalLength, milestoneLengths, onMilestonesChange]);

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      viewBox="0 0 1200 3800"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        {/* Luminous neon glow for travelling arrow */}
        <filter id="arrowNeonGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur1" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.2" result="blur2" />
          <feMerge>
            <feMergeNode in="blur1" />
            <feMergeNode in="blur2" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Active path gradient */}
        <linearGradient id="warmActiveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C2A477" stopOpacity="0.4" />
          <stop offset="60%" stopColor="#C2A477" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#C6E838" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* ── 1. Ghost Dashed Path (subtle warm charcoal dashed line matching Craft Lance) ── */}
      <path
        d={JOURNEY_PATH}
        stroke="#423D36"
        strokeWidth="1.3"
        strokeDasharray="6 10"
        fill="none"
      />

      {/* ── 2. Measuring Path ── */}
      <path
        ref={pathRef}
        d={JOURNEY_PATH}
        stroke="transparent"
        strokeWidth="2"
        fill="none"
      />

      {/* ── 3. Active Champagne-Gold Path Segment ── */}
      <path
        ref={activePathRef}
        d={JOURNEY_PATH}
        stroke="url(#warmActiveGrad)"
        strokeWidth="1.75"
        strokeDasharray={totalLength || 4000}
        style={{ strokeDashoffset: totalLength || 4000, willChange: 'stroke-dashoffset' }}
        fill="none"
        strokeLinecap="round"
      />

      {/* ── 4. Milestone Waypoint Markers (Craft Lance Radar Circle Style) ── */}
      {MILESTONES.map((m, i) => {
        const isPassed = lastRevealsRef.current[i];
        const isCurrentlyPulsing = activePulseIndex === i;

        return (
          <g key={m.id} transform={`translate(${m.x}, ${m.y})`}>
            {/* Outer radar ring */}
            <circle
              r="12"
              stroke={isPassed ? 'rgba(194,164,119,0.7)' : 'rgba(255,255,255,0.22)'}
              strokeWidth="1"
              fill={isPassed ? 'rgba(194,164,119,0.1)' : 'rgba(32,30,28,0.7)'}
              style={{ transition: 'all 0.4s ease' }}
            />
            {/* Pulse effect on arrival */}
            {isCurrentlyPulsing && (
              <circle
                r="18"
                stroke="#C6E838"
                strokeWidth="1.2"
                fill="none"
                opacity="0.8"
                className="animate-ping"
              />
            )}
            {/* Center target dot */}
            <circle
              r="2.5"
              fill={isPassed ? '#C6E838' : '#F5F1E9'}
              style={{ transition: 'fill 0.4s ease' }}
            />
          </g>
        );
      })}

      {/* ── 5. CRAFT LANCE SIGNATURE TRAVELLING CHEVRON ARROW ── */}
      <g
        ref={pointerGroupRef}
        id="travelling-arrow-pointer"
        transform="translate(600, 0) rotate(180)"
        style={{ willChange: 'transform' }}
      >
        {/* Soft neon trail aura */}
        <circle cx="0" cy="2" r="14" fill="#C6E838" opacity="0.16" />

        {/* Milestone arrival highlight */}
        {activePulseIndex >= 0 && (
          <circle
            cx="0"
            cy="0"
            r="22"
            stroke="#C6E838"
            strokeWidth="1"
            fill="none"
            opacity="0.75"
            className="animate-ping"
          />
        )}

        {/* Crisp Chevron Arrowhead with luminous neon-chartreuse glow */}
        <polygon
          points="0,-16 -8.5,8 0,3.5 8.5,8"
          fill="rgba(198, 232, 56, 0.45)"
          stroke="#C6E838"
          strokeWidth="1.8"
          strokeLinejoin="round"
          filter="url(#arrowNeonGlow)"
        />

        {/* Inner core needle for sharpness */}
        <polygon
          points="0,-13 -5,6 0,2.5 5,6"
          fill="#F5F1E9"
          opacity="0.9"
        />
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// MAIN SERVICES PAGE COMPONENT (WARM CHARCOAL LUXURY THEME)
// ─────────────────────────────────────────────────────────────
export default function Services() {
  const shouldReduceMotion = useReducedMotion();
  const sectionsRef = useRef(null);

  const [revealedServices, setRevealedServices] = useState([
    false, false, false, false, false, false, false,
  ]);

  const handleMilestonesChange = useCallback((newReveals) => {
    setRevealedServices(newReveals);
  }, []);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    if (!isTouch) {
      document.documentElement.style.cursor = 'none';
    }
    return () => {
      document.documentElement.style.cursor = '';
    };
  }, []);

  return (
    <div
      className="relative bg-[#292724] text-[#F5F1E9] overflow-x-hidden min-h-screen selection:bg-[#C2A477] selection:text-[#292724]"
      style={{ cursor: 'auto' }}
    >
      <LuxuryCursor />

      {/* ══════════════════════════════════════════════
          FLOATING PILL NAVBAR — WARM CHARCOAL LUXURY
          ══════════════════════════════════════════════ */}
      <header className="fixed top-3 sm:top-5 inset-x-0 z-50 flex justify-center px-2.5 sm:px-4 pointer-events-none">
        <nav
          className="pointer-events-auto flex items-center justify-between gap-1 sm:gap-2 bg-[#201E1C]/94 border border-[#443E38]/70 rounded-full px-3 sm:px-6 h-[46px] sm:h-[50px] shadow-[0_10px_35px_rgba(0,0,0,0.5)] backdrop-blur-md max-w-[96vw] sm:max-w-2xl"
          aria-label="Services page navigation"
        >
          {/* Official SRI SANA Interiors Logo Emblem */}
          <Link
            to="/"
            className="mr-1.5 sm:mr-5 flex items-center gap-1.5 sm:gap-2 shrink-0 group"
            aria-label="SRI SANA Interiors — Designing Dreams"
          >
            <div className="h-6 sm:h-7 w-auto aspect-[1024/659] rounded overflow-hidden border border-[#38BDF8]/40 shadow-sm bg-[#06102B]">
              <img
                src="/images/logo/sri-sana-logo.jpg"
                alt="SRI SANA Interiors"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[0.78rem] sm:text-[0.85rem] font-bold tracking-tight text-[#F5F1E9] group-hover:text-[#38BDF8] transition-colors duration-200">
                SRI SANA
              </span>
              <span className="text-[0.44rem] sm:text-[0.48rem] tracking-[0.14em] uppercase text-[#38BDF8] truncate max-w-[110px] xs:max-w-none">
                Interiors · Designing Dreams
              </span>
            </div>
          </Link>

          {/* Nav links */}
          {PILL_LINKS.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `hidden sm:block px-3 py-1.5 rounded-full text-[0.7rem] font-medium tracking-[0.06em] uppercase transition-all duration-200 ${
                  isActive
                    ? 'bg-[#C2A477]/15 text-[#C2A477]'
                    : 'text-[#DED4C5]/75 hover:text-[#F5F1E9]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          {/* CTA */}
          <Link
            to="/contact#book-consultation"
            className="ml-1 sm:ml-2.5 px-3 sm:px-4 py-1.5 rounded-full text-[0.64rem] sm:text-[0.68rem] font-semibold tracking-[0.08em] uppercase bg-[#C2A477] text-[#292724] hover:bg-[#D4B882] transition-colors duration-200 shadow-[0_3px_12px_rgba(194,164,119,0.3)] shrink-0"
          >
            Consult →
          </Link>
        </nav>
      </header>

      {/* ══════════════════════════════════════════════
          HERO SECTION — REFINED & COMPACT
          ══════════════════════════════════════════════ */}
      <section className="relative flex flex-col items-center justify-center text-center min-h-[60vh] lg:min-h-[64vh] overflow-hidden pt-28 pb-14 px-5">
        {/* Subtle radial warmth */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 50% at 50% 0%, rgba(194,164,119,0.12) 0%, transparent 65%)',
          }}
        />

        {/* Faint architectural texture */}
        <div
          className="absolute inset-0 opacity-[0.06] bg-cover bg-center grayscale pointer-events-none"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=60&auto=format&fit=crop)' }}
          aria-hidden="true"
        />

        <motion.div
          className="relative z-10 max-w-2xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Label */}
          <div className="inline-flex items-center gap-3 justify-center mb-5">
            <span className="w-8 h-px bg-[#C2A477]/60" />
            <span className="text-[0.68rem] tracking-[0.28em] uppercase font-semibold text-[#C2A477]">
              Our Services
            </span>
            <span className="w-8 h-px bg-[#C2A477]/60" />
          </div>

          {/* Heading — reduced to 42-48px */}
          <h1
            className="text-[2.2rem] sm:text-[2.6rem] lg:text-[2.9rem] font-bold text-[#F5F1E9] leading-[1.15] tracking-tight mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Designing Spaces.{' '}
            <span className="text-[#C2A477]">Defining Experiences.</span>
          </h1>

          {/* Description */}
          <p className="text-[#C4BBB0] text-[0.95rem] sm:text-base leading-relaxed max-w-lg mx-auto mb-8 font-light">
            A complete spectrum of interior and architectural services, thoughtfully designed to bring your vision to life.
          </p>

          {/* Scroll cue */}
          <motion.div
            className="inline-flex items-center gap-2 text-[0.65rem] tracking-[0.22em] uppercase text-[#C4BBB0]/75 border border-[#443E38]/80 bg-[#35312C]/40 rounded-full px-4 py-2 backdrop-blur-sm"
            animate={{ y: shouldReduceMotion ? 0 : [0, 3, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span>Scroll to explore</span>
            <span className="text-[#C2A477]">↓</span>
          </motion.div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════
          SEVEN COMPACT SERVICE SECTIONS + JOURNEY PATH
          ══════════════════════════════════════════════ */}
      <div
        ref={sectionsRef}
        className="relative"
        style={{ paddingBottom: '4.5rem' }}
      >
        {/* Compass needle indicator & compact journey path */}
        {!shouldReduceMotion && (
          <JourneyPath
            containerRef={sectionsRef}
            onMilestonesChange={handleMilestonesChange}
          />
        )}

        {/* Mobile vertical line */}
        <div
          className="lg:hidden absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#4A443E] to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Compact alternating sections */}
        <div className="space-y-[4rem] sm:space-y-[5rem] lg:space-y-[5.5rem] pt-6 sm:pt-10">
          {SERVICES_DATA.map((service, index) => (
            <ServiceSection
              key={service.id}
              service={service}
              index={index}
              isRevealed={revealedServices[index]}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════
          CLOSING CTA SECTION — WARM CHARCOAL
          ══════════════════════════════════════════════ */}
      <section
        className="relative bg-[#201E1C] border-t border-[#3A352F] py-20 sm:py-28 text-center overflow-hidden"
        aria-labelledby="cta-heading"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 55% 45% at 50% 100%, rgba(194,164,119,0.08) 0%, transparent 65%)',
          }}
        />

        <div className="relative z-10 max-w-xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="inline-flex items-center gap-3 justify-center mb-5">
              <span className="w-8 h-px bg-[#C2A477]/60" />
              <span className="text-[0.68rem] tracking-[0.28em] uppercase text-[#C2A477] font-semibold">
                Let's work together
              </span>
              <span className="w-8 h-px bg-[#C2A477]/60" />
            </div>

            <h2
              id="cta-heading"
              className="text-2xl sm:text-3xl lg:text-[2.6rem] font-bold text-[#F5F1E9] leading-tight mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Let's Create Something Exceptional.
            </h2>

            <p className="text-[#C4BBB0] text-[0.95rem] leading-relaxed mb-8 font-light">
              Tell us about your space and let's begin shaping your vision.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/contact#book-consultation"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#C2A477] text-[#292724] text-[0.74rem] font-bold tracking-[0.12em] uppercase hover:bg-[#D4B882] transition-all duration-200 shadow-[0_8px_22px_rgba(194,164,119,0.25)]"
              >
                CONTACT US <span>→</span>
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#443E38] text-[#DED4C5] hover:border-[#C2A477] hover:text-[#C2A477] text-[0.74rem] font-medium tracking-wider uppercase transition-colors duration-200"
              >
                Our Projects
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
