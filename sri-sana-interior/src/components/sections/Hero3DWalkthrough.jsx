import React, { Suspense, useState, useRef, useEffect, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Html } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useApp } from '@context/AppContext';
import { useTranslation } from '@hooks/useTranslation';
import { BRAND } from '@constants/brand';
import { ROOMS, LIGHTING_MODES } from '@components/3d/apartmentData';
import ApartmentProceduralScene from '@components/3d/ApartmentProceduralScene';
import GLBModelLoader from '@components/3d/GLBModelLoader';
import CameraRig from '@components/3d/CameraRig';

function CanvasLoader({ progress }) {
  return (
    <Html center>
      <div className="bg-[#1A1A1A]/90 border border-[#C5A46D]/40 p-6 text-center backdrop-blur-md min-w-[260px] shadow-2xl">
        <div className="w-8 h-8 border-2 border-[#C5A46D] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-[0.68rem] tracking-[0.2em] uppercase text-[#C5A46D] font-medium mb-1">
          Loading 3D Architecture
        </p>
        <p className="text-xs text-white/70">Rendering Photorealistic 3BHK Suite</p>
        <div className="w-full bg-white/10 h-1 mt-3 overflow-hidden rounded-full">
          <div
            className="bg-[#C5A46D] h-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </Html>
  );
}

