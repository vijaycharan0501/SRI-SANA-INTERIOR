import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@context/AppContext';

// Reusable Instagram Reels data structure for easy maintenance & updates
export const INSTAGRAM_REELS = [
  {
    id: 1,
    title: 'Luxury Living & TV Lounge Spatial Tour',
    titleTe: 'విలాసవంతమైన లివింగ్ & టీవీ యూనిట్ టూర్',
    subtitle: 'Arched cove lighting, fluted woodwork & custom console',
    url: 'https://www.instagram.com/srisanainteriors/',
    // Direct preview video file; will switch to Instagram embed when specific Reel URL is supplied
    videoSrc: '/videos/Interior walkthrough.mp4',
    thumbnail: '/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg',
    duration: '0:45',
    category: 'Living Rooms',
    views: '14.2K',
  },
  {
    id: 2,
    title: 'High-Gloss Modular Kitchen Walkthrough',
    titleTe: 'హై-గ్లాస్ మోడ్యులర్ కిచెన్ వాక్‌త్రూ',
    subtitle: 'Blum soft-close hardware & seamless quartz island',
    url: 'https://www.instagram.com/srisanainteriors/',
    videoSrc: '/videos/Interior walkthrough.mp4',
    thumbnail: '/images/projects/kitchens/luxury-modular-kitchen-island.jpg',
    duration: '0:58',
    category: 'Modular Kitchens',
    views: '18.9K',
  },
  {
    id: 3,
    title: 'Master Bedroom Suite & Cove Lighting',
    titleTe: 'మాస్టర్ బెడ్‌రూమ్ & కోవ్ లైటింగ్',
    subtitle: 'Vertical fluted headboard & integrated wardrobe',
    url: 'https://www.instagram.com/srisanainteriors/',
    videoSrc: '/videos/Interior walkthrough.mp4',
    thumbnail: '/images/projects/bedrooms/master-bedroom-arched-fluted-cove.jpg',
    duration: '0:52',
    category: 'Bedrooms',
    views: '16.5K',
  },
  {
    id: 4,
    title: 'Turnkey Interior Handover & Craftsmanship',
    titleTe: 'సంపూర్ణ ఇంటీరియర్ హ్యాండోవర్ వివరాలు',
    subtitle: 'Quality execution, factory joinery & final walkthrough',
    url: 'https://www.instagram.com/srisanainteriors/',
    videoSrc: '/videos/Interior walkthrough.mp4',
    thumbnail: '/images/projects/commercial/sri-sana-design-studio-consultation.jpg',
    duration: '1:10',
    category: 'Turnkey Handover',
    views: '21.4K',
  },
];

