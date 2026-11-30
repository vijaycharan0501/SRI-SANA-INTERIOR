import React, { useState, useRef, useCallback, useEffect } from 'react';

/**
 * Reusable Before & After Image Comparison Slider
 * Works with continuous mouse dragging, touch dragging, and keyboard navigation.
 */
export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt = 'Before interior transformation',
  afterAlt = 'After interior transformation',
  beforeLabel = 'BEFORE',
  afterLabel = 'AFTER',
  aspectRatio = 'aspect-[16/10]',
  initialPosition = 50,
}) {
  const [sliderPos, setSliderPos] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const calculatePosition = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  }, []);

  const handleTouchMove = useCallback((e) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      calculatePosition(e.touches[0].clientX);
    }
  }, [isDragging, calculatePosition]);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging) return;
    calculatePosition(e.clientX);
  }, [isDragging, calculatePosition]);

  const handleInteractionEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleInteractionEnd);
      window.addEventListener('touchmove', handleTouchMove, { passive: false });
      window.addEventListener('touchend', handleInteractionEnd);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleInteractionEnd);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleInteractionEnd);
    };
  }, [isDragging, handleMouseMove, handleTouchMove, handleInteractionEnd]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((p) => Math.max(0, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((p) => Math.min(100, p + 4));
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      aria-label="Before and after image comparison slider"
      aria-valuenow={Math.round(sliderPos)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseDown={(e) => {
        setIsDragging(true);
        calculatePosition(e.clientX);
      }}
      onTouchStart={(e) => {
        setIsDragging(true);
        if (e.touches && e.touches[0]) {
          calculatePosition(e.touches[0].clientX);
        }
      }}
      className={`relative w-full ${aspectRatio} overflow-hidden rounded-xs border-2 border-[#D8CFBF] bg-[#252B35] shadow-xl select-none cursor-ew-resize focus:outline-none focus:ring-2 focus:ring-[#C7A45D]`}
      style={{ touchAction: 'none' }}
    >
      {/* ── BASE IMAGE (AFTER - ON THE RIGHT) ── */}
      <img
        src={afterImage}
        alt={afterAlt}
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        loading="lazy"
        draggable={false}
      />

      {/* ── OVERLAY IMAGE (BEFORE - ON THE LEFT, CLIPPED) ── */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{
          clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
          WebkitClipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
        }}
      >
        <img
          src={beforeImage}
          alt={beforeAlt}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          loading="lazy"
          draggable={false}
        />
      </div>

      {/* ── BEFORE & AFTER LABELS (BEFORE ON LEFT, AFTER ON RIGHT) ── */}
      {/* Before Label (Top-Left) */}
      <div className="absolute top-3.5 left-3.5 pointer-events-none z-10">
        <span className="px-3 py-1 bg-[#252B35]/85 text-[#EDE3D3] border border-white/20 text-[0.62rem] font-bold tracking-[0.18em] uppercase rounded-2xs shadow-md backdrop-blur-xs">
          {beforeLabel}
        </span>
      </div>

      {/* After Label (Top-Right) */}
      <div className="absolute top-3.5 right-3.5 pointer-events-none z-10">
        <span className="px-3 py-1 bg-[#263C36]/90 text-[#EDE3D3] border border-[#C7A45D]/60 text-[0.62rem] font-bold tracking-[0.18em] uppercase rounded-2xs shadow-md backdrop-blur-xs">
          {afterLabel}
        </span>
      </div>

      {/* ── VERTICAL DIVIDER LINE & GOLD DRAG HANDLE ── */}
      <div
        className="absolute top-0 bottom-0 pointer-events-none z-20"
        style={{ left: `${sliderPos}%` }}
      >
        {/* Divider Vertical Golden Line */}
        <div className="absolute top-0 bottom-0 -translate-x-1/2 w-0.5 bg-[#C7A45D] shadow-[0_0_8px_rgba(0,0,0,0.6)]" />

        {/* Circular Drag Handle */}
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#252B35] border-2 border-[#C7A45D] flex items-center justify-center text-[#C7A45D] shadow-[0_0_18px_rgba(0,0,0,0.6)] transition-transform duration-150 hover:scale-110 active:scale-115 active:bg-[#C7A45D] active:text-[#252B35]">
          <div className="flex items-center gap-1 text-[0.65rem] font-bold">
            <span>◀</span>
            <span>▶</span>
          </div>
        </div>
      </div>

      {/* Hint overlay on subtle initial state */}
      <div className="absolute bottom-3 inset-x-0 flex justify-center pointer-events-none z-10">
        <span className="px-3 py-1 bg-black/60 text-[#EDE3D3] text-[0.58rem] tracking-wider uppercase rounded-full backdrop-blur-xs border border-white/10 opacity-75">
          Drag slider to compare Before & After
        </span>
      </div>
    </div>
  );
}