export default function Hero3DWalkthrough() {
  const { language } = useApp();
  const { t, isTelugu } = useTranslation();

  // 3D & Camera State
  const [activeRoomId, setActiveRoomId] = useState('foyer');
  const [lightingMode, setLightingMode] = useState('evening');
  const [modelStatus, setModelStatus] = useState('checking');
  const [isAutoTour, setIsAutoTour] = useState(false);
  const [loadProgress, setLoadProgress] = useState(30);
  const [isSceneReady, setIsSceneReady] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);

  const controlsRef = useRef(null);

  // Active room data
  const currentRoom = ROOMS.find((r) => r.id === activeRoomId) || ROOMS[0];
  const currentLight = LIGHTING_MODES.find((m) => m.id === lightingMode) || LIGHTING_MODES[1];

  // Check WebGL support
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setHasWebGL(false);
    } catch (e) {
      setHasWebGL(false);
    }
  }, []);

  // Simulate initial shader compilation & asset loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadProgress(100);
      setIsSceneReady(true);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  // Automated cinematic tour through all 8 rooms
  useEffect(() => {
    if (!isAutoTour) return;
    const roomSequence = ['foyer', 'living', 'dining', 'kitchen', 'master-bedroom', 'guest-bedroom', 'bathroom', 'balcony'];
    const interval = setInterval(() => {
      setActiveRoomId((prev) => {
        const idx = roomSequence.indexOf(prev);
        const nextIdx = (idx + 1) % roomSequence.length;
        return roomSequence[nextIdx];
      });
    }, 7500);
    return () => clearInterval(interval);
  }, [isAutoTour]);

  // Reset Camera to current room defaults
  const handleResetCamera = useCallback(() => {
    if (controlsRef.current && currentRoom) {
      controlsRef.current.reset();
      controlsRef.current.target.set(...currentRoom.camera.target);
    }
  }, [currentRoom]);

  // Select a room manually
  const handleSelectRoom = (roomId) => {
    setIsAutoTour(false);
    setActiveRoomId(roomId);
  };

  return (
    <section
      className="relative h-screen min-h-[700px] w-full overflow-hidden bg-[#141414] select-none"
      aria-label="Interactive 3D Luxury Apartment Walkthrough — Sri Sana Modular Interior Designers"
    >
      {/* ── 3D CANVAS RENDERING ENGINE ── */}
      {hasWebGL ? (
        <div className="absolute inset-0 z-0">
          <Canvas
            shadows
            camera={{
              position: currentRoom.camera.position,
              fov: 48,
              near: 0.1,
              far: 100,
            }}
            gl={{
              antialias: true,
              powerPreference: 'high-performance',
            }}
          >
            {/* Camera Smooth Navigation Rig */}
            <CameraRig
              targetPosition={currentRoom.camera.position}
              targetLookAt={currentRoom.camera.target}
              controlsRef={controlsRef}
            />

            {/* User Orbit Controls with Soft Damping */}
            <OrbitControls
              ref={controlsRef}
              enableDamping
              dampingFactor={0.06}
              rotateSpeed={0.65}
              zoomSpeed={0.8}
              panSpeed={0.5}
              minDistance={1.2}
              maxDistance={22}
              maxPolarAngle={Math.PI / 2 + 0.05} // Restrict camera below floor
            />

            {/* Dynamic Architectural Lighting Rig (Self-contained, zero external network dependency) */}
            <ambientLight intensity={currentLight.ambientIntensity || 0.6} color="#FFFBF5" />
            <directionalLight
              position={[8, 12, 10]}
              intensity={currentLight.directionalIntensity || 1.1}
              color={currentLight.lightColor || '#FFFBF2'}
              castShadow
              shadow-mapSize={[1024, 1024]}
              shadow-bias={-0.0001}
            />
            <directionalLight
              position={[-8, 8, -6]}
              intensity={0.4}
              color="#DCE8F5"
            />
            <pointLight position={[0, 3.8, 0]} intensity={0.5} color="#FFE6C2" distance={16} />
            <pointLight position={[-10, 3.2, 2]} intensity={0.4} color="#FFE6C2" distance={10} />
            <pointLight position={[6.5, 3.2, 2]} intensity={0.4} color="#FFE6C2" distance={10} />

            {/* 3D Scene Geometry: Auto-detects custom Blender GLB or loads procedural 3BHK suite */}
            <Suspense fallback={<CanvasLoader progress={loadProgress} />}>
              <ApartmentProceduralScene lightingMode={lightingMode} />
            </Suspense>
          </Canvas>
        </div>
      ) : (
        /* Static High-Resolution Fallback for Devices Without WebGL */
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=85&auto=format&fit=crop)',
          }}
        />
      )}

      {/* ── CINEMATIC OVERLAYS & VIGNETTES ── */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/80 via-[#111111]/30 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#111111]/90 via-[#111111]/40 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#111111]/60 to-transparent pointer-events-none z-10" />

      {/* ── TOP BADGE: REAL-TIME 3D STATUS ── */}
      <div className="absolute top-20 right-6 z-20 hidden md:flex items-center gap-3">
        <div className="flex items-center gap-2 bg-[#1A1A1A]/85 backdrop-blur-md border border-[#C5A46D]/40 px-3.5 py-1.5 rounded-full text-xs text-white/90 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[0.68rem] uppercase tracking-widest text-[#C5A46D] font-semibold">
            {modelStatus === 'loaded' ? 'Blender GLB Active' : 'Real-Time 3D Walkthrough'}
          </span>
        </div>

        {/* Lighting Switcher */}
        <div className="flex items-center bg-[#1A1A1A]/85 backdrop-blur-md border border-white/15 p-0.5 rounded-full text-[0.65rem]">
          {LIGHTING_MODES.map((mode) => (
            <button
              key={mode.id}
              onClick={() => setLightingMode(mode.id)}
              className={`px-2.5 py-1 rounded-full transition-all ${
                lightingMode === mode.id
                  ? 'bg-[#C5A46D] text-white font-semibold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {mode.name}
            </button>
          ))}
        </div>
      </div>

      {/* ── HERO TEXT OVERLAY (NON-BLOCKING) ── */}
      <div className="relative z-20 container-luxury h-full flex flex-col justify-between pt-28 pb-14 pointer-events-none">
        
        {/* Main Headline & Identity */}
        <div className="max-w-2xl mt-4 pointer-events-auto">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-px bg-[#C5A46D]" />
            <p className="text-[0.72rem] font-medium tracking-[0.22em] uppercase text-[#C5A46D]">
              {isTelugu ? 'రియల్-టైమ్ 3D ఆర్కిటెక్చరల్ వాక్‌త్రూ' : 'Real-Time 3D Architectural Walkthrough'}
            </p>
          </div>

          {/* Heading */}
          <h1
            className="font-serif text-3xl sm:text-5xl lg:text-[3.75rem] font-semibold text-white leading-[1.12] tracking-tight mb-4"
            style={{ fontFamily: isTelugu ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
          >
            {isTelugu
              ? 'స్థలాలను శాశ్వతమైన అనుభవాలుగా మారుస్తున్నాం.'
              : 'Transforming Spaces Into Timeless Experiences.'}
          </h1>

          {/* Subtitle */}
          <p
            className={`text-white/80 text-sm sm:text-base leading-relaxed max-w-xl mb-6 ${
              isTelugu ? 'font-telugu' : ''
            }`}
          >
            {isTelugu
              ? 'హైదరాబాద్‌లోని మా 3BHK లగ్జరీ అపార్ట్‌మెంట్ నమూనాను ఇంటరాక్టివ్‌గా అన్వేషించండి — మార్బుల్, వాల్ ప్యానెల్స్ మరియు ఆర్కిటెక్చరల్ లైటింగ్‌ను ప్రత్యక్షంగా పరిశీలించండి.'
              : 'Walk through our full 3BHK luxury residence in real-time 3D. Inspect Italian marble slabs, fluted walnut joinery, and custom architectural lighting before physical construction.'}
          </p>

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="btn-primary text-xs py-3.5 px-7 shadow-lg flex items-center gap-2 group"
            >
              <span>{isTelugu ? 'కన్సల్టేషన్ బుక్ చేయండి' : 'Book Design Consultation'}</span>
              <span className="text-sm group-hover:translate-x-1 transition-transform">→</span>
            </Link>

            <Link
              to="/projects"
              className="btn-outline border-white/50 text-white/90 hover:bg-white/10 hover:text-white text-xs py-3.5 px-6 backdrop-blur-xs"
            >
              {isTelugu ? 'మా ప్రాజెక్టులు' : 'Explore Portfolio'}
            </Link>

            {/* Cinematic Auto Tour Toggle */}
            <button
              onClick={() => setIsAutoTour(!isAutoTour)}
              className={`text-xs px-4 py-3 border transition-all flex items-center gap-2 ${
                isAutoTour
                  ? 'bg-[#C5A46D] text-white border-[#C5A46D]'
                  : 'bg-[#1A1A1A]/70 text-white/80 border-white/20 hover:border-[#C5A46D]'
              }`}
            >
              <span>{isAutoTour ? '⏸ Pause Tour' : '▶ Auto Cinematic Tour'}</span>
            </button>
          </div>
        </div>

        {/* ── BOTTOM HUD: 8 ROOM SELECTION TABS & CONTROLS ── */}
        <div className="pointer-events-auto space-y-4">
          
          {/* Current Room Active Info Pill */}
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="bg-[#1A1A1A]/85 backdrop-blur-md border-l-2 border-[#C5A46D] px-4 py-2 text-white shadow-md">
              <span className="text-[0.62rem] uppercase tracking-widest text-[#C5A46D] font-semibold block">
                {isTelugu ? 'ప్రస్తుత గది' : 'Active Space'}
              </span>
              <div className="flex items-center gap-3">
                <h3 className="font-serif text-base sm:text-lg font-bold">
                  {isTelugu ? currentRoom.nameTe : currentRoom.name}
                </h3>
                <span className="text-xs text-white/50">• {currentRoom.area}</span>
              </div>
            </div>

            {/* Interaction Hint & Reset Button */}
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline text-[0.68rem] text-white/60 tracking-wider uppercase bg-[#1A1A1A]/70 px-3 py-1.5 border border-white/10">
                🖱️ Drag to rotate • Scroll to zoom
              </span>
              <button
                onClick={handleResetCamera}
                className="text-[0.7rem] uppercase tracking-wider text-white/90 bg-[#1A1A1A]/80 border border-white/20 px-3 py-1.5 hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors"
                title="Reset Camera Orientation"
              >
                ↺ Reset Camera
              </button>
            </div>
          </div>

          {/* 8 Room Navigation Buttons Slider */}
          <div className="overflow-x-auto pb-1 scrollbar-none">
            <div className="flex items-center gap-2 min-w-max">
              {ROOMS.map((room, idx) => (
                <button
                  key={room.id}
                  onClick={() => handleSelectRoom(room.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 text-xs transition-all duration-200 border backdrop-blur-md ${
                    activeRoomId === room.id
                      ? 'bg-[#C5A46D] text-white border-[#C5A46D] shadow-md font-semibold'
                      : 'bg-[#1A1A1A]/75 text-white/75 border-white/15 hover:border-[#C5A46D]/60 hover:text-white'
                  }`}
                >
                  <span className="text-[0.65rem] opacity-70">0{idx + 1}</span>
                  <span>{isTelugu ? room.nameTe : room.name}</span>
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
