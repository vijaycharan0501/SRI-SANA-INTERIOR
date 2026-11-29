import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PresentationControls, Environment, Html } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useApp } from '@context/AppContext';

// ── Primitive 3D room built from Three.js geometry ──
function Room() {
  const wallMat = { color: '#F5F1E9', roughness: 0.7, metalness: 0 };
  const floorMat = { color: '#DED4C5', roughness: 0.5, metalness: 0.05 };
  const goldMat  = { color: '#C2A477', roughness: 0.35, metalness: 0.6 };
  const darkMat  = { color: '#292724', roughness: 0.4, metalness: 0.2 };

  return (
    <group position={[0, -0.6, 0]}>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[9, 8]} />
        <meshStandardMaterial {...floorMat} />
      </mesh>
      {/* Back wall */}
      <mesh position={[0, 2, -4]} receiveShadow>
        <boxGeometry args={[9, 5, 0.08]} />
        <meshStandardMaterial {...wallMat} />
      </mesh>
      {/* Left wall */}
      <mesh position={[-4.5, 2, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[8, 5, 0.08]} />
        <meshStandardMaterial color="#EDE8E0" roughness={0.7} />
      </mesh>

      {/* Sofa — base */}
      <mesh position={[0, 0.25, -2.4]} castShadow>
        <boxGeometry args={[3.4, 0.55, 1.1]} />
        <meshStandardMaterial color="#786957" roughness={0.6} />
      </mesh>
      {/* Sofa back */}
      <mesh position={[0, 0.75, -2.85]} castShadow>
        <boxGeometry args={[3.4, 0.9, 0.22]} />
        <meshStandardMaterial color="#554B3E" roughness={0.6} />
      </mesh>
      {/* Sofa cushions */}
      {[-0.9, 0, 0.9].map((x, i) => (
        <mesh key={i} position={[x, 0.6, -2.38]} castShadow>
          <boxGeometry args={[1, 0.2, 0.9]} />
          <meshStandardMaterial color="#C2A477" roughness={0.5} />
        </mesh>
      ))}

      {/* Coffee table */}
      <mesh position={[0, 0.08, -0.8]} castShadow>
        <boxGeometry args={[1.8, 0.09, 0.9]} />
        <meshStandardMaterial {...darkMat} />
      </mesh>
      {[[-0.75, -0.35], [0.75, -0.35], [-0.75, 0.35], [0.75, 0.35]].map(([x, z], i) => (
        <mesh key={i} position={[x, -0.17, z + -0.8]} castShadow>
          <cylinderGeometry args={[0.025, 0.025, 0.5]} />
          <meshStandardMaterial {...darkMat} metalness={0.7} />
        </mesh>
      ))}

      {/* Floor lamp pole */}
      <mesh position={[2.6, 1.0, -1.8]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 2.6, 12]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>
      {/* Lamp shade */}
      <mesh position={[2.6, 2.4, -1.8]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.35, 0.5, 20]} />
        <meshStandardMaterial color="#FFF8F0" roughness={0.1} emissive="#FFF5E0" emissiveIntensity={0.3} />
      </mesh>
      {/* Lamp base */}
      <mesh position={[2.6, -0.25, -1.8]}>
        <cylinderGeometry args={[0.18, 0.2, 0.08, 20]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>

      {/* Side table */}
      <mesh position={[2.1, 0.3, -2.4]}>
        <cylinderGeometry args={[0.3, 0.3, 0.07, 20]} />
        <meshStandardMaterial {...darkMat} />
      </mesh>
      <mesh position={[2.1, 0.0, -2.4]}>
        <cylinderGeometry args={[0.025, 0.025, 0.65, 10]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>

      {/* Decorative wall art */}
      <mesh position={[0, 2.8, -3.93]}>
        <planeGeometry args={[1.8, 1.0]} />
        <meshStandardMaterial color="#DED4C5" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.8, -3.91]}>
        <planeGeometry args={[1.5, 0.75]} />
        <meshStandardMaterial color="#C2A477" roughness={0.8} />
      </mesh>

      {/* Vase */}
      <mesh position={[-0.4, 0.44, -0.8]}>
        <cylinderGeometry args={[0.08, 0.1, 0.7, 16]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>

      {/* Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, -1.5]}>
        <planeGeometry args={[3.5, 2]} />
        <meshStandardMaterial color="#DED4C5" roughness={0.9} />
      </mesh>
    </group>
  );
}

function CanvasLoader() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-[#C2A477] border-t-transparent animate-spin" />
        <p className="text-[#DED4C5] text-[0.68rem] tracking-widest uppercase">Loading Spatial Model…</p>
      </div>
    </Html>
  );
}

export default function Showcase3DPreview() {
  const { language } = useApp();
  const isTe = language === 'te';

  return (
    <section className="bg-[#292724] section-padding text-[#F5F1E9] border-b border-[#3A3631]" aria-labelledby="showcase-heading">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">

          {/* ── LEFT: DESIGN PHILOSOPHY & SPATIAL VISUALIZATION ── */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#C2A477]" />
              <span className="eyebrow text-[#C2A477]">
                {isTe ? 'డిజైన్ విధానం & 3D' : 'Design Philosophy · Spatial Preview'}
              </span>
            </div>

            <h2
              id="showcase-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-medium text-white mt-3 mb-6 leading-tight"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTe ? 'నిర్మాణానికి ముందే మీ స్థలాన్ని అనుభవించండి' : "Experience Every Dimension Before It Is Built"}
            </h2>

            <p className={`text-[#DED4C5]/80 text-[0.95rem] leading-[1.8] mb-8 font-light ${isTe ? 'font-telugu' : ''}`}>
              {isTe
                ? 'మా 3D ఆర్కిటెక్చరల్ విజువలైజేషన్ విధానం ప్రతి గదిని నిర్మాణానికి ముందే ఖచ్చితమైన కాంతి, సహజ కలప మరియు మార్బుల్ మెటీరియల్స్‌తో ప్రత్యక్షంగా అనుభవించేలా చేస్తుంది.'
                : 'Great architecture leaves no room for conjecture. Through real-time spatial simulation, we evaluate natural light fall, marble grain alignment, and joinery ergonomics long before on-site fabrication commences.'
              }
            </p>

            <div className="space-y-4 mb-10 border-t border-white/10 pt-6">
              {[
                { title: 'Photorealistic Architectural Volumes', desc: 'True-to-scale spatial proportions and structural bulkheads.' },
                { title: 'Material & Illumination Studies', desc: 'Day-to-night lighting simulation and stone reflectivity tests.' },
                { title: 'Zero Construction Ambiguity', desc: 'Precise millwork details mapped directly to fabrication drawings.' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C2A477] mt-2 shrink-0" />
                  <div>
                    <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-0.5">{item.title}</h4>
                    <p className="text-xs text-[#DED4C5]/70 font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link to="/showcase-3d" className="btn-primary text-xs">
                <span>{isTe ? 'పూర్తి 3D షోకేస్' : 'Explore 3D Walkthrough'}</span>
                <span>→</span>
              </Link>
              <Link
                to="/contact"
                className="btn-outline border-white/30 text-white hover:bg-white/10 text-xs"
              >
                {isTe ? 'కన్సల్టేషన్ బుక్ చేయండి' : 'Book Consultation'}
              </Link>
            </div>
          </motion.div>

          {/* ── RIGHT: INTERACTIVE 3D CANVAS FRAME ── */}
          <motion.div
            className="lg:col-span-7 relative"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            {/* Minimalist Architectural Canvas Frame */}
            <div className="relative bg-[#1C1B19] border border-white/10 overflow-hidden" style={{ height: '460px' }}>
              <Suspense fallback={null}>
                <Canvas
                  camera={{ position: [5, 3, 7], fov: 42 }}
                  shadows
                  gl={{ antialias: true }}
                >
                  <ambientLight intensity={0.6} />
                  <directionalLight
                    position={[6, 10, 6]}
                    intensity={1.1}
                    castShadow
                    shadow-mapSize={[1024, 1024]}
                  />
                  <pointLight position={[2.6, 2.2, -1.8]} intensity={1.2} color="#FFF5E0" distance={5} />
                  <Environment preset="apartment" />
                  <PresentationControls
                    global
                    rotation={[0.08, -0.15, 0]}
                    polar={[-0.3, 0.3]}
                    azimuth={[-0.8, 0.8]}
                    config={{ mass: 2, tension: 350 }}
                    snap={{ mass: 4, tension: 350 }}
                  >
                    <Suspense fallback={<CanvasLoader />}>
                      <Room />
                    </Suspense>
                  </PresentationControls>
                  <OrbitControls enablePan={false} minDistance={5} maxDistance={14} enableDamping dampingFactor={0.08} />
                </Canvas>
              </Suspense>

              {/* Minimalist Metadata Overlays */}
              <div className="absolute top-4 left-4 text-[0.62rem] text-[#DED4C5]/50 tracking-[0.2em] uppercase pointer-events-none">
                Interactive Model · Drag to Rotate
              </div>
              <div className="absolute bottom-4 right-4 text-[0.62rem] text-[#C2A477]/80 tracking-[0.2em] uppercase pointer-events-none">
                Sri Sana Spatial Preview
              </div>
            </div>

            {/* Subtle Controls Legend */}
            <div className="flex gap-6 mt-4 justify-start">
              {[['↔', 'Rotate Room'], ['⟳', 'Scroll to Zoom'], ['⊙', 'Orbit View']].map(([icon, label]) => (
                <span key={label} className="text-[0.62rem] text-[#DED4C5]/60 tracking-wider uppercase flex items-center gap-1.5">
                  <span className="text-[#C2A477]">{icon}</span> {label}
                </span>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
