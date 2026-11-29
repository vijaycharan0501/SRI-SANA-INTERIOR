import React, { useRef, useEffect, memo } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from '@hooks/useTranslation';
import { PLACEHOLDER_IMAGES, BRAND } from '@constants/brand';

/**
 * Isolated, memoized Video Background component.
 * Uses: /videos/luxury-villa-banner-web.mp4 (Full HD 1080p60 encoded from 4K master)
 * - Single stable HTML5 video element.
 * - Native autoplay, muted, loop, playsInline, preload="auto".
 * - 100% natural brightness: zero black overlays or CSS filters on video.
 */
const LuxuryVideoBackground = memo(function LuxuryVideoBackground() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        const startOnInteraction = () => {
          if (videoRef.current) {
            videoRef.current.play().catch(() => {});
          }
          window.removeEventListener('click', startOnInteraction);
          window.removeEventListener('touchstart', startOnInteraction);
        };
        window.addEventListener('click', startOnInteraction, { once: true });
        window.addEventListener('touchstart', startOnInteraction, { once: true });
      });
    }

    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && videoRef.current && videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src="/videos/luxury-villa-banner-web.mp4"
      poster={PLACEHOLDER_IMAGES.hero1}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      onCanPlay={() => {
        if (videoRef.current && videoRef.current.paused) {
          videoRef.current.play().catch(() => {});
        }
      }}
      className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        opacity: 1,
        filter: 'none',
        backgroundColor: 'transparent',
      }}
    />
  );
});

