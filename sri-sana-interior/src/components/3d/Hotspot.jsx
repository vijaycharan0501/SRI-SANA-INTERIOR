import React, { useState } from 'react';
import { Html } from '@react-three/drei';

export default function Hotspot({ hotspot, onSelect }) {
  const [hovered, setHovered] = useState(false);

  return (
    <group position={hotspot.position}>
      <Html
        center
        distanceFactor={12}
        zIndexRange={[100, 0]}
        style={{ pointerEvents: 'auto' }}
      >
        <div className="relative group">
          {/* Pulsing Beacon Button */}
          <button
            onClick={() => onSelect(hotspot)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            aria-label={`Inspect ${hotspot.title}`}
            className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[#C5A46D] text-white shadow-lg hover:scale-110 transition-transform cursor-pointer border-2 border-white focus:outline-none"
          >
            {/* Pulsing animation ring */}
            <span className="absolute -inset-1 rounded-full bg-[#C5A46D]/40 animate-ping pointer-events-none" />
            <span className="text-[0.65rem] font-bold">◈</span>
          </button>

          {/* Quick Tooltip on Hover */}
          {hovered && (
            <div className="absolute left-1/2 -translate-x-1/2 bottom-10 z-50 w-52 bg-[#1A1A1A]/95 text-white p-3 border border-[#C5A46D]/50 shadow-2xl pointer-events-none rounded-xs">
              <span className="text-[0.6rem] text-[#C5A46D] uppercase tracking-wider block font-semibold mb-0.5">
                {hotspot.category}
              </span>
              <p className="font-serif text-xs font-semibold text-white leading-tight mb-1">
                {hotspot.title}
              </p>
              <p className="text-[0.65rem] text-white/70 line-clamp-2 leading-relaxed">
                {hotspot.specs}
              </p>
            </div>
          )}
        </div>
      </Html>
    </group>
  );
}
