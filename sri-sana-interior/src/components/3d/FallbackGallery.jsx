import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ROOMS } from './apartmentData';

// High-resolution architectural photography matched to the 8 rooms
const ROOM_PHOTOS = {
  foyer: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1400&q=85&auto=format&fit=crop',
  living: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85&auto=format&fit=crop',
  dining: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1400&q=85&auto=format&fit=crop',
  kitchen: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=85&auto=format&fit=crop',
  'master-bedroom': 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1400&q=85&auto=format&fit=crop',
  'guest-bedroom': 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=1400&q=85&auto=format&fit=crop',
  bathroom: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1400&q=85&auto=format&fit=crop',
  balcony: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1400&q=85&auto=format&fit=crop',
};

export default function FallbackGallery({ onSwitchTo3D }) {
  const [selectedRoomId, setSelectedRoomId] = useState('living');

  const selectedRoom = ROOMS.find(r => r.id === selectedRoomId) || ROOMS[1];
  const photo = ROOM_PHOTOS[selectedRoomId] || ROOM_PHOTOS.living;

  return (
    <div className="relative bg-[#141414] text-white">
      {/* Top Header & Switcher */}
      <div className="container-luxury py-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[0.65rem] text-[#C5A46D] uppercase tracking-widest block font-semibold">
            High-Definition Architectural Photo Mode
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
            Luxury Apartment Visual Walkthrough
          </h3>
        </div>

        <button
          onClick={onSwitchTo3D}
          className="inline-flex items-center gap-2 bg-[#C5A46D] text-white text-xs uppercase tracking-wider px-5 py-2.5 font-medium hover:bg-[#A8894F] transition-colors"
        >
          <span>◈</span>
          <span>Switch to Interactive 3D</span>
        </button>
      </div>

      {/* Room Tabs */}
      <div className="bg-[#1C1C1C] border-b border-white/8">
        <div className="container-luxury py-3 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            {ROOMS.map(r => (
              <button
                key={r.id}
                onClick={() => setSelectedRoomId(r.id)}
                className={`text-xs uppercase tracking-wider px-4 py-2 transition-all border ${
                  selectedRoomId === r.id
                    ? 'bg-[#C5A46D] text-white border-[#C5A46D] font-semibold'
                    : 'bg-transparent text-white/70 border-white/10 hover:border-[#C5A46D] hover:text-white'
                }`}
              >
                {r.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Feature Display */}
      <div className="container-luxury py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Large High-Res Render */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedRoomId}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="relative overflow-hidden border border-white/10 shadow-2xl h-[420px] sm:h-[500px] bg-[#222]"
              >
                <img
                  src={photo}
                  alt={selectedRoom.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-black/80 px-3 py-1 text-[0.65rem] uppercase tracking-widest text-[#C5A46D] border border-white/10">
                  {selectedRoom.subtitle} · {selectedRoom.area}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Room Specs & Details */}
          <div className="lg:col-span-4 space-y-6 bg-[#1A1A1A] p-8 border border-white/10">
            <div>
              <span className="text-[0.65rem] text-[#C5A46D] uppercase tracking-widest block font-semibold mb-1">
                Room Typology Spec
              </span>
              <h4 className="font-serif text-2xl font-semibold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                {selectedRoom.name}
              </h4>
              <p className="text-xs text-white/70 leading-relaxed mb-6">
                {selectedRoom.description}
              </p>
            </div>

            <div>
              <h5 className="text-[0.68rem] uppercase tracking-widest text-[#A8894F] font-semibold mb-3">
                Architectural Highlights
              </h5>
              <ul className="space-y-2 text-xs text-white/80">
                {selectedRoom.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#C5A46D]">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10">
              <span className="text-[0.65rem] text-white/40 block mb-3 uppercase tracking-wider">
                Full 3D Walkthrough Available
              </span>
              <button
                onClick={onSwitchTo3D}
                className="w-full border border-[#C5A46D] text-[#C5A46D] hover:bg-[#C5A46D] hover:text-white transition-colors text-xs uppercase tracking-wider py-3 font-medium"
              >
                Launch In 3D Space
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
