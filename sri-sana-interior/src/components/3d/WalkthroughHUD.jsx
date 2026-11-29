import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ROOMS, LIGHTING_MODES } from './apartmentData';
import { getWhatsAppUrl } from '@constants/brand';

export default function WalkthroughHUD({
  activeRoomId,
  onSelectRoom,
  lightingMode,
  onChangeLighting,
  showHotspots,
  onToggleHotspots,
  onResetCamera,
  activeHotspot,
  onCloseHotspot,
  modelStatus,
  onToggleFullscreen,
  isFullscreen,
  onToggleFallback,
}) {
  const [showRoomDrawer, setShowRoomDrawer] = useState(false);

  const activeRoom = ROOMS.find(r => r.id === activeRoomId) || ROOMS[1];

  return (
    <>
      {/* ── TOP ROOM NAVIGATION BAR ── */}
      <div className="absolute top-4 inset-x-4 z-20 flex flex-col md:flex-row items-center justify-between gap-3 pointer-events-none">
        {/* Rooms Horizontal Scroll Menu */}
        <div className="pointer-events-auto w-full md:w-auto bg-[#161616]/90 backdrop-blur-md border border-white/10 p-1.5 shadow-2xl overflow-x-auto">
          <div className="flex items-center gap-1.5 min-w-max">
            {ROOMS.map(room => (
              <button
                key={room.id}
                onClick={() => onSelectRoom(room.id)}
                className={`text-[0.68rem] uppercase tracking-wider px-3 py-1.5 transition-all duration-200 cursor-pointer ${
                  activeRoomId === room.id
                    ? 'bg-[#C5A46D] text-white font-semibold shadow-xs'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {room.name}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Toolbar (Lighting, Reset, Hotspots, Fullscreen) */}
        <div className="pointer-events-auto flex items-center gap-2 bg-[#161616]/90 backdrop-blur-md border border-white/10 p-1.5 shadow-2xl text-xs text-white">
          {/* Lighting Mode Selector */}
          <div className="flex items-center gap-1 pr-2 border-r border-white/10">
            {LIGHTING_MODES.map(mode => (
              <button
                key={mode.id}
                onClick={() => onChangeLighting(mode.id)}
                title={mode.name}
                className={`px-2 py-1 text-xs transition-colors rounded-xs ${
                  lightingMode === mode.id
                    ? 'bg-[#C5A46D] text-white'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {mode.icon}
              </button>
            ))}
          </div>

          {/* Toggle Hotspots */}
          <button
            onClick={onToggleHotspots}
            title={showHotspots ? 'Hide Material Hotspots' : 'Show Material Hotspots'}
            className={`px-2.5 py-1 text-[0.68rem] tracking-wider uppercase transition-colors rounded-xs ${
              showHotspots
                ? 'bg-white/15 text-[#C5A46D]'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Hotspots {showHotspots ? 'ON' : 'OFF'}
          </button>

          {/* Reset Camera */}
          <button
            onClick={onResetCamera}
            title="Reset Camera View"
            className="px-2 py-1 text-white/70 hover:text-white text-xs"
          >
            ⟲
          </button>

          {/* Fullscreen Toggle */}
          <button
            onClick={onToggleFullscreen}
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
            className="px-2 py-1 text-white/70 hover:text-white text-xs font-mono"
          >
            {isFullscreen ? '⤓' : '⤢'}
          </button>

          {/* Fallback Switcher */}
          <button
            onClick={onToggleFallback}
            title="Switch to Static Render Gallery"
            className="text-[0.65rem] text-[#C5A46D] hover:underline px-2 border-l border-white/10 uppercase tracking-widest hidden sm:block"
          >
            Photo Mode
          </button>
        </div>
      </div>

      {/* ── BOTTOM LEFT: ACTIVE ROOM INFO DRAWER ── */}
      <div className="absolute bottom-6 left-6 z-20 pointer-events-auto max-w-sm">
        <div className="bg-[#161616]/95 backdrop-blur-md border border-white/10 p-5 shadow-2xl text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[0.65rem] text-[#C5A46D] uppercase tracking-widest font-semibold">
              {activeRoom.subtitle}
            </span>
            <span className="text-[0.65rem] text-white/40 tracking-wider">
              {activeRoom.area}
            </span>
          </div>

          <h3 className="font-serif text-xl font-semibold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            {activeRoom.name}
          </h3>

          <p className="text-xs text-white/70 leading-relaxed mb-4">
            {activeRoom.description}
          </p>

          <button
            onClick={() => setShowRoomDrawer(!showRoomDrawer)}
            className="text-[0.68rem] uppercase tracking-widest text-[#C5A46D] hover:underline flex items-center gap-1.5"
          >
            <span>{showRoomDrawer ? 'Hide Architectural Specs' : 'View Architectural Specs'}</span>
            <span>{showRoomDrawer ? '▴' : '▾'}</span>
          </button>

          {/* Collapsible Specs List */}
          <AnimatePresence>
            {showRoomDrawer && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden pt-3 border-t border-white/10 mt-3"
              >
                <ul className="space-y-1.5 text-xs text-white/80">
                  {activeRoom.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#C5A46D]">✓</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── BOTTOM RIGHT: BLENDER GLB SYSTEM BADGE ── */}
      <div className="absolute bottom-6 right-6 z-20 pointer-events-none hidden md:block">
        <div className="bg-[#161616]/90 backdrop-blur-md border border-white/10 px-4 py-2.5 text-right pointer-events-auto">
          <div className="flex items-center gap-2 justify-end text-[0.62rem] uppercase tracking-widest text-white/60 mb-0.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>
              {modelStatus === 'loaded_glb'
                ? 'Blender GLB Model Active'
                : 'Architectural Procedural Suite'}
            </span>
          </div>
          <p className="text-[0.6rem] text-white/40">
            {modelStatus === 'loaded_glb'
              ? 'Rendering /models/luxury-apartment.glb'
              : 'Drop luxury-apartment.glb into /public/models to load external 3D'}
          </p>
        </div>
      </div>

      {/* ── MATERIAL HOTSPOT DETAIL MODAL ── */}
      <AnimatePresence>
        {activeHotspot && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            className="absolute inset-0 z-40 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
            onClick={onCloseHotspot}
          >
            <div
              className="bg-[#1C1C1C] border border-[#C5A46D] max-w-md w-full p-6 text-white shadow-2xl relative"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={onCloseHotspot}
                className="absolute top-4 right-4 text-white/60 hover:text-white text-lg p-1"
                aria-label="Close"
              >
                ✕
              </button>

              <span className="text-[0.65rem] text-[#C5A46D] uppercase tracking-widest font-semibold block mb-1">
                {activeHotspot.category} Spec
              </span>
              <h4 className="font-serif text-2xl font-semibold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                {activeHotspot.title}
              </h4>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-6">
                {activeHotspot.specs}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                <a
                  href={getWhatsAppUrl(`Hi Sri Sana, I saw the ${activeHotspot.title} in your 3D apartment walkthrough and would like to know pricing and installation details for my home.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] text-white text-xs uppercase tracking-wider py-2.5 px-4 font-medium hover:bg-[#1EBE5D] transition-colors"
                >
                  Inquire via WhatsApp
                </a>
                <button
                  onClick={onCloseHotspot}
                  className="text-xs uppercase tracking-wider text-white/60 hover:text-white px-3 py-2"
                >
                  Close Spec
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
