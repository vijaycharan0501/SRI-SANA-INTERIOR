// ============================================================
// 3D APARTMENT WALKTHROUGH DATA — Sri Sana Modular Interior
// Rooms, camera viewpoints, architectural notes, and hotspots
// ============================================================

export const ROOMS = [
  {
    id: 'foyer',
    name: 'Entrance Foyer',
    nameTe: 'ప్రవేశ ద్వారం / ఫోయర్',
    subtitle: 'The Grand Prelude',
    camera: {
      position: [-10, 3.5, 4],
      target: [-10, 1.2, 0],
    },
    area: '180 sq.ft',
    highlights: [
      'Statuario marble floor border inlay',
      'Fluted smoked oak console with brass legs',
      'Concealed warm 3000K LED perimeter cove',
      'Tinted bronze architectural full-height mirror',
    ],
    description: 'A formal vestibule creating an immediate aura of luxury and transitional serenity before entering the open living zones.',
  },
  {
    id: 'living',
    name: 'Luxury Living Room',
    nameTe: 'విలాసవంతమైన లివింగ్ రూమ్',
    subtitle: 'Heart of the Residence',
    camera: {
      position: [0, 4.2, 6.5],
      target: [0, 1.2, 0],
    },
    area: '480 sq.ft',
    highlights: [
      'Bookmatched Italian marble feature wall',
      'Acoustic American walnut vertical battens',
      'Curved modular sofa in ivory textured bouclé',
      'Recessed trimless architectural magnetic spot track',
    ],
    description: 'A spacious living pavilion celebrating high ceilings, expansive light, tactile stone finishes, and uncompromised seating comfort.',
  },
  {
    id: 'dining',
    name: 'Dining Room',
    nameTe: 'డైనింగ్ రూమ్',
    subtitle: 'Convivial Elegance',
    camera: {
      position: [6.5, 3.8, 4.5],
      target: [6.5, 1.2, 0],
    },
    area: '260 sq.ft',
    highlights: [
      '8-seater Calacatta gold marble dining table',
      'Custom suspended champagne brass linear chandelier',
      'Backlit fluted glass wine display cabinet',
      'Venetian stucco finished accent wall',
    ],
    description: 'Strategically positioned between the culinary center and living lounge for effortless family dining and formal entertaining.',
  },
  {
    id: 'kitchen',
    name: 'Modular Kitchen',
    nameTe: 'ఆధునిక మాడ్యులర్ కిచెన్',
    subtitle: 'Culinary Precision',
    camera: {
      position: [11.5, 3.6, -1],
      target: [11.5, 1.4, -4.5],
    },
    area: '240 sq.ft',
    highlights: [
      'Seamless Patagonia quartzite waterfall island',
      'Matte charcoal anti-fingerprint acrylic cabinetry',
      'Imported Blum tip-on servo-drive hardware',
      'Concealed dual-duct exhaust and integrated appliances',
    ],
    description: 'An ergonomic German-spec modular kitchen combining dry show pantry aesthetics with high-performance wet cooking zones.',
  },
  {
    id: 'master-bedroom',
    name: 'Master Bedroom',
    nameTe: 'మాస్టర్ బెడ్‌రూమ్',
    subtitle: 'Private Sanctuary',
    camera: {
      position: [-6.5, 3.6, -6.5],
      target: [-6.5, 1.3, -10.5],
    },
    area: '380 sq.ft',
    highlights: [
      'King-sized custom headboard with brushed brass inlays',
      'Herringbone smoked oak hardwood flooring',
      'Walk-in wardrobe with tinted glass & sensor LEDs',
      'Floating bedside cantilevered marble tables',
    ],
    description: 'A deeply peaceful personal haven designed for restorative rest, acoustic isolation, and understated opulence.',
  },
  {
    id: 'guest-bedroom',
    name: 'Guest Bedroom',
    nameTe: 'గెస్ట్ బెడ్‌రూమ్',
    subtitle: 'Refined Hospitality',
    camera: {
      position: [3.5, 3.4, -7],
      target: [3.5, 1.2, -10.5],
    },
    area: '240 sq.ft',
    highlights: [
      'Tactile linen-textured stucco feature wall',
      'Built-in floating work-from-home study desk',
      'Minimalist sliding door wardrobe with integrated mirrors',
      'Warm indirect reading pendants',
    ],
    description: 'Thoughtfully appointed to offer visiting family and guests the quiet comforts of a bespoke boutique hotel suite.',
  },
  {
    id: 'bathroom',
    name: 'Luxury Bathroom',
    nameTe: 'లగ్జరీ బాత్‌రూమ్',
    subtitle: 'Spa-Inspired Wellness',
    camera: {
      position: [-11, 3.2, -7],
      target: [-11, 1.2, -10],
    },
    area: '140 sq.ft',
    highlights: [
      'Full-height bookmatched grey marble wall cladding',
      'Freestanding composite stone soaking tub',
      'Brushed champagne gold thermostatic rain shower',
      'Floating vanity with backlit anti-fog illuminated mirror',
    ],
    description: 'A five-star wellness retreat featuring seamless frameless glass, concealed linear drainage, and spa-grade fittings.',
  },
  {
    id: 'balcony',
    name: 'Panoramic Balcony',
    nameTe: 'విశాలమైన బాల్కనీ',
    subtitle: 'Skyline Overlook',
    camera: {
      position: [0, 2.8, 12],
      target: [0, 1.1, 7],
    },
    area: '210 sq.ft',
    highlights: [
      'Weather-resistant teak deck flooring tiles',
      'Frameless architectural structural glass railing',
      'Lush vertical botanical green planter wall',
      'Outdoor lounge armchairs with weather-shield fabric',
    ],
    description: 'Extends the interior living area outdoors, framing open panoramic skyline views across Hyderabad with private greenery.',
  },
];

