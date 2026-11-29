import React, { useState, Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '@components/ui/SectionHeading';
import InquiryForm from '@components/ui/InquiryForm';
import { useApp } from '@context/AppContext';

// 3D Walkthrough Modules
import { ROOMS, HOTSPOTS, LIGHTING_MODES } from '@components/3d/apartmentData';
import GLBModelLoader from '@components/3d/GLBModelLoader';
import CameraRig from '@components/3d/CameraRig';
import Hotspot from '@components/3d/Hotspot';
import WalkthroughHUD from '@components/3d/WalkthroughHUD';
import FallbackGallery from '@components/3d/FallbackGallery';

export default function Showcase3D() {
  const { language } = useApp();
  const isTe = language === 'te';

  // Walkthrough State
  const [is3DLoaded, setIs3DLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(15);
  const [activeRoomId, setActiveRoomId] = useState('living');
  const [lightingMode, setLightingMode] = useState('evening');
  const [showHotspots, setShowHotspots] = useState(true);
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [modelStatus, setModelStatus] = useState('checking');
  const [useFallbackMode, setUseFallbackMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const containerRef = useRef(null);
  const controlsRef = useRef(null);

  // Active room data
  const currentRoom = ROOMS.find(r => r.id === activeRoomId) || ROOMS[1];
  const currentLight = LIGHTING_MODES.find(m => m.id === lightingMode) || LIGHTING_MODES[1];

  // Hotspots for current room
  const visibleHotspots = showHotspots
    ? HOTSPOTS.filter(h => h.roomId === activeRoomId)
    : [];

  // Launch 3D with progress simulation
  const handleLaunch3D = () => {
    setIsLoading(true);
    let p = 25;
    const interval = setInterval(() => {
      p += Math.floor(Math.random() * 25) + 15;
      if (p >= 100) {
        setLoadingProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setIsLoading(false);
          setIs3DLoaded(true);
          setUseFallbackMode(false);
        }, 400);
      } else {
        setLoadingProgress(p);
      }
    }, 180);
  };

  // Fullscreen toggle handler
  const handleToggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  // Reset camera to default for active room
  const handleResetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
    // Re-trigger rig by refreshing room id
    const curr = activeRoomId;
    setActiveRoomId('');
    setTimeout(() => setActiveRoomId(curr), 50);
  };

  return (
    <div className="page-enter pt-20">
      {/* ── HEADER BANNER ── */}
      <section className="bg-[#1A1A1A] text-white py-14 border-b border-white/10">
        <div className="container-luxury text-center max-w-3xl">
          <p className="eyebrow text-[#C5A46D] mb-1">
            {isTe ? 'ఇమ్మర్సివ్ ఆర్కిటెక్చరల్ టెక్నాలజీ' : 'Virtual Architectural Walkthrough'}
          </p>
          <span className="gold-line gold-line--center mb-4" />
          <h1
            className="font-serif text-3xl sm:text-5xl font-semibold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {isTe ? '3D లగ్జరీ అపార్ట్‌మెంట్ వాక్‌త్రూ' : 'Interactive 3D Luxury Apartment'}
          </h1>
          <p className="text-white/70 text-xs sm:text-sm mt-3 leading-relaxed">
            {isTe
              ? 'శ్రీ సానా మోడ్యులర్ ఇంటీరియర్ 3D సిమ్యులేషన్ — 8 విశిష్ట గదులు, సహజ మెటీరియల్స్, మరియు వాస్తవ లైటింగ్.'
              : 'Explore all 8 rooms of a contemporary luxury residence — inspect Italian marble, fluted walnut joinery, and custom architectural lighting before physical construction.'}
          </p>
        </div>
      </section>

      {/* ── MAIN 3D EXPERIENCE CONTAINER ── */}
      <section
        ref={containerRef}
        className={`relative bg-[#0D0D0D] overflow-hidden ${
          isFullscreen ? 'fixed inset-0 z-50 h-screen w-screen' : 'h-[620px] sm:h-[720px] w-full border-b border-white/10'
        }`}
      >
        {/* State A: Photo Fallback Mode */}
        {useFallbackMode ? (
          <FallbackGallery onSwitchTo3D={() => { setUseFallbackMode(false); setIs3DLoaded(true); }} />
        ) : !is3DLoaded ? (
          /* State B: On-Demand Splash Screen with Preview Image */
          <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=85&auto=format&fit=crop')` }}
            />
            <div className="absolute inset-0 bg-[#0A0A0A]/75 backdrop-blur-xs" />

            <div className="relative z-10 text-center max-w-xl p-8 bg-[#161616]/90 border border-white/15 shadow-2xl mx-4">
              <span className="text-[0.65rem] text-[#C5A46D] uppercase tracking-widest font-semibold block mb-2">
                Three.js & React Three Fiber Engine
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                3D Luxury Walkthrough Experience
              </h2>
              <p className="text-xs text-white/70 leading-relaxed mb-6">
                Navigate between the Entrance Foyer, Living Room, Modular Kitchen, Master Suite, and Panoramic Balcony. Inspect material specifications and switch lighting modes in real-time.
              </p>

              {isLoading ? (
                <div className="space-y-3">
                  <div className="w-full bg-white/10 h-1.5 overflow-hidden rounded-full">
                    <motion.div
                      className="bg-[#C5A46D] h-full"
                      style={{ width: `${loadingProgress}%` }}
                    />
                  </div>
                  <p className="text-[0.65rem] text-[#C5A46D] uppercase tracking-widest font-mono">
                    Initializing 3D Shaders & Materials… {loadingProgress}%
                  </p>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={handleLaunch3D}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#C5A46D] text-white text-xs uppercase tracking-wider py-3.5 px-8 font-medium hover:bg-[#A8894F] shadow-lg transition-colors cursor-pointer"
                  >
                    <span>▶</span>
                    <span>Launch 3D Walkthrough</span>
                  </button>

                  <button
                    onClick={() => setUseFallbackMode(true)}
                    className="w-full sm:w-auto text-xs uppercase tracking-wider text-white/70 hover:text-white border border-white/20 py-3.5 px-6 hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    Photo Gallery Mode
                  </button>
                </div>
              )}

              <p className="text-[0.6rem] text-white/40 mt-5">
                Optimized for desktop and mobile touch navigation · 8 Detailed Room Zones
              </p>
            </div>
          </div>
        ) : (
          /* State C: Active Interactive 3D Canvas */
          <div className="relative w-full h-full">
            {/* Interactive HUD Overlay */}
            <WalkthroughHUD
              activeRoomId={activeRoomId}
              onSelectRoom={setActiveRoomId}
              lightingMode={lightingMode}
              onChangeLighting={setLightingMode}
              showHotspots={showHotspots}
              onToggleHotspots={() => setShowHotspots(!showHotspots)}
              onResetCamera={handleResetCamera}
              activeHotspot={activeHotspot}
              onCloseHotspot={() => setActiveHotspot(null)}
              modelStatus={modelStatus}
              onToggleFullscreen={handleToggleFullscreen}
              isFullscreen={isFullscreen}
              onToggleFallback={() => setUseFallbackMode(true)}
            />

            {/* Canvas */}
            <Canvas
              shadows
              camera={{
                position: currentRoom.camera.position,
                fov: 44,
                near: 0.1,
                far: 120,
              }}
              gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
            >
              <color attach="background" args={[currentLight.skyColor]} />

              {/* Dynamic Environment Lighting */}
              <ambientLight intensity={currentLight.ambientIntensity} />
              <directionalLight
                position={[12, 18, 10]}
                intensity={currentLight.directionalIntensity}
                castShadow
                shadow-mapSize={[1024, 1024]}
                color={currentLight.lightColor}
              />

              {/* Point light for evening warmth */}
              <pointLight
                position={[currentRoom.camera.target[0], 2.8, currentRoom.camera.target[2]]}
                intensity={lightingMode === 'night' ? 1.6 : 0.8}
                color="#FFE5B8"
                distance={12}
              />

              <Environment preset={lightingMode === 'daylight' ? 'city' : 'apartment'} />

              {/* Smooth Camera Rig & OrbitControls */}
              <CameraRig
                targetPosition={currentRoom.camera.position}
                targetLookAt={currentRoom.camera.target}
                controlsRef={controlsRef}
              />

              <OrbitControls
                ref={controlsRef}
                enableDamping
                dampingFactor={0.06}
                minDistance={1.8}
                maxDistance={18}
                maxPolarAngle={Math.PI / 2 + 0.05} // don't go below ground
                enablePan={true}
                touches={{
                  ONE: 1, // ROTATE
                  TWO: 2, // DOLLY_PAN
                }}
              />

              {/* Model Loader: Checks for /models/luxury-apartment.glb, falls back to 8-room suite */}
              <Suspense fallback={null}>
                <GLBModelLoader
                  lightingMode={lightingMode}
                  onModelStatusChange={setModelStatus}
                />
              </Suspense>

              {/* Clickable 3D Material Hotspots */}
              {visibleHotspots.map(hs => (
                <Hotspot
                  key={hs.id}
                  hotspot={hs}
                  onSelect={setActiveHotspot}
                />
              ))}
            </Canvas>
          </div>
        )}
      </section>

      {/* ── BLENDER GLB INTEGRATION & MODELING TRANSPARENCY ── */}
      <section className="section-padding bg-white border-b border-[#E8E0D6]">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="eyebrow">{isTe ? 'బ్లెండర్ అనుకూలత' : 'Blender & 3D Pipeline'}</span>
              <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#242424]" style={{ fontFamily: "'Playfair Display', serif" }}>
                {isTe
                  ? 'బ్లెండర్ GLB మోడల్ లోడింగ్ సిస్టమ్'
                  : 'Engineered for Blender & GLTF 2.0 Integration'
                }
              </h2>
              <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed">
                This walkthrough is designed with a production-ready model pipeline. The 3D scene currently renders our custom procedural architectural suite, and is configured to automatically detect and load your exported <strong>`luxury-apartment.glb`</strong> from the project repository.
              </p>

              <div className="space-y-3 pt-2 text-xs sm:text-sm text-[#444444]">
                <div className="flex items-start gap-2.5 p-3.5 bg-[#FAF7F2] border border-[#E8E0D6]">
                  <span className="text-[#C5A46D] font-bold">1.</span>
                  <div>
                    <strong className="block text-[#242424]">Model Location:</strong>
                    Drop your binary GLTF export into <code className="bg-[#EAE5DC] px-1 py-0.5 font-mono text-xs">public/models/luxury-apartment.glb</code>.
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3.5 bg-[#FAF7F2] border border-[#E8E0D6]">
                  <span className="text-[#C5A46D] font-bold">2.</span>
                  <div>
                    <strong className="block text-[#242424]">Materials & Textures:</strong>
                    Use standard PBR Principled BSDF shaders (Roughness, Metalness, Normal) and bake lighting into ambient occlusion for peak mobile frame rates.
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3.5 bg-[#FAF7F2] border border-[#E8E0D6]">
                  <span className="text-[#C5A46D] font-bold">3.</span>
                  <div>
                    <strong className="block text-[#242424]">Camera Hotspot Anchors:</strong>
                    The camera coordinates automatically adapt to the 8 room targets defined in <code className="bg-[#EAE5DC] px-1 py-0.5 font-mono text-xs">apartmentData.js</code>.
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#1A1A1A] text-white p-8 border border-white/10 shadow-xl">
              <span className="text-[0.65rem] text-[#C5A46D] uppercase tracking-widest block font-semibold mb-2">
                Developer & Client Transparency Note
              </span>
              <h3 className="font-serif text-xl font-semibold mb-3">
                Live Status: Procedural Architectural Suite
              </h3>
              <p className="text-xs text-white/70 leading-relaxed mb-6">
                In accordance with our strict accuracy guidelines, we clearly designate that this interactive experience currently runs on a high-detail procedural 8-room architectural framework with active camera transitions, custom lighting shaders, and material annotations.
              </p>
              <div className="p-4 bg-white/5 border border-white/10 text-xs text-white/80 space-y-1 font-mono">
                <p>Status: Ready for external GLB</p>
                <p>Path: /models/luxury-apartment.glb</p>
                <p>Compression: Draco compatible</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ROOM-BY-ROOM SPECIFICATIONS TABLE ── */}
      <section className="section-padding bg-[#F5F0E8]">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Architectural Breakdown"
            title="Apartment Room Specifications"
            subtitle="Explore the deliberate spatial allocation, surface treatments, and fixtures conceived for this luxury floor plan."
            align="center"
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ROOMS.map(room => (
              <div key={room.id} className="bg-white border border-[#E8E0D6] p-6 flex flex-col justify-between hover:border-[#C5A46D] transition-colors">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#A8894F] uppercase tracking-widest mb-1.5">
                    <span>{room.subtitle}</span>
                    <span>{room.area}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#242424] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {room.name}
                  </h3>
                  <p className="text-xs text-[#6B6B6B] leading-relaxed mb-4">
                    {room.description}
                  </p>
                  <ul className="space-y-1.5 text-[0.72rem] text-[#555555]">
                    {room.highlights.slice(0, 3).map((item, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-[#C5A46D]">▪</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 mt-6 border-t border-[#E8E0D6]">
                  <button
                    onClick={() => {
                      setActiveRoomId(room.id);
                      setIs3DLoaded(true);
                      setUseFallbackMode(false);
                      window.scrollTo({ top: 300, behavior: 'smooth' });
                    }}
                    className="text-xs uppercase tracking-wider text-[#C5A46D] hover:text-[#A8894F] font-medium flex items-center gap-1"
                  >
                    Inspect in 3D Walkthrough →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONSULTATION INQUIRY FORM ── */}
      <section className="py-20 bg-[#242424] text-white">
        <div className="container-luxury max-w-3xl text-center">
          <SectionHeading
            eyebrow={isTe ? 'మీ ఇల్లు 3Dలో చూడండి' : 'Custom 3D Simulation'}
            title={isTe ? 'మీ ప్రాపర్టీ కోసం 3D వాక్‌త్రూ కావాలా?' : 'Commission a 3D Walkthrough for Your Floor Plan'}
            subtitle="Share your 2D CAD architectural plans with our Hyderabad team. We will construct a virtual 3D replica allowing you to walk through and approve materials before fabrication."
            align="center"
            light
            className="mb-10"
          />

          <div className="bg-[#1C1C1C] p-8 border border-white/10 text-left">
            <InquiryForm defaultService="Interior Architectural Design" lightTheme={false} />
          </div>
        </div>
      </section>
    </div>
  );
}
