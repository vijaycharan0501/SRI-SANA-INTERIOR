import React, { useState, useRef, useCallback } from 'react';

/**
 * Interactive Before & After / Stage Comparison Slider
 * Touch and mouse responsive, with accessible keyboard navigation.
 */
export default function ComparisonSlider({
  beforeImage,
  afterImage,
  beforeLabel = '3D Design Proposal',
  afterLabel = 'Completed Interior',
  className = '',
  aspectRatio = 'aspect-[16/10]',
}) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  }, []);

  const handleTouchMove = useCallback((e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  }, [isDragging, handleMove]);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  }, [isDragging, handleMove]);

  const handlePointerDown = () => setIsDragging(true);
  const handlePointerUp = () => setIsDragging(false);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseUp={handlePointerUp}
      onTouchEnd={handlePointerUp}
      onMouseLeave={handlePointerUp}
      className={`relative select-none overflow-hidden rounded-xs border border-[#D8CFBF] bg-[#252B35] shadow-lg cursor-ew-resize group ${aspectRatio} ${className}`}
      role="slider"
      aria-label="Image Comparison Slider"
      aria-valuenow={Math.round(sliderPosition)}
      aria-valuemin="0"
      aria-valuemax="100"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setSliderPosition((p) => Math.max(0, p - 5));
        if (e.key === 'ArrowRight') setSliderPosition((p) => Math.min(100, p + 5));
      }}
    >
      {/* ── AFTER IMAGE (Full Base Layer) ── */}
      <img
        src={afterImage}
        alt={afterLabel}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        loading="lazy"
      />
      <div className="absolute top-4 right-4 bg-[#252B35]/90 text-white text-[0.6rem] sm:text-[0.65rem] tracking-[0.16em] uppercase px-3 py-1 border border-[#C7A45D]/40 backdrop-blur-xs font-semibold z-10">
        {afterLabel}
      </div>

      {/* ── BEFORE IMAGE (Clipped Overlay Layer) ── */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={beforeImage}
          alt={beforeLabel}
          className="absolute inset-0 w-full h-full object-cover max-w-none"
          style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}
          loading="lazy"
        />
        <div className="absolute top-4 left-4 bg-[#252B35]/90 text-white text-[0.6rem] sm:text-[0.65rem] tracking-[0.16em] uppercase px-3 py-1 border border-[#C7A45D]/40 backdrop-blur-xs font-semibold z-10 whitespace-nowrap">
          {beforeLabel}
        </div>
      </div>

      {/* ── DRAGGABLE DIVIDER HANDLE ── */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-[#C7A45D] cursor-ew-resize z-20 shadow-[0_0_12px_rgba(0,0,0,0.6)]"
        style={{ left: `${sliderPosition}%` }}
        onMouseDown={handlePointerDown}
        onTouchStart={handlePointerDown}
      >
        {/* Handle Grip Knob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#252B35] border-2 border-[#C7A45D] text-white flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform">
          <svg className="w-3.5 h-3.5 text-[#C7A45D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 9l-4 3 4 3m8-6l4 3-4 3" />
          </svg>
        </div>
      </div>

      {/* Subtle Hint Pill */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/60 text-[#EDE3D3] text-[0.55rem] sm:text-[0.6rem] tracking-wider uppercase px-3 py-0.5 rounded-full backdrop-blur-xs pointer-events-none opacity-85 group-hover:opacity-100 transition-opacity z-10 whitespace-nowrap">
        Drag slider or use arrow keys
      </div>
    </div>
  );
}