// Hotspot annotations placed in 3D world space
export const HOTSPOTS = [
  {
    id: 'hs-marble',
    roomId: 'living',
    position: [-1.8, 1.6, -1.8],
    title: 'Italian Statuario Marble',
    category: 'Stone Surface',
    specs: 'Bookmatched 20mm quarry-cut Italian Statuario marble with honed matte sealer for anti-glare reflection.',
  },
  {
    id: 'hs-wood',
    roomId: 'living',
    position: [2.2, 2.4, -2.4],
    title: 'Acoustic Fluted Walnut',
    category: 'Wall Joinery',
    specs: 'Solid American walnut fluted architectural paneling with integrated acoustic dampening felt backing.',
  },
  {
    id: 'hs-cove',
    roomId: 'living',
    position: [0, 3.8, -0.5],
    title: 'Concealed LED Cove (3000K)',
    category: 'Lighting Design',
    specs: 'Continuous 3000K warm white CRI 97+ architectural cove system producing zero hot spots.',
  },
  {
    id: 'hs-island',
    roomId: 'kitchen',
    position: [11.5, 1.5, -4.2],
    title: 'Patagonia Quartzite Island',
    category: 'Kitchen Island',
    specs: 'Exotic Brazilian Patagonia quartzite with mitred 60mm waterfall edge and stain-proof nano coating.',
  },
  {
    id: 'hs-dining-table',
    roomId: 'dining',
    position: [6.5, 1.3, 0],
    title: 'Calacatta Gold Dining Slab',
    category: 'Custom Furniture',
    specs: 'Custom fabricated 8-seater oval marble dining table supported on champagne brushed brass fluted base.',
  },
  {
    id: 'hs-bed-headboard',
    roomId: 'master-bedroom',
    position: [-6.5, 1.8, -12],
    title: 'Upholstered Velvet Wall',
    category: 'Bedroom Feature',
    specs: 'Floor-to-ceiling segmented velvet acoustic headboard accented with brushed champagne gold PVD channels.',
  },
  {
    id: 'hs-bath-tub',
    roomId: 'bathroom',
    position: [-11, 0.9, -10.5],
    title: 'Cast Stone Soaking Tub',
    category: 'Sanitary Architecture',
    specs: 'Monolithic matte white composite stone freestanding tub paired with floor-mounted brushed gold faucet.',
  },
  {
    id: 'hs-balcony-deck',
    roomId: 'balcony',
    position: [0, 0.3, 8],
    title: 'Burma Teak Outdoor Decking',
    category: 'Outdoor Architecture',
    specs: 'Kiln-dried interlocking Burmese teak deck tiles treated with marine-grade UV and rain resistant oil.',
  },
];

export const LIGHTING_MODES = [
  {
    id: 'daylight',
    name: 'Daylight',
    icon: '☀️',
    ambientIntensity: 0.85,
    directionalIntensity: 1.4,
    skyColor: '#F7F4EE',
    lightColor: '#FFFBF2',
  },
  {
    id: 'evening',
    name: 'Warm Evening',
    icon: '🌇',
    ambientIntensity: 0.45,
    directionalIntensity: 0.7,
    skyColor: '#E6D7C3',
    lightColor: '#FFE7C2',
  },
  {
    id: 'night',
    name: 'Dramatic Night',
    icon: '🌙',
    ambientIntensity: 0.22,
    directionalIntensity: 0.3,
    skyColor: '#1A1A24',
    lightColor: '#FFDCA8',
  },
];
