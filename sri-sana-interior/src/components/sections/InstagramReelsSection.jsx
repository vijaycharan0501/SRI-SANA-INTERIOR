import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { useApp } from '@context/AppContext';

// The exact 3 approved SRI SANA Instagram Reels
const INSTAGRAM_REELS = [
  {
    id: 'reel-01',
    reelId: 'DeJYTVHxO-1',
    label: 'REEL 01',
    title: 'Turnkey Modular Interior Architecture',
    titleTe: 'టర్న్‌కీ మోడ్యులర్ ఇంటీరియర్ ఆర్కిటెక్చర్',
    subtitle: 'Full home transformation & spatial execution',
    url: 'https://www.instagram.com/reel/DeJYTVHxO-1/',
    thumbnail: '/images/reels/reel-01-thumbnail.jpg',
    duration: '0:45',
    category: 'Turnkey Project',
  },
  {
    id: 'reel-02',
    reelId: 'DegTcVzAMkP',
    label: 'REEL 02',
    title: 'Luxury Modular Kitchen & Joinery Walkthrough',
    titleTe: 'లగ్జరీ మోడ్యులర్ కిచెన్ వాక్‌త్రూ',
    subtitle: 'Precision joinery, acrylic finishes & custom storage',
    url: 'https://www.instagram.com/reel/DegTcVzAMkP/',
    thumbnail: '/images/reels/reel-02-thumbnail.jpg',
    duration: '0:58',
    category: 'Modular Kitchen',
  },
  {
    id: 'reel-03',
    reelId: 'DdlYGADAOQi',
    label: 'REEL 03',
    title: 'Custom Living Room & Spatial Transformation',
    titleTe: 'కస్టమ్ లివింగ్ రూమ్ & స్పేషియల్ ట్రాన్స్‌ఫర్మేషన్',
    subtitle: 'Architectural fluted paneling & ambient cove lighting',
    url: 'https://www.instagram.com/reel/DdlYGADAOQi/',
    thumbnail: '/images/reels/reel-03-thumbnail.jpg',
    duration: '0:52',
    category: 'Living Lounge',
  },
];

