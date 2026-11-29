import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND } from '@constants/brand';

export default function BrandIntroSplash({ onComplete }) {
  const [isVisible, setIsVisible] = useState(() => {
    // Only show once per session unless explicitly triggered
    try {
      return !sessionStorage.getItem('sri_sana_intro_seen');
    } catch {
      return true;
    }
  });

  const handleDismiss = () => {
    try {
      sessionStorage.setItem('sri_sana_intro_seen', 'true');
    } catch {}
    setIsVisible(false);
    if (onComplete) onComplete();
  };

  useEffect(() => {
    if (!isVisible) return;

    // Automatic smooth transition after 2 seconds
    const timer = setTimeout(() => {
      handleDismiss();
    }, 2100);

    return () => clearTimeout(timer);
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            filter: 'blur(8px)',
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#03091E] text-white overflow-hidden select-none"
          onClick={handleDismiss}
          role="complementary"
          aria-label="Sri Sana Interiors Brand Introduction"
        >
          {/* Subtle celestial particle aura echoing the official logo background */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 40%, rgba(29, 78, 216, 0.28) 0%, rgba(0, 210, 255, 0.12) 35%, rgba(3, 9, 30, 0.98) 75%)',
            }}
          />

          {/* Top light beam projection */}
          <div
            className="absolute -top-32 inset-x-0 h-96 pointer-events-none opacity-40 blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse 60% 80% at 50% 0%, rgba(56, 189, 248, 0.45), transparent 70%)',
            }}
          />

          {/* Skip Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDismiss();
            }}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 px-3.5 sm:px-4 py-1.5 sm:py-2 text-[0.6rem] sm:text-[0.65rem] font-semibold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#38BDF8]/80 hover:text-white border border-[#38BDF8]/30 hover:border-[#00D2FF] rounded-full backdrop-blur-md transition-all duration-300 hover:scale-105"
            aria-label="Skip introductory animation"
          >
            Skip Intro ✕
          </button>

          {/* Central Branded Content */}
          <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6 max-w-xl">
            {/* Logo Emblem Container with Luminous Framing */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative p-1 rounded-xl mb-5 sm:mb-6 group cursor-pointer"
            >
              {/* Animated outer aura glow */}
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-[#00D2FF]/30 via-[#1D4ED8]/25 to-[#C5A46D]/30 blur-lg animate-pulse" />

              {/* Exact official logo image */}
              <div className="relative rounded-lg overflow-hidden border border-[#38BDF8]/50 shadow-[0_12px_45px_rgba(0,0,0,0.85)] bg-[#03091E]">
                <img
                  src={BRAND.logo || '/images/logo/sri-sana-logo.jpg'}
                  alt="SRI SANA Interiors — Designing Dreams"
                  className="w-60 max-w-[80vw] sm:w-84 md:w-96 h-auto object-contain"
                />

                {/* Shimmer sweep effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut', delay: 0.4 }}
                />
              </div>
            </motion.div>

            {/* Architectural Sub-tagline & Status */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: 'easeOut' }}
              className="flex flex-col items-center gap-2"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-gradient-to-r from-transparent via-[#C5A46D] to-transparent" />
                <span className="text-[0.68rem] tracking-[0.28em] uppercase text-[#C5A46D] font-medium font-mono">
                  ARCHITECTURAL EXCELLENCE
                </span>
                <span className="w-8 h-px bg-gradient-to-r from-transparent via-[#C5A46D] to-transparent" />
              </div>

              <p className="text-white/80 text-xs sm:text-sm tracking-wide font-light">
                Hyderabad's Premier Modular Interior Studio
              </p>
            </motion.div>

            {/* Subtle Progress Bar */}
            <div className="w-36 h-[2px] bg-white/10 rounded-full mt-7 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#00D2FF] via-[#1D4ED8] to-[#C5A46D]"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.0, ease: 'linear' }}
              />
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