export default function HeroSection() {
  const { isTelugu } = useTranslation();
  const navigate = useNavigate();

  const handleConsultationClick = (e) => {
    e.preventDefault();
    const el = document.getElementById('book-consultation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/contact#book-consultation');
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.75,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <section
      className="relative min-h-[100svh] sm:min-h-[660px] h-screen w-full overflow-hidden select-none bg-transparent"
      aria-label="Hero — Sri Sana Modular Interior Designers"
    >
      {/* ── 1. SINGLE UNFILTERED 1080P VILLA WALKTHROUGH VIDEO ── */}
      <LuxuryVideoBackground />

      {/* ── 2. TOP ARCHITECTURAL SCRIM: High-contrast readability for logo & nav links ── */}
      <div
        className="absolute top-0 inset-x-0 h-52 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.52) 50%, rgba(0,0,0,0.18) 78%, rgba(0,0,0,0) 100%)',
        }}
      />

      {/* ── 3. SUBTLE CINEMATIC AMBIENT AURA (Electric Cyan & Champagne Gold depth) ── */}
      <div
        className="absolute -bottom-24 -left-24 w-[600px] h-[600px] rounded-full pointer-events-none z-10 opacity-35 blur-[120px]"
        style={{
          background: 'radial-gradient(circle, rgba(0,210,255,0.22) 0%, rgba(197,164,109,0.18) 45%, transparent 75%)',
        }}
      />

      {/* ── 4. TYPOGRAPHY READABILITY GRADIENT: Localized strictly at lower-left ── */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 20% 85%, rgba(6,16,43,0.72) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0) 80%)',
        }}
      />

      {/* ── 5. HERO CONTENT & ACTIONS ── */}
      <div className="relative z-20 container-luxury h-full flex flex-col justify-end pb-12 sm:pb-16 lg:pb-24 pt-20 sm:pt-0 pointer-events-none">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl pointer-events-auto"
        >
          {/* Eyebrow with Brand Monogram Accent */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
            <div className="h-6 sm:h-7 w-auto aspect-[1024/659] rounded overflow-hidden border border-[#C7A45D]/70 shadow-[0_0_12px_rgba(199,164,93,0.35)] bg-[#252B35] shrink-0">
              <img
                src={BRAND.logo || '/images/logo/sri-sana-logo.jpg'}
                alt="SRI SANA Interiors"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="w-5 sm:w-6 h-px bg-gradient-to-r from-[#C7A45D] to-white/60" />
            <p
              className="text-[0.62rem] sm:text-[0.72rem] font-semibold tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[#EDE3D3] flex items-center gap-1.5 sm:gap-2"
              style={{ textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7A45D] animate-pulse" />
              <span>
                {isTelugu
                  ? 'SRI SANA INTERIORS · డిజైనింగ్ డ్రీమ్స్ · హైదరాబాద్'
                  : 'SRI SANA Interiors · Designing Dreams · Hyderabad'}
              </span>
            </p>
          </motion.div>

          {/* Main Heading with Staggered Visual Flow */}
          <motion.h1
            variants={itemVariants}
            className="font-serif text-[2.35rem] xs:text-4xl sm:text-5xl lg:text-[4.2rem] xl:text-[4.75rem] font-semibold text-white leading-[1.1] sm:leading-[1.06] tracking-tight mb-4 sm:mb-5"
            style={{
              fontFamily: isTelugu ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif",
              textShadow: '0 3px 16px rgba(0,0,0,0.95), 0 1px 4px rgba(0,0,0,0.85)',
            }}
          >
            {isTelugu
              ? 'మీ జీవనశైలి చుట్టూ రూపొందించిన విశిష్ట ప్రదేశాలు.'
              : 'Spaces Designed Around Your Life.'}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className={`text-white/95 text-sm sm:text-lg lg:text-[1.18rem] leading-relaxed max-w-2xl mb-7 sm:mb-8 font-normal ${
              isTelugu ? 'font-telugu' : ''
            }`}
            style={{ textShadow: '0 2px 10px rgba(0,0,0,0.9)' }}
          >
            {isTelugu
              ? 'ఆలోచనాత్మక ఇంటీరియర్ డిజైన్, ఎంపిక చేసిన నాణ్యమైన మెటీరియల్స్ మరియు అత్యంత శ్రద్ధతో పూర్తి చేసిన ప్రదేశాలు — శ్రీ సానా ఇంటీరియర్స్.'
              : 'Thoughtfully designed interiors, considered materials and carefully executed spaces by SRI SANA Interiors.'}
          </motion.p>

          {/* Trust Credentials Strip */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-2.5 sm:gap-4 mb-7 text-xs text-white/90"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#252B35]/80 border border-white/20 rounded-full backdrop-blur-xs">
              <span className="text-[#C7A45D]">★</span>
              <span className="font-semibold text-white">4.8</span>
              <span className="text-white/70">(102 Google Reviews)</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#252B35]/80 border border-white/20 rounded-full backdrop-blur-xs">
              <span className="text-[#C7A45D]">✓</span>
              <span>100% Turn-key Execution</span>
            </div>
            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 bg-[#252B35]/80 border border-white/20 rounded-full backdrop-blur-xs">
              <span className="text-[#C7A45D]">📍</span>
              <span>Pragathi Nagar, Hyderabad</span>
            </div>
          </motion.div>

          {/* Interactive CTA Buttons with Modern Heritage Luxury styling */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <a
              href="#book-consultation"
              onClick={handleConsultationClick}
              className="relative group inline-flex items-center justify-center gap-3 bg-[#C7A45D] hover:bg-[#A98260] text-[#252B35] hover:text-white text-[0.72rem] sm:text-[0.75rem] font-bold tracking-[0.14em] sm:tracking-[0.16em] uppercase px-6 sm:px-8 py-3.5 sm:py-4 overflow-hidden transition-all duration-300 shadow-[0_8px_25px_rgba(199,164,93,0.35)] hover:shadow-[0_12px_30px_rgba(199,164,93,0.55)] hover:-translate-y-0.5 text-center cursor-pointer"
            >
              <span className="relative z-10">
                {isTelugu ? 'ప్రాజెక్ట్ చర్చించండి' : 'Discuss Your Project'}
              </span>
              <svg
                className="w-4 h-4 relative z-10 transform group-hover:translate-x-1.5 transition-transform duration-300"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
            </a>

            <a
              href="#featured-projects"
              onClick={(e) => {
                const el = document.getElementById('featured-projects');
                if (el) {
                  e.preventDefault();
                  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="relative group inline-flex items-center justify-center gap-2.5 bg-[#252B35]/75 hover:bg-[#252B35] border border-white/60 hover:border-[#C7A45D] text-white text-[0.72rem] sm:text-[0.75rem] font-semibold tracking-[0.14em] sm:tracking-[0.16em] uppercase px-6 sm:px-8 py-3.5 sm:py-4 backdrop-blur-md transition-all duration-300 shadow-[0_8px_25px_rgba(0,0,0,0.4)] hover:shadow-[0_8px_25px_rgba(199,164,93,0.25)] hover:-translate-y-0.5 text-center cursor-pointer"
            >
              <span>{isTelugu ? 'మా పనులను అన్వేషించండి' : 'Explore Our Work'}</span>
              <span className="text-xs text-[#C7A45D] group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
          </motion.div>
        </motion.div>

        {/* ── REFINED ARCHITECTURAL SCROLL CUE ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="hidden lg:flex flex-col items-center gap-2 self-end -mt-12 pointer-events-auto cursor-pointer group"
          onClick={() => {
            window.scrollTo({ top: window.innerHeight * 0.9, behavior: 'smooth' });
          }}
        >
          <span
            className="text-[0.62rem] text-white/80 group-hover:text-[#C5A46D] tracking-[0.25em] uppercase font-medium transition-colors"
            style={{ textShadow: '0 2px 6px rgba(0,0,0,0.9)' }}
          >
            {isTelugu ? 'క్రిందికి స్క్రోల్ చేయండి' : 'Scroll Down'}
          </span>
          {/* Animated mouse scroll container */}
          <div className="w-5 h-8 rounded-full border border-white/40 group-hover:border-[#C5A46D] flex items-start justify-center p-1 transition-colors">
            <motion.div
              className="w-1 h-2 rounded-full bg-[#00D2FF]"
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