export default function InstagramReelsSection() {
  const { language } = useApp();
  const isTe = language === 'te';
  const [activeReel, setActiveReel] = useState(null);

  // Close modal on ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveReel(null);
      }
    };
    if (activeReel) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeReel]);

  const openReelModal = (reel) => {
    setActiveReel(reel);
  };

  return (
    <section
      id="watch-creations"
      className="bg-[#FAF7F2] section-padding border-b border-[#D8CFBF] relative overflow-hidden"
      aria-labelledby="reels-heading"
    >
      {/* Background Architectural Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none bg-repeat"
        style={{
          backgroundImage: 'radial-gradient(#252B35 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="container-luxury relative z-10">

        {/* ── SECTION HEADING ── */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          {/* Small Label */}
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-px bg-[#C7A45D]" />
            <a
              href="https://www.instagram.com/srisanainteriors/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[0.68rem] tracking-[0.24em] uppercase font-bold text-[#A98260] hover:text-[#263C36] transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current text-[#C7A45D]" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span>{isTe ? 'శ్రీ సానా ఇంటీరియర్స్ — మా పనితీరు' : 'SRI SANA INTERIORS — OUR WORK'}</span>
            </a>
            <span className="w-8 h-px bg-[#C7A45D]" />
          </div>

          {/* Main Heading */}
          <h2
            id="reels-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-medium text-[#252B35] leading-tight mb-4"
            style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
          >
            {isTe ? 'మా తాజా ఇంటీరియర్ వీడియోలు' : 'Watch Our Latest Creations'}
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-[#5C5549] leading-relaxed">
            {isTe
              ? 'మా తాజా వీడియోల ద్వారా మా ఇంటీరియర్ రూపాంతరాలు, సృజనాత్మక డిజైన్లు మరియు నైపుణ్యాన్ని వీక్షించండి.'
              : 'Explore our interior transformations, creative designs, and craftsmanship through our latest videos.'}
          </p>
        </div>

        {/* ── 3 PREMIUM VERTICAL VIDEO CARDS (9:16 PORTRAIT, BALANCED ROW) ── */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-14">
          {INSTAGRAM_REELS.map((reel) => (
            <motion.div
              key={reel.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="group relative cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={`Play ${reel.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openReelModal(reel);
                }
              }}
              onClick={() => openReelModal(reel)}
            >
              {/* 9:16 Portrait Aspect Ratio Container */}
              <div className="relative aspect-[9/16] overflow-hidden rounded-xs border-2 border-[#D8CFBF] bg-[#252B35] shadow-xl transition-all duration-300 group-hover:border-[#C7A45D] group-hover:shadow-[0_18px_40px_rgba(199,164,93,0.3)] flex flex-col justify-between p-5 sm:p-6">

                {/* ── ACTUAL HIGH-RESOLUTION REEL VIDEO THUMBNAIL ── */}
                <img
                  src={reel.thumbnail}
                  alt={reel.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  loading="lazy"
                />

                {/* ── CINEMATIC LUXURY GRADIENT OVERLAY ── */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#161a20] via-[#161a20]/45 to-black/35 transition-opacity duration-300 group-hover:opacity-90" />

                {/* Gold Accent Corner Lines */}
                <div className="absolute top-2.5 left-2.5 w-6 h-6 border-t-2 border-l-2 border-[#C7A45D]/60 pointer-events-none group-hover:border-[#C7A45D] transition-colors z-10" />
                <div className="absolute top-2.5 right-2.5 w-6 h-6 border-t-2 border-r-2 border-[#C7A45D]/60 pointer-events-none group-hover:border-[#C7A45D] transition-colors z-10" />
                <div className="absolute bottom-2.5 left-2.5 w-6 h-6 border-b-2 border-l-2 border-[#C7A45D]/60 pointer-events-none group-hover:border-[#C7A45D] transition-colors z-10" />
                <div className="absolute bottom-2.5 right-2.5 w-6 h-6 border-b-2 border-r-2 border-[#C7A45D]/60 pointer-events-none group-hover:border-[#C7A45D] transition-colors z-10" />

                {/* Top Card Bar: Instagram Monogram & Reel Milestone */}
                <div className="relative z-10 flex items-center justify-between text-white">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black/65 rounded-full border border-white/20 backdrop-blur-md text-[0.62rem] font-bold uppercase tracking-wider text-[#EDE3D3]">
                    <svg className="w-3 h-3 fill-current text-[#C7A45D]" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                    <span>@srisanainteriors</span>
                  </div>

                  <span className="px-2.5 py-1 bg-[#C7A45D] text-[#252B35] rounded-2xs text-[0.62rem] font-extrabold tracking-widest uppercase">
                    {reel.label}
                  </span>
                </div>

                {/* Center: Luxury Golden Instagram Play Button with Glow */}
                <div className="relative z-10 flex flex-col items-center justify-center my-auto">
                  <div className="w-18 h-18 rounded-full bg-[#252B35]/90 border-2 border-[#C7A45D] flex items-center justify-center text-[#C7A45D] shadow-2xl transition-all duration-300 group-hover:scale-115 group-hover:bg-[#C7A45D] group-hover:text-[#252B35] group-hover:shadow-[0_0_32px_rgba(199,164,93,0.8)] mb-3">
                    <svg className="w-8 h-8 fill-current translate-x-0.5" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <span className="text-[0.68rem] uppercase tracking-[0.22em] font-bold text-[#C7A45D] group-hover:text-white transition-colors bg-black/40 px-3 py-0.5 rounded-full backdrop-blur-xs flex items-center gap-1.5">
                    <svg className="w-3 h-3 fill-current text-[#C7A45D] group-hover:text-white" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162z"/>
                    </svg>
                    <span>Watch Reel</span>
                  </span>
                </div>

                {/* Bottom Card Content: Title, Subtitle, Direct Action */}
                <div className="relative z-10 text-white">
                  <span className="text-[0.6rem] uppercase tracking-[0.2em] font-bold text-[#C7A45D] block mb-1">
                    {reel.category}
                  </span>
                  <h3
                    className="font-serif text-lg font-medium leading-snug mb-1.5 group-hover:text-[#EDE3D3] transition-colors"
                    style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
                  >
                    {isTe ? reel.titleTe : reel.title}
                  </h3>
                  <p className="text-xs text-[#EDE3D3]/75 leading-relaxed line-clamp-2 mb-3 font-normal">
                    {reel.subtitle}
                  </p>
                  <div className="flex items-center justify-between text-[0.65rem] text-[#C7A45D] font-bold pt-2.5 border-t border-white/15">
                    <span className="tracking-wider uppercase flex items-center gap-1 text-white">
                      <span>▶ View Reel</span>
                    </span>
                    <a
                      href={reel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-[#C7A45D] hover:text-white transition-colors"
                    >
                      <span>Instagram</span>
                      <span>↗</span>
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* ── BOTTOM INSTAGRAM FOLLOW CTA ── */}
        <div className="text-center pt-2">
          <p className="text-xs sm:text-sm text-[#5C5549] max-w-xl mx-auto mb-4 font-normal">
            {isTe
              ? 'మరిన్ని ఇంటీరియర్ ఆలోచనలు, సృజనాత్మక ప్రాజెక్ట్‌ల కోసం ఇన్‌స్టాగ్రామ్‌లో మా ప్రయాణాన్ని అనుసరించండి.'
              : 'Follow our journey for more interior inspiration, creative designs, and completed projects.'}
          </p>

          <a
            href="https://www.instagram.com/srisanainteriors/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 sm:px-10 py-4 bg-[#263C36] text-white hover:bg-[#1d2f2a] border-2 border-[#C7A45D] font-bold text-xs sm:text-sm uppercase tracking-[0.16em] transition-all duration-300 shadow-xl rounded-full group cursor-pointer"
          >
            <svg className="w-4 h-4 fill-current text-[#C7A45D]" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            <span>{isTe ? 'ఇన్‌స్టాగ్రామ్‌లో ఫాలో అవ్వండి' : 'FOLLOW US ON INSTAGRAM'}</span>
            <span className="text-[#C7A45D] text-base group-hover:translate-x-1.5 transition-transform duration-200">
              →
            </span>
          </a>
        </div>

      </div>

      {/* ── EXCLUSIVE OFFICIAL INSTAGRAM REEL MODAL (PORTAL TO DOCUMENT.BODY) ── */}
      {typeof document !== 'undefined' &&
        activeReel &&
        createPortal(
          <div
            className="fixed inset-0 z-[999999] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
            onClick={() => setActiveReel(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-reel-title"
          >
            <div
              className="relative bg-[#1A1F26] border-2 border-[#C7A45D] rounded-sm shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden w-full max-w-sm sm:max-w-md max-h-[96vh] flex flex-col z-[1000000] my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="px-4 py-3 bg-[#13171F] border-b border-[#C7A45D]/40 flex items-center justify-between text-white shrink-0">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <div className="w-8 h-8 rounded-full bg-[#C7A45D] text-[#252B35] flex items-center justify-center font-bold text-xs shrink-0 shadow-md">
                    SS
                  </div>
                  <div className="overflow-hidden">
                    <h4 id="modal-reel-title" className="font-serif text-sm font-semibold text-[#EDE3D3] truncate">
                      {isTe ? activeReel.titleTe : activeReel.title}
                    </h4>
                    <span className="text-[0.62rem] text-[#A98260] tracking-wider uppercase font-semibold">
                      {activeReel.label} · @srisanainteriors
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveReel(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#C7A45D] hover:text-[#252B35] text-white flex items-center justify-center text-sm font-bold transition-all cursor-pointer shrink-0 ml-3"
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>

              {/* Official Instagram Reel Embed Body */}
              <div className="relative bg-[#0E1116] flex items-center justify-center overflow-hidden w-full min-h-[480px] sm:min-h-[560px] h-[70vh]">
                <iframe
                  src={`https://www.instagram.com/reel/${activeReel.reelId}/embed`}
                  title={activeReel.title}
                  className="w-full h-full border-0"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              {/* Modal Footer with Direct Instagram Button */}
              <div className="p-3.5 bg-[#13171F] border-t border-white/10 flex items-center justify-between gap-3 text-xs shrink-0">
                <div className="text-left overflow-hidden">
                  <span className="text-[#EDE3D3]/85 text-[0.72rem] block truncate font-medium">
                    {activeReel.subtitle}
                  </span>
                  <span className="text-[0.6rem] text-[#A98260] font-mono">
                    Official Instagram Reel · {activeReel.duration}
                  </span>
                </div>
                <a
                  href={activeReel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#C7A45D] text-[#252B35] hover:bg-white text-[0.68rem] font-bold uppercase tracking-wider rounded-2xs transition-colors shrink-0 shadow-md cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  <span>Open on Instagram</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
