import React from 'react';
import * as THREE from 'three';

export default function ApartmentProceduralScene({ lightingMode = 'evening' }) {
  // Material presets
  const beigeMarble = { color: '#EAE5DC', roughness: 0.2, metalness: 0.05 };
  const darkMarble = { color: '#2B2B2B', roughness: 0.25, metalness: 0.1 };
  const walnutWood = { color: '#3A2B20', roughness: 0.55, metalness: 0.02 };
  const champagneBrass = { color: '#C5A46D', roughness: 0.3, metalness: 0.75 };
  const ivoryFabric = { color: '#EDE8DF', roughness: 0.65, metalness: 0.0 };
  const charcoalMatte = { color: '#222222', roughness: 0.4, metalness: 0.2 };
  const plasterWall = { color: '#F6F2EC', roughness: 0.8, metalness: 0.0 };
  const glassMat = { color: '#DCE8EC', roughness: 0.1, transparent: true, opacity: 0.35 };
  const teakWood = { color: '#68452B', roughness: 0.6, metalness: 0.0 };
  const waterCyan = { color: '#C8E8EB', roughness: 0.1, transparent: true, opacity: 0.7 };

  const isNight = lightingMode === 'night';
  const coveGlow = isNight ? '#FFBF73' : '#FFE5C2';
  const coveIntensity = isNight ? 1.5 : 0.8;

  return (
    <group position={[0, -0.6, 0]}>
      {/* ─────────────────────────────────────────────────────────────
          1. MASTER FLOOR SLAB — BEIGE MARBLE FLOORING
      ───────────────────────────────────────────────────────────── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -2]} receiveShadow>
        <planeGeometry args={[30, 26]} />
        <meshStandardMaterial {...beigeMarble} />
      </mesh>

      {/* Ceiling with Recessed Bulkheads & Concealed LED Coves */}
      <group position={[0, 4.4, -2]}>
        {/* Main ceiling slab */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[30, 26]} />
          <meshStandardMaterial color="#FAF7F2" roughness={0.8} />
        </mesh>
        {/* Living room recessed bulkhead frame */}
        <mesh position={[0, -0.15, 2]}>
          <boxGeometry args={[11, 0.2, 10]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.7} />
        </mesh>
        {/* Concealed cove light strip */}
        <mesh position={[0, -0.22, 2]}>
          <boxGeometry args={[10.6, 0.04, 9.6]} />
          <meshStandardMaterial
            color="#FFF4DE"
            emissive={coveGlow}
            emissiveIntensity={coveIntensity}
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* Perimeter Exterior Walls */}
      <mesh position={[0, 2.2, -15]} receiveShadow>
        <boxGeometry args={[30, 4.6, 0.2]} />
        <meshStandardMaterial {...plasterWall} />
      </mesh>
      <mesh position={[-15, 2.2, -2]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[26, 4.6, 0.2]} />
        <meshStandardMaterial {...plasterWall} />
      </mesh>
      <mesh position={[15, 2.2, -2]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[26, 4.6, 0.2]} />
        <meshStandardMaterial {...plasterWall} />
      </mesh>

      {/* ─────────────────────────────────────────────────────────────
          ZONE 1: ENTRANCE FOYER [-10, 0, 2]
      ───────────────────────────────────────────────────────────── */}
      <group position={[-10, 0, 2]}>
        {/* Marble border inlay */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
          <planeGeometry args={[4.5, 4.5]} />
          <meshStandardMaterial {...darkMarble} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
          <planeGeometry args={[3.8, 3.8]} />
          <meshStandardMaterial {...beigeMarble} />
        </mesh>
        {/* Smoked oak console table */}
        <mesh position={[0, 0.85, -2]}>
          <boxGeometry args={[2.4, 0.08, 0.6]} />
          <meshStandardMaterial {...walnutWood} />
        </mesh>
        {/* Brass console legs */}
        {[[-1, -0.45], [1, -0.45], [-1, 0.15], [1, 0.15]].map(([x, z], i) => (
          <mesh key={i} position={[x, 0.42, z + -1.8]}>
            <cylinderGeometry args={[0.02, 0.02, 0.84]} />
            <meshStandardMaterial {...champagneBrass} />
          </mesh>
        ))}
        {/* Bronze architectural round mirror */}
        <mesh position={[0, 2.4, -2.15]}>
          <cylinderGeometry args={[0.9, 0.9, 0.04, 32]} rotation={[Math.PI / 2, 0, 0]} />
          <meshStandardMaterial color="#B08D57" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Decorative ceramic vessel */}
        <mesh position={[0.7, 1.1, -2]}>
          <cylinderGeometry args={[0.1, 0.16, 0.4, 16]} />
          <meshStandardMaterial color="#EDE8DF" roughness={0.3} />
        </mesh>
      </group>

      {/* ─────────────────────────────────────────────────────────────
          ZONE 2: LUXURY LIVING ROOM [0, 0, 0]
      ───────────────────────────────────────────────────────────── */}
      <group position={[0, 0, 0]}>
        {/* Statuario Marble Feature TV Wall */}
        <mesh position={[0, 2.2, -4.9]} receiveShadow>
          <boxGeometry args={[6.5, 4.2, 0.08]} />
          <meshStandardMaterial color="#F7F6F2" roughness={0.18} metalness={0.06} />
        </mesh>
        {/* Wall Backlight LED Halo */}
        <mesh position={[0, 2.2, -4.95]}>
          <boxGeometry args={[6.7, 4.35, 0.02]} />
          <meshStandardMaterial emissive={coveGlow} emissiveIntensity={1.2} />
        </mesh>
        {/* Fluted walnut panel wings */}
        <mesh position={[-4.2, 2.2, -4.85]}>
          <boxGeometry args={[1.8, 4.2, 0.06]} />
          <meshStandardMaterial {...walnutWood} />
        </mesh>
        <mesh position={[4.2, 2.2, -4.85]}>
          <boxGeometry args={[1.8, 4.2, 0.06]} />
          <meshStandardMaterial {...walnutWood} />
        </mesh>
        {/* Floating Low TV Console */}
        <mesh position={[0, 0.4, -4.5]}>
          <boxGeometry args={[4.8, 0.35, 0.6]} />
          <meshStandardMaterial {...walnutWood} />
        </mesh>
        {/* Slimline OLED TV Screen */}
        <mesh position={[0, 1.8, -4.82]}>
          <boxGeometry args={[3.2, 1.8, 0.04]} />
          <meshStandardMaterial color="#0A0A0A" roughness={0.1} metalness={0.8} />
        </mesh>

        {/* Curved Ivory Bouclé Sofa */}
        <mesh position={[0, 0.32, -1.8]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.6, 1.3]} />
          <meshStandardMaterial {...ivoryFabric} />
        </mesh>
        <mesh position={[0, 0.85, -2.4]} castShadow>
          <boxGeometry args={[4.4, 0.95, 0.28]} />
          <meshStandardMaterial {...ivoryFabric} />
        </mesh>
        {/* Accent cushions */}
        {[-1.4, -0.4, 0.6, 1.4].map((x, i) => (
          <mesh key={i} position={[x, 0.7, -1.8]} castShadow>
            <boxGeometry args={[0.65, 0.25, 0.65]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#C5A46D' : '#3A2B20'} roughness={0.5} />
          </mesh>
        ))}

        {/* Dual Tier Coffee Table */}
        <mesh position={[-0.4, 0.2, 0.2]} castShadow>
          <cylinderGeometry args={[0.7, 0.7, 0.08, 32]} />
          <meshStandardMaterial {...darkMarble} />
        </mesh>
        <mesh position={[0.6, 0.28, 0.5]} castShadow>
          <cylinderGeometry args={[0.5, 0.5, 0.06, 32]} />
          <meshStandardMaterial {...champagneBrass} />
        </mesh>

        {/* Architectural Wool Rug */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, -0.8]} receiveShadow>
          <planeGeometry args={[5.2, 4.0]} />
          <meshStandardMaterial color="#DDD5C7" roughness={0.9} />
        </mesh>

        {/* Minimal Floor Lamp with Warm Light */}
        <mesh position={[2.6, 1.2, -1.2]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 2.4, 12]} />
          <meshStandardMaterial {...champagneBrass} />
        </mesh>
        <mesh position={[2.6, 2.3, -1.2]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.3, 0.4, 16]} />
          <meshStandardMaterial
            color="#FFF8E7"
            emissive={coveGlow}
            emissiveIntensity={isNight ? 1.5 : 0.6}
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* ─────────────────────────────────────────────────────────────
          ZONE 3: DINING ROOM [6.5, 0, 0]
      ───────────────────────────────────────────────────────────── */}
      <group position={[6.5, 0, 0]}>
        {/* Calacatta Marble Dining Table */}
        <mesh position={[0, 0.74, 0]} castShadow>
          <boxGeometry args={[2.8, 0.08, 1.4]} />
          <meshStandardMaterial color="#F5F3EC" roughness={0.15} metalness={0.05} />
        </mesh>
        {/* Fluted brass pedestal base */}
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.35, 0.45, 0.7, 24]} />
          <meshStandardMaterial {...champagneBrass} />
        </mesh>
        {/* 6 Upholstered Dining Chairs */}
        {[[-0.9, -0.9], [0, -0.9], [0.9, -0.9], [-0.9, 0.9], [0, 0.9], [0.9, 0.9]].map(([x, z], i) => (
          <group key={i} position={[x, 0, z]}>
            <mesh position={[0, 0.45, 0]}>
              <boxGeometry args={[0.45, 0.06, 0.45]} />
              <meshStandardMaterial {...ivoryFabric} />
            </mesh>
            <mesh position={[0, 0.75, z > 0 ? 0.2 : -0.2]}>
              <boxGeometry args={[0.45, 0.55, 0.06]} />
              <meshStandardMaterial {...ivoryFabric} />
            </mesh>
            <mesh position={[0, 0.22, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.44]} />
              <meshStandardMaterial {...champagneBrass} />
            </mesh>
          </group>
        ))}

        {/* Suspended Brass Chandelier */}
        <mesh position={[0, 2.8, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 1.4]} />
          <meshStandardMaterial {...champagneBrass} />
        </mesh>
        <mesh position={[0, 2.1, 0]}>
          <boxGeometry args={[2.2, 0.04, 0.2]} />
          <meshStandardMaterial {...champagneBrass} />
        </mesh>
        {[-0.8, -0.3, 0.3, 0.8].map((x, i) => (
          <mesh key={i} position={[x, 1.95, 0]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color="#FFF" emissive="#FFE5B8" emissiveIntensity={1.2} />
          </mesh>
        ))}
      </group>

      {/* ─────────────────────────────────────────────────────────────
          ZONE 4: MODULAR KITCHEN [11.5, 0, -3]
      ───────────────────────────────────────────────────────────── */}
      <group position={[11.5, 0, -3]}>
        {/* Patagonia Quartzite Waterfall Island */}
        <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.2, 0.92, 1.2]} />
          <meshStandardMaterial color="#E8E2D5" roughness={0.2} metalness={0.08} />
        </mesh>
        {/* Waterfall End Leg */}
        <mesh position={[1.55, 0.46, 0]} castShadow>
          <boxGeometry args={[0.1, 0.92, 1.2]} />
          <meshStandardMaterial color="#E8E2D5" roughness={0.2} />
        </mesh>

        {/* Matte Charcoal Tall Cabinets Back Wall */}
        <mesh position={[0, 2.2, -3.2]}>
          <boxGeometry args={[4.2, 4.4, 0.7]} />
          <meshStandardMaterial {...charcoalMatte} />
        </mesh>
        {/* Integrated Oven Niche */}
        <mesh position={[0.6, 1.4, -2.82]}>
          <boxGeometry args={[0.65, 0.65, 0.05]} />
          <meshStandardMaterial color="#111" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* 2 Modern Bar Stools */}
        {[-0.6, 0.6].map((x, i) => (
          <group key={i} position={[x, 0, 1.0]}>
            <mesh position={[0, 0.65, 0]}>
              <cylinderGeometry args={[0.22, 0.22, 0.06, 24]} />
              <meshStandardMaterial {...walnutWood} />
            </mesh>
            <mesh position={[0, 0.32, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.64]} />
              <meshStandardMaterial {...charcoalMatte} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ─────────────────────────────────────────────────────────────
          ZONE 5: MASTER BEDROOM [-6.5, 0, -9]
      ───────────────────────────────────────────────────────────── */}
      <group position={[-6.5, 0, -9]}>
        {/* Smoked oak herringbone flooring section */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]}>
          <planeGeometry args={[7, 7.5]} />
          <meshStandardMaterial {...walnutWood} />
        </mesh>

        {/* King Sized Bed & Upholstered Base */}
        <mesh position={[0, 0.35, -2]} castShadow receiveShadow>
          <boxGeometry args={[2.4, 0.5, 2.6]} />
          <meshStandardMaterial {...ivoryFabric} />
        </mesh>
        {/* Headboard Wall with Brass Inlays */}
        <mesh position={[0, 1.6, -3.35]}>
          <boxGeometry args={[4.2, 2.4, 0.1]} />
          <meshStandardMaterial color="#30261E" roughness={0.65} />
        </mesh>
        {/* Brass accent vertical lines */}
        {[-1.2, 0, 1.2].map((x, i) => (
          <mesh key={i} position={[x, 1.6, -3.28]}>
            <boxGeometry args={[0.02, 2.4, 0.02]} />
            <meshStandardMaterial {...champagneBrass} />
          </mesh>
        ))}

        {/* Bed Pillows */}
        {[-0.6, 0.6].map((x, i) => (
          <mesh key={i} position={[x, 0.72, -2.8]}>
            <boxGeometry args={[0.7, 0.2, 0.45]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.7} />
          </mesh>
        ))}

        {/* Floating Cantilevered Nightstands */}
        {[-1.8, 1.8].map((x, i) => (
          <mesh key={i} position={[x, 0.45, -3.1]}>
            <boxGeometry args={[0.6, 0.12, 0.45]} />
            <meshStandardMaterial {...darkMarble} />
          </mesh>
        ))}
      </group>

      {/* ─────────────────────────────────────────────────────────────
          ZONE 6: GUEST BEDROOM [3.5, 0, -9]
      ───────────────────────────────────────────────────────────── */}
      <group position={[3.5, 0, -9]}>
        {/* Queen Bed */}
        <mesh position={[0, 0.35, -2]} castShadow>
          <boxGeometry args={[2.0, 0.45, 2.3]} />
          <meshStandardMaterial color="#D6CEBF" roughness={0.6} />
        </mesh>
        {/* Stucco Feature Accent Wall */}
        <mesh position={[0, 1.6, -3.2]}>
          <boxGeometry args={[3.8, 2.4, 0.08]} />
          <meshStandardMaterial color="#E8E2D8" roughness={0.85} />
        </mesh>
        {/* Floating Study Desk */}
        <mesh position={[2.1, 0.75, -1]}>
          <boxGeometry args={[0.6, 0.06, 1.6]} />
          <meshStandardMaterial {...walnutWood} />
        </mesh>
      </group>

      {/* ─────────────────────────────────────────────────────────────
          ZONE 7: LUXURY BATHROOM [-12, 0, -9]
      ───────────────────────────────────────────────────────────── */}
      <group position={[-12, 0, -9]}>
        {/* Grey Marble Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.007, 0]}>
          <planeGeometry args={[4.5, 6]} />
          <meshStandardMaterial {...darkMarble} />
        </mesh>
        {/* Freestanding Stone Soaking Tub */}
        <mesh position={[0.5, 0.45, -1.8]} castShadow>
          <cylinderGeometry args={[0.65, 0.5, 0.65, 32]} />
          <meshStandardMaterial color="#F0ECE4" roughness={0.2} />
        </mesh>
        {/* Floating Vanity Counter with Undermount Sink */}
        <mesh position={[-1.2, 0.85, 0.5]}>
          <boxGeometry args={[1.6, 0.25, 0.6]} />
          <meshStandardMaterial {...darkMarble} />
        </mesh>
        {/* Backlit LED Mirror */}
        <mesh position={[-1.2, 1.8, 0.78]}>
          <boxGeometry args={[1.4, 1.1, 0.04]} />
          <meshStandardMaterial color="#C8D4DC" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Frameless Glass Shower Enclosure */}
        <mesh position={[1.4, 1.4, 1.2]}>
          <boxGeometry args={[0.04, 2.8, 1.8]} />
          <meshStandardMaterial {...glassMat} />
        </mesh>
      </group>

      {/* ─────────────────────────────────────────────────────────────
          ZONE 8: PANORAMIC BALCONY [0, 0, 8]
      ───────────────────────────────────────────────────────────── */}
      <group position={[0, 0, 8]}>
        {/* Teak Wood Decking Flooring */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0]}>
          <planeGeometry args={[14, 5]} />
          <meshStandardMaterial {...teakWood} />
        </mesh>

        {/* Structural Glass Railing */}
        <mesh position={[0, 0.6, 2.45]}>
          <boxGeometry args={[14, 1.2, 0.04]} />
          <meshStandardMaterial {...glassMat} />
        </mesh>
        {/* Champagne brass top railing bar */}
        <mesh position={[0, 1.22, 2.45]}>
          <cylinderGeometry args={[0.03, 0.03, 14]} rotation={[0, 0, Math.PI / 2]} />
          <meshStandardMaterial {...champagneBrass} />
        </mesh>

        {/* Outdoor Lounge Armchairs & Low Table */}
        <mesh position={[-2.2, 0.35, 0]} castShadow>
          <boxGeometry args={[0.9, 0.5, 0.85]} />
          <meshStandardMaterial color="#3A3A3A" roughness={0.7} />
        </mesh>
        <mesh position={[2.2, 0.35, 0]} castShadow>
          <boxGeometry args={[0.9, 0.5, 0.85]} />
          <meshStandardMaterial color="#3A3A3A" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.45, 0.45, 0.1, 24]} />
          <meshStandardMaterial {...walnutWood} />
        </mesh>

        {/* Botanical Planter Box */}
        <mesh position={[-5.5, 0.4, 1.8]}>
          <boxGeometry args={[2.2, 0.6, 0.5]} />
          <meshStandardMaterial {...charcoalMatte} />
        </mesh>
        <mesh position={[-5.5, 0.8, 1.8]}>
          <boxGeometry args={[2.0, 0.3, 0.4]} />
          <meshStandardMaterial color="#2E5A36" roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
}