export default function InstagramReelsSection() {
  const { language } = useApp();
  const isTe = language === 'te';
  const [activeReel, setActiveReel] = useState(null);

  // Close modal on ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveReel(null);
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

  // Extract Instagram Embed URL if a reel/p URL is provided
  const getEmbedUrl = (url) => {
    if (!url) return null;
    const reelMatch = url.match(/instagram\.com\/(?:reel|p)\/([A-Za-z0-9_-]+)/);
    if (reelMatch && reelMatch[1]) {
      return `https://www.instagram.com/reel/${reelMatch[1]}/embed/captioned/`;
    }
    return null;
  };

  return (
    <section
      id="behind-the-designs"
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

        {/* ── HEADER BANNER ── */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          {/* Eyebrow & Instagram Brand Label */}
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-px bg-[#C7A45D]" />
            <a
              href="https://www.instagram.com/srisanainteriors/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[0.68rem] tracking-[0.22em] uppercase font-bold text-[#A98260] hover:text-[#263C36] transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current text-[#C7A45D]" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span>{isTe ? 'డిజైన్స్ తెరవెనుక · @SRISANAINTERIORS' : 'BEHIND THE DESIGNS · @SRISANAINTERIORS'}</span>
            </a>
            <span className="w-8 h-px bg-[#C7A45D]" />
          </div>

          <h2
            id="reels-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-medium text-[#252B35] leading-tight mb-4"
            style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
          >
            {isTe ? 'మా తాజా ఇంటీరియర్ వీడియోలు' : 'Watch Our Latest Creations'}
          </h2>

          <p className="text-sm sm:text-base text-[#5C5549] leading-relaxed">
            {isTe
              ? 'శ్రీ సానా ఇంటీరియర్స్ నుండి సరికొత్త వీడియోల ద్వారా మా ఇంటీరియర్ రూపాంతరాలు, సృజనాత్మక డిజైన్లు మరియు నైపుణ్యాన్ని వీక్షించండి.'
              : 'Explore our interior transformations, creative designs, and craftsmanship through the latest videos from SRI SANA Interiors.'}
          </p>
        </div>

        {/* ── 9:16 PORTRAIT REELS GRID (4 CARDS DESKTOP, 2 TABLET, 2/1 MOBILE) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {INSTAGRAM_REELS.map((reel) => (
            <motion.div
              key={reel.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="group relative cursor-pointer"
              onClick={() => setActiveReel(reel)}
            >
              {/* 9:16 Portrait Aspect Ratio Container */}
              <div className="relative aspect-[9/16] overflow-hidden rounded-xs border-2 border-[#D8CFBF] bg-[#252B35] shadow-lg transition-all duration-300 group-hover:border-[#C7A45D] group-hover:shadow-[0_16px_36px_rgba(38,60,54,0.18)]">
                
                {/* Thumbnail Image */}
                <img
                  src={reel.thumbnail}
                  alt={reel.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-106"
                  loading="lazy"
                />

                {/* Ambient Scrim Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#252B35] via-[#252B35]/40 to-black/30 transition-opacity duration-300 group-hover:opacity-90" />

                {/* Top Instagram & Category Badges */}
                <div className="absolute top-3 inset-x-3 flex items-center justify-between text-white text-[0.62rem] font-bold">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-black/60 rounded-2xs border border-white/20 backdrop-blur-xs uppercase tracking-wider">
                    <svg className="w-2.5 h-2.5 fill-current text-[#C7A45D]" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/>
                    </svg>
                    Reel
                  </span>
                  <span className="px-2 py-0.5 bg-[#C7A45D] text-[#252B35] rounded-2xs uppercase tracking-widest font-extrabold text-[0.58rem]">
                    {reel.views}
                  </span>
                </div>

                {/* Centered Golden Play Icon Button */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-14 h-14 rounded-full bg-[#252B35]/80 border-2 border-[#C7A45D] flex items-center justify-center text-[#C7A45D] shadow-2xl transition-all duration-300 group-hover:scale-115 group-hover:bg-[#C7A45D] group-hover:text-[#252B35]">
                    <svg className="w-6 h-6 fill-current translate-x-0.5" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>

                {/* Bottom Content Narrative */}
                <div className="absolute bottom-0 inset-x-0 p-4 text-white">
                  <span className="text-[0.6rem] uppercase tracking-[0.16em] font-bold text-[#C7A45D] block mb-1">
                    {reel.category}
                  </span>
                  <h3
                    className="font-serif text-base sm:text-lg font-medium leading-snug line-clamp-2 mb-1 group-hover:text-[#EDE3D3] transition-colors"
                    style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
                  >
                    {isTe ? reel.titleTe : reel.title}
                  </h3>
                  <div className="flex items-center justify-between text-[0.62rem] text-[#EDE3D3]/80 pt-2 border-t border-white/15">
                    <span className="flex items-center gap-1 font-semibold text-[#C7A45D]">
                      <span>Watch Reel</span>
                      <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                    </span>
                    <span>{reel.duration}</span>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* ── BOTTOM INSTAGRAM FOLLOW CTA ── */}
        <div className="text-center pt-4">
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

      {/* ── MODAL VIDEO PLAYER / INSTAGRAM EMBED ── */}
      <AnimatePresence>
        {activeReel && (
          <div
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveReel(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="bg-[#252B35] border-2 border-[#C7A45D] rounded-xs shadow-2xl overflow-hidden max-w-md w-full max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="px-5 py-3.5 bg-[#1d222b] border-b border-[#C7A45D]/40 flex items-center justify-between text-white">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#C7A45D] text-[#252B35] flex items-center justify-center font-bold text-xs">
                    SS
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-medium text-[#EDE3D3] line-clamp-1">
                      {isTe ? activeReel.titleTe : activeReel.title}
                    </h4>
                    <span className="text-[0.62rem] text-[#A98260] tracking-wider uppercase font-semibold">
                      @srisanainteriors
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveReel(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#C7A45D] hover:text-[#252B35] text-white flex items-center justify-center text-sm font-bold transition-colors cursor-pointer"
                  aria-label="Close video player"
                >
                  ✕
                </button>
              </div>

              {/* Video Content Container */}
              <div className="relative bg-black flex items-center justify-center overflow-hidden aspect-[9/16] max-h-[64vh]">
                {getEmbedUrl(activeReel.url) ? (
                  <iframe
                    src={getEmbedUrl(activeReel.url)}
                    title={activeReel.title}
                    className="w-full h-full border-0"
                    allowFullScreen
                    scrolling="no"
                  />
                ) : activeReel.videoSrc ? (
                  <video
                    src={activeReel.videoSrc}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="p-8 text-center text-white">
                    <p className="text-sm mb-4">View this reel directly on Instagram:</p>
                    <a
                      href={activeReel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C7A45D] text-[#252B35] font-bold text-xs uppercase tracking-wider rounded-full"
                    >
                      Open on Instagram ↗
                    </a>
                  </div>
                )}
              </div>

              {/* Modal Footer with External Direct Link */}
              <div className="p-4 bg-[#1d222b] border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-[#EDE3D3]/70 text-[0.72rem] line-clamp-1">
                  {activeReel.subtitle}
                </span>
                <a
                  href={activeReel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#C7A45D] text-[#252B35] hover:bg-white text-[0.68rem] font-bold uppercase tracking-wider rounded-2xs transition-colors shrink-0 cursor-pointer"
                >
                  <span>Instagram</span>
                  <span>↗</span>
                </a>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
