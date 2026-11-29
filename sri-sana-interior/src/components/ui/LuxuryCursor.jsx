import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Luxury Architectural Cursor Interaction for Desktop
 * - Subtle circular cursor with champagne-gold (#C2A477) outline.
 * - Smooth physics-interpolated motion trailing.
 * - Expands into an interactive "EXPLORE" badge when hovering over service imagery.
 * - Disabled automatically on mobile and touch devices.
 * - pointer-events: none ensures zero interference with buttons and links.
 */
export default function LuxuryCursor() {
  const [isTouch, setIsTouch] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState('default'); // 'default' | 'explore'

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Buttery spring interpolation for smooth trailing
  const springX = useSpring(mouseX, { damping: 28, stiffness: 320, mass: 0.5 });
  const springY = useSpring(mouseY, { damping: 28, stiffness: 320, mass: 0.5 });

  useEffect(() => {
    // Detect touch / coarse pointer devices
    const checkTouch = () => {
      const isCoarse = window.matchMedia('(pointer: coarse)').matches;
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      return isCoarse || hasTouch;
    };

    if (checkTouch()) {
      setIsTouch(true);
      return;
    }
    setIsTouch(false);

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      // Check if hovering over an element designated with data-cursor="explore"
      const exploreTarget = e.target.closest('[data-cursor="explore"]');
      if (exploreTarget) {
        setCursorMode('explore');
      } else {
        setCursorMode('default');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (isTouch) return null;

  const isExplore = cursorMode === 'explore';

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {/* ── Outer Trailing Ring / Interactive Explore Badge ── */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none flex items-center justify-center text-center select-none"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
        }}
        animate={{
          width: isExplore ? 86 : 28,
          height: isExplore ? 86 : 28,
          backgroundColor: isExplore ? 'rgba(41, 39, 36, 0.92)' : 'transparent',
          borderColor: isExplore ? '#C2A477' : 'rgba(194, 164, 119, 0.65)',
          borderWidth: isExplore ? '1px' : '1.5px',
          backdropFilter: isExplore ? 'blur(4px)' : 'none',
        }}
        transition={{
          type: 'spring',
          damping: 24,
          stiffness: 260,
        }}
      >
        {isExplore && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="text-[0.62rem] font-semibold tracking-[0.24em] text-[#C2A477] uppercase"
          >
            EXPLORE
          </motion.span>
        )}
      </motion.div>

      {/* ── Inner Center Dot (Visible in default mode) ── */}
      {!isExplore && (
        <motion.div
          className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#C2A477] pointer-events-none"
          style={{
            x: mouseX,
            y: mouseY,
            translateX: '-50%',
            translateY: '-50%',
            opacity: isVisible ? 0.85 : 0,
          }}
        />
      )}
    </div>
  );
}
