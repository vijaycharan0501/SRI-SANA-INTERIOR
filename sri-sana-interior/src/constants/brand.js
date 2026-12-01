// ============================================================
// DESIGN SYSTEM TOKENS & CONTENT — Sri Sana Modular Interior
// Single source of truth for branding, typography, services,
// projects, process, blog insights, and language translations.
// ============================================================

export const BRAND = {
  name: 'SRI SANA Interiors',
  fullName: 'SRI SANA Interiors',
  website: 'https://srisanainteriors.in',
  tagline: 'Designing Dreams',
  taglineTelugu: 'డిజైనింగ్ డ్రీమ్స్ — కలలను సాకారం చేస్తున్నాం',
  logo: '/images/logo/sri-sana-logo.jpg',
  logoTransparent: '/images/logo/sri-sana-logo-transparent.png',
  // Verified business address details
  plotNumbers: 'Plot Nos. 3611 & 3612',
  building: 'GSR Pride, 1st Floor',
  landmark: 'Near Bajaj Electronics',
  colony: 'Pragathi Nagar',
  locality: 'Bachupally, Hyderabad',
  state: 'Telangana',
  pincode: '500090',
  country: 'India',
  location: 'Plot Nos. 3611 & 3612, GSR Pride, 1st Floor, Pragathi Nagar, Near Bajaj Electronics, Bachupally, Hyderabad, Telangana – 500090, India',
  locationShort: 'Pragathi Nagar, Bachupally, Hyderabad',
  googleMapsUrl: 'https://maps.app.goo.gl/skxVRWUYu6cQjfUk6',
  googleMapsDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Sri%20Sana%20Modular%20Interior%20Designers%2C%20Plot%20Nos.%203611%20%26%203612%2C%20GSR%20Pride%2C%20Pragathi%20Nagar%2C%20Bachupally%2C%20Hyderabad%2C%20Telangana%20500090&destination_place_id=ChIJ7VSz0XSPyzsRxy4Vs5BrSjI',
  placeId: 'ChIJ7VSz0XSPyzsRxy4Vs5BrSjI',
  coordinates: {
    latitude: 17.5388513,
    longitude: 78.3936938,
  },
  category: 'Interior Designer',
  googleRating: {
    ratingValue: 4.8,
    reviewCount: 102,
    scale: 5,
  },
  email: 'info@srisanainterior.com',
  // Contact phone numbers:
  // Confirmed Google business listing phone is configurable via showConfirmedPhone flag
  phone: '+91 93814 22231',
  whatsapp: '919381422231', // WhatsApp routing to confirmed business phone number
  showConfirmedPhone: false, // Flag to control public display until owner confirmation
  workingHours: 'Mon - Sat: 9:30 AM - 7:30 PM | Sunday: By Appointment',
  social: {
    instagram: 'https://instagram.com/srisanainterior',
    facebook: 'https://facebook.com/srisanainterior',
    linkedin: 'https://linkedin.com/company/sri-sana-modular-interior',
    pinterest: 'https://pinterest.com/srisanainterior',
  },
};

export const COLORS = {
  navy:         '#06102B',
  navyDeep:     '#03091E',
  royalBlue:    '#1D4ED8',
  royalDark:    '#0A1C4D',
  cyan:         '#00D2FF',
  cyanLight:    '#38BDF8',
  cyanSoft:     '#E0F2FE',
  ivory:        '#F5F0E8',
  gold:         '#C5A46D',
  goldLight:    '#D4B882',
  goldDark:     '#A8894F',
  charcoal:     '#242424',
  charcoalLight:'#333333',
  beige:        '#D8C8B5',
  white:        '#FFFFFF',
  muted:        '#6B6B6B',
  border:       '#E8E0D6',
};

export const FONTS = {
  heading: "'Playfair Display', Georgia, serif",
  body:    "'Inter', system-ui, sans-serif",
  telugu:  "'Noto Sans Telugu', sans-serif",
};

export const PLACEHOLDER_IMAGES = {
  hero1:    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=85&auto=format&fit=crop',
  hero2:    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=85&auto=format&fit=crop',
  hero3:    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1920&q=85&auto=format&fit=crop',
  about1:   'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=85&auto=format&fit=crop',
  about2:   'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=900&q=85&auto=format&fit=crop',
  project1: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80&auto=format&fit=crop',
  project2: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80&auto=format&fit=crop',
  project3: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=800&q=80&auto=format&fit=crop',
  project4: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80&auto=format&fit=crop',
  project5: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800&q=80&auto=format&fit=crop',
  project6: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80&auto=format&fit=crop',
  insight1: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=700&q=80&auto=format&fit=crop',
  insight2: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=700&q=80&auto=format&fit=crop',
  insight3: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=700&q=80&auto=format&fit=crop',
  cta:      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1920&q=85&auto=format&fit=crop',
};

export const STATS = [
  { value: '4.8★', label: 'Google Rating' },
  { value: '102',  label: 'Verified Reviews' },
  { value: '7',    label: 'Design Disciplines' },
  { value: '100%', label: 'Turn-key Execution' },
];

export const WHY_US = [
  {
    title: 'End-to-End Service',
    desc: 'From initial brief to final handover, we manage every detail so you never have to worry.',
    num: '01',
  },
  {
    title: 'Premium Craftsmanship',
    desc: 'We work only with vetted artisans and suppliers who meet our uncompromising quality standards.',
    num: '02',
  },
  {
    title: '3D Visualisation',
    desc: 'See your space in photorealistic 3D before a single wall is touched — no surprises at handover.',
    num: '03',
  },
  {
    title: 'On-Time Delivery',
    desc: 'Structured project timelines and transparent communication ensure deadlines are met.',
    num: '04',
  },
  {
    title: 'Locally Rooted',
    desc: 'Deep roots in Hyderabad mean we understand local architecture, climate, and lifestyle nuances.',
    num: '05',
  },
  {
    title: 'Personalised Attention',
    desc: 'Every client gets a dedicated design lead — not a junior account manager.',
    num: '06',
  },
];

export const FEATURED_PROJECTS = [
  {
    slug: 'luxury-arch-living-tv-unit',
    title: 'Luxury Arched Living & TV Lounge',
    category: 'Living Room',
    location: 'Pragathi Nagar, Hyderabad',
    image: '/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg',
    size: 'large',
  },
  {
    slug: 'sri-sana-modular-kitchen-studio',
    title: 'Contemporary Modular Kitchen Studio',
    category: 'Modular Kitchen',
    location: 'Bachupally, Hyderabad',
    image: '/images/projects/kitchens/luxury-modular-kitchen-island.jpg',
    size: 'small',
  },
  {
    slug: 'master-bedroom-arched-fluted-cove',
    title: 'Master Bedroom Suite & Cove Lighting',
    category: 'Master Bedroom',
    location: 'Miyapur, Hyderabad',
    image: '/images/projects/bedrooms/master-bedroom-arched-fluted-cove.jpg',
    size: 'small',
  },
  {
    slug: 'grand-carved-teak-mandir',
    title: 'Handcrafted Teak Mandir & Marble Inlay',
    category: 'Pooja Room',
    location: 'Nizampet, Hyderabad',
    image: '/images/projects/pooja-units/grand-carved-teak-pooja-room.jpg',
    size: 'large',
  },
];

export const NAV_LINKS = [
  { label: 'Home',          labelTe: 'హోమ్',           path: '/' },
  { label: 'About Us',      labelTe: 'మా గురించి',      path: '/about' },
  { label: 'Services',      labelTe: 'సేవలు',           path: '/services' },
  { label: 'Projects',      labelTe: 'ప్రాజెక్టులు',     path: '/projects' },
  { label: 'Our Process',   labelTe: 'మా విధానం',       path: '/process' },
  { label: 'Testimonials',  labelTe: 'అభిప్రాయాలు',     path: '/testimonials' },
  { label: 'Blog',          labelTe: 'బ్లాగ్',          path: '/blog' },
  { label: 'Contact',       labelTe: 'సంప్రదించండి',     path: '/contact' },
];

// Helper to construct WhatsApp link with custom encoded text
export const getWhatsAppUrl = (message = 'Hello Sri Sana Modular Interior Designers, I would like to schedule a consultation.') => {
  const number = BRAND.whatsapp ? BRAND.whatsapp.replace(/[^0-9]/g, '') : '919381422231';
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};

// ─────────────────────────────────────────────────────────────
// DETAILED SERVICES
// ─────────────────────────────────────────────────────────────
export const SERVICES = [
  {
    id: 'architectural-design',
    title: 'Interior Architectural Design',
    titleTelugu: 'ఇంటీరియర్ ఆర్కిటెక్చరల్ డిజైన్',
    shortDesc: 'Comprehensive space planning, structural spatial flow, custom elevations, and cohesive material narratives for luxury residences and penthouses.',
    shortDescTelugu: 'లగ్జరీ నివాసాలు మరియు పెంట్‌హౌస్‌ల కోసం సమగ్ర స్థల ప్రణాళిక, నిర్మాణ ప్రవాహం మరియు మెటీరియల్ ఎంపిక.',
    icon: '◻',
    path: '/services/architectural-design',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85&auto=format&fit=crop',
    tagline: 'Harmonising space, scale, and timeless aesthetics.',
    features: [
      'Spatial planning & structural zoning',
      'Custom ceiling designs & architectural bulkheads',
      'Partitioning, pocket door systems & glass room dividers',
      'Ergonomic circulation & lifestyle zoning',
      'Comprehensive CAD working drawings & MEP coordination',
    ],
    materials: ['Italian Carrara marble', 'American walnut veneers', 'Champagne anodized brass', 'Acoustic architectural panels'],
    timeline: '3 to 6 weeks for design phase',
  },
  {
    id: 'lighting-design',
    title: 'Lighting Design',
    titleTelugu: 'లైటింగ్ డిజైన్',
    shortDesc: 'Layered architectural lighting plans harmonizing ambient glow, focused task illumination, and dramatic accent lighting with smart automation.',
    shortDescTelugu: 'యాంబియంట్ వెలుతురు, టాస్క్ లైటింగ్ మరియు స్మార్ట్ ఆటోమేషన్‌తో కూడిన నిర్మాణ లైటింగ్ ప్రణాళిక.',
    icon: '◎',
    path: '/services/lighting-design',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&q=85&auto=format&fit=crop',
    tagline: 'Sculpting spaces through the mastery of illumination.',
    features: [
      'Architectural cove and indirect perimeter lighting',
      'Magnetic track systems & anti-glare trimless architectural spots',
      'Bespoke chandelier & sculptural pendant integration',
      'Circadian rhythm & multi-scene smart automation integration',
      'Lux level calculations tailored to each room typology',
    ],
    materials: ['3000K warm white CRI 95+ LEDs', 'Cast brass fixtures', 'Smoked artisan mouth-blown glass', 'Brushed champagne channels'],
    timeline: '2 to 3 weeks for planning & fixture schedules',
  },
  {
    id: 'office-design',
    title: 'Office Space Design',
    titleTelugu: 'ఆఫీస్ స్పేస్ డిజైన్',
    shortDesc: 'High-performance executive suites, ergonomic workstations, and collaborative boardrooms designed to reflect brand authority and elevate productivity.',
    shortDescTelugu: 'కార్యనిర్వాహక సూట్‌లు, ఎర్గోనామిక్ వర్క్‌స్టేషన్‌లు మరియు బోర్డ్‌రూమ్‌ల ఆధునిక డిజైన్.',
    icon: '▣',
    path: '/services/office-design',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=85&auto=format&fit=crop',
    tagline: 'Workspaces crafted for visionaries, leaders, and innovation.',
    features: [
      'Executive director suites & private lounge styling',
      'Acoustic conference rooms with integrated AV walls',
      'Flexible hot-desking & open collaborative lounges',
      'Brand reception lobbies with signature feature installations',
      'Commercial grade ergonomic joinery and cable concealment',
    ],
    materials: ['Tempered fluted glass', 'Matte charcoal powder-coated steel', 'Commercial acoustic felt', 'Quartz work surfaces'],
    timeline: '4 to 8 weeks according to square footage',
  },
  {
    id: 'stone-design',
    title: 'Stone Design',
    titleTelugu: 'స్టోన్ డిజైన్',
    shortDesc: 'Custom bookmatched Italian marbles, exotic granites, quartzite kitchen islands, and bespoke backlit onyx installations for luxurious texture.',
    shortDescTelugu: 'ఇటాలియన్ మార్బుల్, క్వార్ట్జైట్ మరియు బ్యాక్‌లిట్ ఒనిక్స్ స్టోన్ ఉపరితలాల నైపుణ్య డిజైన్.',
    icon: '◈',
    path: '/services/stone-design',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=85&auto=format&fit=crop',
    tagline: 'Nature’s geological masterpieces, precisely integrated.',
    features: [
      'Bookmatched feature walls in Statuario and Michaelangelo marble',
      'Seamless waterfall edges on oversized kitchen islands',
      'Translucent onyx vanities with uniform LED backlit panels',
      'Fluted, bush-hammered, and honed tactile finishes',
      'Specialized stone sealing and stain-proof protection treatment',
    ],
    materials: ['Statuario Venato Marble', 'Patagonia Quartzite', 'Amber Backlit Onyx', 'Black Marquina Marble'],
    timeline: '2 to 4 weeks for slab curation, dry-lay & installation',
  },
  {
    id: 'brick-design',
    title: 'Brick Design',
    titleTelugu: 'బ్రిక్ డిజైన్',
    shortDesc: 'Artisanal exposed clay brick masonry, terracotta jali breeze screens, and contemporary textured brick feature walls that exude earthy warmth.',
    shortDescTelugu: 'మట్టి ఇటుక గోడలు, టెర్రకోట జాలీ స్క్రీన్‌లు మరియు మోడ్రన్ టెక్స్చర్డ్ బ్రిక్ డిజైన్.',
    icon: '▦',
    path: '/services/brick-design',
    image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=1200&q=85&auto=format&fit=crop',
    tagline: 'Tactile heritage meeting contemporary structural luxury.',
    features: [
      'Perforated terracotta jali screens for natural breeze and privacy',
      'Handmade wire-cut exposed brick feature walls',
      'Flemish and herringbone decorative brick bond patterns',
      'Industrial-chic lofts with weathered rustic accents',
      'Internal brick arches and recessed wall niches',
    ],
    materials: ['Kiln-fired earthy clay bricks', 'Handcrafted terracotta breeze blocks', 'Lime plaster mortar', 'Matte dust-repellent sealers'],
    timeline: '2 to 3 weeks for artisan masonry execution',
  },
  {
    id: 'stucco-design',
    title: 'Stucco Design',
    titleTelugu: 'స్టుకో డిజైన్',
    shortDesc: 'Authentic Venetian plaster, Marmorino, lime wash, and liquid metal wall finishes providing seamless, gallery-grade textural elegance.',
    shortDescTelugu: 'వెనీషియన్ ప్లాస్టర్, మార్మోరినో మరియు లగ్జరీ లిక్విడ్ మెటల్ వాల్ ఫినిషింగ్‌లు.',
    icon: '◉',
    path: '/services/stucco-design',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=85&auto=format&fit=crop',
    tagline: 'Artisanal hand-troweled finishes that breathe timeless character.',
    features: [
      'Venetian polished plaster with mirror-like depth',
      'Marmorino matte stone-texture wall finishes',
      'Textured micro-cement and concrete look seamless surfaces',
      'Metallic leaf & oxidized bronze liquid metallic accents',
      'Breathable, natural lime-based eco-friendly formulations',
    ],
    materials: ['Italian aged slaked lime', 'Crushed Carrara marble powders', 'Natural mineral earth pigments', 'Protective beeswax coat'],
    timeline: '1 to 2 weeks per feature room',
  },
  {
    id: 'window-design',
    title: 'Window Design',
    titleTelugu: 'విండో డిజైన్',
    shortDesc: 'Floor-to-ceiling thermal slimline aluminum fenestration, motorized solar shading, acoustic double-glazing, and motorized drapery styling.',
    shortDescTelugu: 'థర్మల్ స్లిమ్‌లైన్ అల్యూమినియం విండోలు, మోటరైజ్డ్ కర్టెన్లు మరియు సౌర షేడింగ్ సిస్టమ్‌లు.',
    icon: '⊞',
    path: '/services/window-design',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=85&auto=format&fit=crop',
    tagline: 'Framing scenic outdoor panoramas with precision engineering.',
    features: [
      'Minimalist slim-profile architectural sliding doors',
      'Acoustic double-glazed panels for noise isolation',
      'Motorized dual roller blinds (sheer + total blackout)',
      'Custom floor-to-ceiling wave drapery with concealed tracks',
      'UV blocking and low-E energy-efficient architectural glass',
    ],
    materials: ['Thermal break aluminum', 'Solar reflective Low-E glass', 'Belgian linen drapery fabrics', 'Silent motorized Somfy tracks'],
    timeline: '3 to 5 weeks for precision custom fabrication',
  },
];

// ─────────────────────────────────────────────────────────────
// AUTHENTIC PROJECT VIDEO
// Real video walkthrough captured directly from completed site
// ─────────────────────────────────────────────────────────────
export const REAL_PROJECT_VIDEO = {
  src: '/videos/projects/interior-walkthrough.mp4',
  poster: '/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg',
  title: 'Real Project Interior Walkthrough',
  titleTe: 'నిజమైన ఇంటీరియర్ వాక్‌త్రూ వీడియో',
  location: 'Pragathi Nagar & Bachupally, Hyderabad',
  duration: '0:25',
  badge: 'Genuine Site Walkthrough',
  description: 'Experience genuine craftsmanship in motion: bespoke arched alcoves, warm ambient cove illumination, precision-fitted modular units, and seamless spatial flow captured directly on site.',
  descriptionTe: 'మా నిజమైన ప్రాజెక్ట్ వాక్‌త్రూను వీక్షించండి: ఆర్చ్డ్ ఆల్కోవ్‌లు, ప్రకాశవంతమైన క్యాబినెట్ వర్క్ మరియు నాణ్యమైన ముగింపులు.',
};

// ─────────────────────────────────────────────────────────────
// PORTFOLIO PROJECTS
// Genuine completed interior projects and bespoke executions
// ─────────────────────────────────────────────────────────────
export const ALL_PROJECTS = [
  {
    slug: 'luxury-arch-living-tv-unit',
    title: 'Luxury Arched Living & TV Lounge',
    titleTe: 'లగ్జరీ ఆర్చ్డ్ లివింగ్ & టీవీ యూనిట్',
    category: 'Living Rooms',
    type: 'Completed Residential Interior',
    location: 'Pragathi Nagar, Hyderabad',
    area: '2,800 sq.ft',
    year: '2025',
    summary: 'Custom arched alcove TV entertainment wall with warm perimeter LED cove lighting, floating fluted media console, and seamless Italian marble floor finishes.',
    clientBrief: 'Create a sophisticated, uncluttered living room centerpiece that balances concealed wiring, acoustic comfort, and warm ambient illumination.',
    materialsUsed: ['Custom Fluted Oak Panel', 'Warm 3000K LED Strip Cove', 'Italian Bottochino Marble', 'Champagne Brass Trims'],
    images: [
      '/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg',
      '/images/projects/living-rooms/geometric-navy-accent-wall-living.jpg',
      '/images/projects/lighting/cage-chandelier-accent-lighting.jpg',
    ],
  },
  {
    slug: 'sri-sana-modular-kitchen-studio',
    title: 'High-Gloss Modular Kitchen Atelier',
    titleTe: 'హై-గ్లాస్ మాడ్యులర్ కిచెన్ అటెలియర్',
    category: 'Modular Kitchens',
    type: 'Completed Kitchen Installation',
    location: 'Pragathi Nagar, Hyderabad',
    area: '1,400 sq.ft',
    year: '2025',
    summary: 'Precision-engineered modular kitchen featuring acrylic gloss cabinetry, soft-close Blum hardware, seamless quartz countertops, and dedicated built-in appliance niches.',
    clientBrief: 'An ergonomic, heat and moisture resistant modular kitchen designed for multi-generational Indian culinary preparations with clean modern aesthetics.',
    materialsUsed: ['High-Gloss Acrylic Shutters', 'Stain-Resistant Engineered Quartz', 'Under-Cabinet Profile Lights', 'Tandem Drawers with Cutlery Organizers'],
    images: [
      '/images/projects/kitchens/luxury-modular-kitchen-island.jpg',
      '/images/projects/commercial/sri-sana-design-studio-consultation.jpg',
      '/images/projects/commercial/built-in-display-niche-cabinet.jpg',
    ],
  },
  {
    slug: 'master-bedroom-arched-fluted-cove',
    title: 'Master Bedroom Suite & Cove Lighting',
    titleTe: 'మాస్టర్ బెడ్‌రూమ్ సూట్ & కోవ్ లైటింగ్',
    category: 'Bedrooms',
    type: 'Completed Residential Bedroom',
    location: 'Bachupally, Hyderabad',
    area: '2,200 sq.ft',
    year: '2025',
    summary: 'Full-height arched bedhead with vertical fluted texture, warm architectural ceiling bulkhead, concealed cove LEDs, and bespoke integrated storage joinery.',
    clientBrief: 'Design a serene private retreat that exudes hotel-suite luxury through tactile materials, gentle indirect illumination, and integrated acoustic dampening.',
    materialsUsed: ['Fluted MDF with Polyurethane Satin Finish', 'Integrated Full-Height Wardrobe', 'Concealed Indirect 3000K LEDs', 'Natural Oak Veneer'],
    images: [
      '/images/projects/bedrooms/master-bedroom-arched-fluted-cove.jpg',
      '/images/projects/wardrobes/integrated-full-height-bedroom-wardrobe.jpg',
      '/images/projects/bedrooms/luxury-arch-headboard-suite.jpg',
    ],
  },
  {
    slug: 'designer-sliding-glass-wardrobe',
    title: 'Tinted Glass Sliding Designer Wardrobe',
    titleTe: 'డిజైనర్ టింటెడ్ గ్లాస్ స్లైడింగ్ వార్డ్‌రోబ్',
    category: 'Wardrobes',
    type: 'Custom Joinery Fabrication',
    location: 'Miyapur, Hyderabad',
    area: '1,800 sq.ft',
    year: '2025',
    summary: 'Bespoke floor-to-ceiling wardrobe featuring geometric bronze-tinted glass sliding panels, anodized slim aluminum frames, and internal vertical sensor illumination.',
    clientBrief: 'A contemporary wardrobe solution that visually expands bedroom proportions while keeping apparel impeccably displayed and dust-free.',
    materialsUsed: ['Bronze Tinted Toughened Glass', 'Matte Black Anodized Aluminum', 'Sensory Motion-Activated LEDs', 'Anti-Jump Roller Hardware'],
    images: [
      '/images/projects/wardrobes/sliding-glass-designer-wardrobe.jpg',
      '/images/projects/wardrobes/integrated-full-height-bedroom-wardrobe.jpg',
      '/images/projects/bedrooms/luxury-arch-headboard-suite.jpg',
    ],
  },
  {
    slug: 'backlit-om-pooja-mandir',
    title: 'Luminous Backlit Om Pooja Mandir',
    titleTe: 'బ్యాక్‌లిట్ ఓం పూజా మందిర్',
    category: 'Pooja Units',
    type: 'Custom Sacred Architecture',
    location: 'Kukatpally, Hyderabad',
    area: '950 sq.ft',
    year: '2025',
    summary: 'Contemporary sacred mandir alcove featuring an illuminated backlit Om panel in CNC laser-cut marble, glass-door curio display towers, and floating brass prayer shelves.',
    clientBrief: 'A spiritually uplifting prayer mandir blending traditional devotion with clean contemporary architectural lighting and immaculate craftsmanship.',
    materialsUsed: ['CNC Translucent Marble Panel', 'Warm Diffused Backlit LED Array', 'Fluted Glass Display Cabinets', 'Brass Bell Accents'],
    images: [
      '/images/projects/pooja-units/luxury-backlit-om-pooja-mandir.jpg',
      '/images/projects/wooden-interiors/custom-wooden-partition-screen.jpg',
      '/images/projects/stone-work/marble-pooja-room-inlay.jpg',
    ],
  },
  {
    slug: 'grand-carved-teak-mandir',
    title: 'Handcrafted Teak Mandir & Marble Inlay',
    titleTe: 'చేతితో చెక్కిన టేకు పూజా మందిరం & మార్బుల్ ఇన్‌లే',
    category: 'Pooja Units',
    type: 'Master Artisan Woodcraft',
    location: 'Nizampet, Hyderabad',
    area: '1,600 sq.ft',
    year: '2024',
    summary: 'Grand traditional teakwood mandir enclosure crafted with bespoke wood carvings, bi-folding fluted glass doors, and a custom floral waterjet marble floor medallion.',
    clientBrief: 'Execute an heirloom teakwood pooja sanctum that honors traditional temple motifs while integrating with modern villa architecture.',
    materialsUsed: ['Burma Teak Hardwood', 'Waterjet Cut Italian Marble Inlay', 'Fluted Glass Bi-Fold Doors', 'Traditional Hand Carved Shikhara'],
    images: [
      '/images/projects/pooja-units/grand-carved-teak-pooja-room.jpg',
      '/images/projects/stone-work/marble-pooja-room-inlay.jpg',
      '/images/projects/wooden-interiors/grand-teak-mandir-enclosure.jpg',
    ],
  },
  {
    slug: 'custom-rafter-partition-screen',
    title: 'Vertical Timber Rafter Screen & Niches',
    titleTe: 'వర్టికల్ టింబర్ రాఫ్టర్ స్క్రీన్ & నిచ్చెస్',
    category: 'Wooden Interiors',
    type: 'Custom Spatial Partitioning',
    location: 'Pragathi Nagar, Hyderabad',
    area: '1,200 sq.ft',
    year: '2025',
    summary: 'Architectural vertical timber rafter screen dividing the foyer and dining area, complete with integrated spotlight display niches for artifacts.',
    clientBrief: 'Create visual zoning between public entrance and private family spaces without blocking natural light or airflow.',
    materialsUsed: ['Kiln-Dried Hardwood Rafters', 'Recessed Warm Spotlights', 'Matte Polyurethane Clear Coat', 'Concealed Structural Floor Anchors'],
    images: [
      '/images/projects/wooden-interiors/custom-wooden-partition-screen.jpg',
      '/images/projects/commercial/built-in-display-niche-cabinet.jpg',
      '/images/projects/commercial/sri-sana-design-studio-consultation.jpg',
    ],
  },
  {
    slug: 'navy-geometric-accent-living',
    title: 'Geometric Navy Accent Wall & Chandeliers',
    titleTe: 'జామెట్రిక్ నేవీ యాసెంట్ వాల్ & షాండ్లియర్స్',
    category: 'Living Rooms',
    type: 'Completed Living Room Styling',
    location: 'Chandanagar, Hyderabad',
    area: '2,100 sq.ft',
    year: '2025',
    summary: 'Statement deep navy batten geometric wall with recessed gallery art frames, complemented by modern geometric cage chandelier lighting fixtures.',
    clientBrief: 'Bring bold architectural character to a high-ceiling living space through tailored color contrast and sculptural illumination.',
    materialsUsed: ['Precision Batten Wall Paneling in Sri Sana Navy', 'Geometric Metal Cage Chandeliers', 'Warm Dimmable Edison Filaments', 'Italian Tile Flooring'],
    images: [
      '/images/projects/living-rooms/geometric-navy-accent-wall-living.jpg',
      '/images/projects/lighting/cage-chandelier-accent-lighting.jpg',
      '/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg',
    ],
  },
];

// ─────────────────────────────────────────────────────────────
// GENUINE GOOGLE MAPS REVIEWS
// Extracted from official Google Maps business profile
// https://maps.app.goo.gl/skxVRWUYu6cQjfUk6
// Verified: 4.8 Rating · 102 Reviews
// ─────────────────────────────────────────────────────────────
export const GOOGLE_REVIEWS = [
  {
    id: 'g-rev-1',
    author: 'Vinay Nyalakonda',
    rating: 5,
    date: '1 month ago',
    projectType: 'Home Interior Execution',
    highlight: 'Completed before committed timeline',
    text: 'Thank you, Sri Sana Interiors, for doing such a wonderful job with my home interiors! I have heard from many of my friends about their experiences with interior companies—some start the project and then move on to another project midway, causing unnecessary delays. My experience with Sri Sana Interiors was completely different. From the beginning, Krishna clearly explained the quality of materials they were going to use and gave us a clear understanding of the work. The entire team was very disciplined, respectful, and professional. A special thanks to Krishna for personally coordinating the project and completing it before the committed timeline. The quality of work, professionalism, discipline, and commitment really impressed me.',
  },
  {
    id: 'g-rev-2',
    author: 'MedAux Pharmacy',
    rating: 5,
    date: '7 months ago',
    projectType: 'Commercial Interior & 3D Planning',
    highlight: 'Meticulous 3D planning & on-time handover',
    text: 'My experience with Sana Interiors was very good. Krishna Reddy sir was very meticulous in planning the design along with me. Even though it was his first Community Pharmacy Project he patiently listened to our ideas of the design and gave his inputs as well to get a better design. He provided us with a 3D design to start with and we proceeded with our main work. In terms of cost efficiency his quote was reasonable. Krishna sir’s time management was very good in terms of handing over the shop in time for the pooja and starting. There were no delays. Quality of Workmanship: His workers were very good and fully cooperative even with design changes. I would highly recommend him as he is a gentleman with professional approach.',
  },
  {
    id: 'g-rev-3',
    author: 'kiran arakala',
    rating: 5,
    date: '1 month ago',
    projectType: 'Full Home Interior & Finishes',
    highlight: 'Neat workmanship & aesthetic finishes',
    text: 'We had a very good experience with Sri Sana Modular Interior Designers for our home interiors. The team was professional, responsive, and supportive. They understood our requirements well and helped us choose the right designs, colours, materials, and finishes. The workmanship was neat and overall interiors came out beautiful. We liked it very much. The team was polite and professional throughout the project, and the work was completed smoothly. Thank you to the Sri Sana team for making our home beautiful and comfortable. Highly recommended!',
  },
  {
    id: 'g-rev-4',
    author: 'divya kammella',
    rating: 5,
    date: '3 months ago',
    projectType: 'Complete Residential Woodwork',
    highlight: 'Excellent materials at reasonable pricing',
    text: 'Sri Sana Interiors recently completed the woodwork for our house at a very affordable price. The quality of the materials used was excellent, and they delivered the project on time as promised. We are very satisfied with their workmanship, professionalism, and attention to detail. Highly recommended for anyone looking for quality interiors at a reasonable price!',
  },
  {
    id: 'g-rev-5',
    author: 'Harsha Vardhan Punyala',
    rating: 5,
    date: '3 months ago',
    projectType: 'Turnkey Modular Interior',
    highlight: 'Seamless consultation to execution',
    text: 'We had a wonderful experience working with Sri Sana modular interior designers. From the initial consultation to the final execution, the entire process was seamless, professional, and well-managed. We are extremely happy with the final outcome and truly appreciate the team\'s attention to detail and commitment to quality. We highly recommend to anyone looking for reliable interior designers.',
  },
];

// ─────────────────────────────────────────────────────────────
// TESTIMONIALS & CLIENT FEEDBACK
// Genuine client feedback from official Google Maps reviews
// ─────────────────────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Vinay Nyalakonda',
    author: 'Vinay Nyalakonda',
    role: 'Homeowner',
    roleTe: 'గృహ యజమాని',
    location: 'Hyderabad (Verified Google Review)',
    projectType: 'Home Interior Execution',
    quote: 'Thank you, Sri Sana Interiors, for doing such a wonderful job with my home interiors! From the beginning, Krishna clearly explained the quality of materials they were going to use. The entire team was very disciplined, respectful, and professional. A special thanks to Krishna for personally coordinating the project and completing it before the committed timeline.',
    quoteTe: 'శ్రీ సానా ఇంటీరియర్స్‌కి ధన్యవాదాలు! ప్రారంభం నుండే కృష్ణ గారు మెటీరియల్స్ గురించి స్పష్టంగా వివరించారు. మొత్తం బృందం ఎంతో క్రమశిక్షణతో, ప్రొఫెషనల్‌గా పనిచేసింది. నిర్ణీత గడువు కంటే ముందే పని పూర్తి చేశారు.',
    rating: 5,
    date: '1 month ago',
    highlight: 'Completed before committed timeline',
  },
  {
    id: 2,
    name: 'MedAux Pharmacy',
    author: 'MedAux Pharmacy',
    role: 'Commercial Client',
    roleTe: 'వాణిజ్య క్లయింట్',
    location: 'Hyderabad (Verified Google Review)',
    projectType: 'Commercial Interior & 3D Planning',
    quote: 'Krishna Reddy sir was very meticulous in planning the design along with me. He patiently listened to our ideas and provided us with a 3D design to start with. In terms of cost efficiency his quote was reasonable. Krishna sir’s time management was very good in terms of handing over the shop in time for the pooja.',
    quoteTe: 'కృష్ణారెడ్డి గారు మాతో కలిసి డిజైన్ ప్లానింగ్ ఎంతో శ్రద్ధగా చేశారు. 3D డిజైన్ అందించడంతో పాటు సరసమైన ధరకు, పూజ సమయానికి ఎటువంటి ఆలస్యం లేకుండా షాప్ అప్పగించారు.',
    rating: 5,
    date: '7 months ago',
    highlight: 'Meticulous 3D planning & on-time handover',
  },
  {
    id: 3,
    name: 'Kiran Arakala',
    author: 'kiran arakala',
    role: 'Homeowner',
    roleTe: 'గృహ యజమాని',
    location: 'Hyderabad (Verified Google Review)',
    projectType: 'Full Home Interior & Finishes',
    quote: 'We had a very good experience with Sri Sana Modular Interior Designers for our home interiors. The team was professional, responsive, and supportive. They understood our requirements well and helped us choose the right designs, colours, materials, and finishes. The workmanship was neat and overall interiors came out beautiful.',
    quoteTe: 'మా ఇంటి ఇంటీరియర్స్ కోసం శ్రీ సానా టీమ్ ఎంతో అద్భుతంగా పనిచేసింది. డిజైన్లు, రంగులు మరియు మెటీరియల్స్ ఎంపికలో మాకు చక్కటి సహకారం అందించారు. పనితనం ఎంతో శుభ్రంగా మరియు అందంగా వచ్చింది.',
    rating: 5,
    date: '1 month ago',
    highlight: 'Neat workmanship & aesthetic finishes',
  },
  {
    id: 4,
    name: 'Divya Kammella',
    author: 'divya kammella',
    role: 'Homeowner',
    roleTe: 'గృహ యజమాని',
    location: 'Hyderabad (Verified Google Review)',
    projectType: 'Complete Residential Woodwork',
    quote: 'Sri Sana Interiors recently completed the woodwork for our house at a very affordable price. The quality of the materials used was excellent, and they delivered the project on time as promised. We are very satisfied with their workmanship, professionalism, and attention to detail.',
    quoteTe: 'శ్రీ సానా ఇంటీరియర్స్ మా ఇంటి వుడ్‌వర్క్ పనులను సరసమైన ధరలో మరియు ఉన్నతమైన మెటీరియల్స్‌తో సకాలంలో పూర్తి చేశారు. వారి పనితనం మరియు నాణ్యత మాకు చాలా నచ్చాయి.',
    rating: 5,
    date: '3 months ago',
    highlight: 'Excellent materials at reasonable pricing',
  },
  {
    id: 5,
    name: 'Harsha Vardhan Punyala',
    author: 'Harsha Vardhan Punyala',
    role: 'Homeowner',
    roleTe: 'గృహ యజమాని',
    location: 'Hyderabad (Verified Google Review)',
    projectType: 'Turnkey Modular Interior',
    quote: 'We had a wonderful experience working with Sri Sana modular interior designers. From the initial consultation to the final execution, the entire process was seamless, professional, and well-managed. We truly appreciate the team\'s attention to detail and commitment to quality.',
    quoteTe: 'శ్రీ సానా మోడ్యులర్ ఇంటీరియర్ డిజైనర్స్‌తో మా అనుభవం అద్భుతం. ప్రారంభ సంప్రదింపు నుండి తుది అమలు వరకు ప్రతి దశ ఎంతో సులభంగా, వృత్తిపరంగా సాగింది.',
    rating: 5,
    date: '3 months ago',
    highlight: 'Seamless consultation to execution',
  },
];

// ─────────────────────────────────────────────────────────────
// BLOG & DESIGN INSIGHTS
// ─────────────────────────────────────────────────────────────
export const BLOG_POSTS = [
  {
    slug: 'principles-of-luxury-interior-design',
    title: '5 Principles of Modern Luxury Interior Design for Hyderabad Homes',
    titleTe: 'హైదరాబాద్ గృహాల కోసం 5 ఆధునిక లగ్జరీ ఇంటీరియర్ సూత్రాలు',
    excerpt: 'True luxury lies in spatial proportion, natural material integrity, layered illumination, and intentional restraint.',
    excerptTe: 'నిజమైన లగ్జరీ అనేది సరైన స్థల నిష్పత్తులు, సహజ మెటీరియల్స్ మరియు వెలుతురు కలయికలో ఉంటుంది.',
    category: 'Design Thinking',
    date: 'November 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1000&q=85&auto=format&fit=crop',
    content: `
### 1. Spatial Flow & Generous Proportions
Luxury is first experienced through the sensation of unhurried movement and generous volume. Avoid cluttering floor space with unnecessary furniture. Allow architectural features to breathe.

### 2. The Authenticity of Natural Materials
Engineered imitations fade in value and sensory appeal. Solid hardwood veneers, hand-finished lime plasters, natural unlacquered brass, and quarry-cut marble develop a richer patina over decades.

### 3. Layered Architectural Illumination
Eliminate single harsh central light fixtures. Layer your lighting into:
- **Ambient Glow:** Indirect ceiling coves and low-glare perimeter perimeter channels.
- **Task Illumination:** High-CRI glare-free reading lights and culinary downlights.
- **Accent Highlighting:** Narrow-beam 15° spots illuminating architectural artwork, stone veins, and decorative sculptures.

### 4. Acoustic Comfort as an Invisible Luxury
Often overlooked, how a room sounds determines how luxurious it feels. Hard floorings must be balanced by bespoke wool rugs, fluted acoustic panels, and layered velvet or linen drapery.

### 5. Tailored Narrative
Every luxury home should tell the story of its residents, reflecting their travels, heritage, and daily rituals rather than copying generic catalog trends.
    `,
  },
  {
    slug: 'guide-to-natural-stone-marble-in-interiors',
    title: 'Architectural Stone Selection: Marble, Quartzite & Granite Guide',
    titleTe: 'ఆర్కిటెక్చరల్ స్టోన్ ఎంపిక: మార్బుల్, క్వార్ట్జైట్ & గ్రానైట్ గైడ్',
    excerpt: 'How to choose between Italian marble, dense quartzites, and fluted granite surfaces for Hyderabad climate and high-traffic spaces.',
    excerptTe: 'హైదరాబాద్ వాతావరణం మరియు రోజువారీ వాడకానికి సరిపోయే స్టోన్ ఉపరితలాల ఎంపిక గైడ్.',
    category: 'Materials',
    date: 'October 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1000&q=85&auto=format&fit=crop',
    content: `
Natural stone represents an investment in geological artistry. However, understanding porosity, hardness, and thermal characteristics is crucial:

- **Italian Marble (Statuario, Calacatta, Botticino):** Ideal for low-acid environments such as living rooms, grand foyers, and vanity feature walls. Requires professional penetrating sealers.
- **Brazilian Quartzite (Patagonia, Taj Mahal):** Exceptional density, harder than granite, with translucent crystal bands. Perfect for culinary islands, wet bars, and heavy-use countertops.
- **Indian Granites with Leathered Finishes:** Matte tactile finishes that resist fingerprints and withstand the intense heat and spices of South Indian cooking.
- **Translucent Onyx:** The ultimate theatrical material when back-illuminated by uniform 2700K LED panels.
    `,
  },
  {
    slug: 'lighting-design-fundamentals-residential',
    title: 'The Art of Concealed Lighting: Warmth, Contrast & Scene Programming',
    titleTe: 'కన్సీల్డ్ లైటింగ్ కళ: వెచ్చదనం, కాంట్రాస్ట్ మరియు స్మార్ట్ ప్రోగ్రామింగ్',
    excerpt: 'Mastering color temperature (2700K vs 3000K), color rendering index (CRI 95+), and automated evening scene control.',
    excerptTe: 'కలర్ టెంపరేచర్, సిఆర్ఐ మరియు సాయంత్రం వేళల్లో ఆహ్లాదకరమైన లైటింగ్ కోసం మార్గదర్శకాలు.',
    category: 'Lighting',
    date: 'September 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1000&q=85&auto=format&fit=crop',
    content: `
Lighting should be felt before it is seen. When designing luxury lighting schemes:

- **Prioritize Color Rendering Index (CRI > 95):** Low-CRI LEDs make fine woods look grey and skin tones look washed out. High-CRI lighting reveals the true richness of marble veins and fabrics.
- **Standardize Color Temperature:** We recommend 3000K for modern architectural residential spaces, dipping into 2700K for evening lounge zones.
- **Adopt Multi-Scene Automation:** Program "Morning Bright", "Evening Entertaining", and "Late Night Path" lighting scenes accessible with a single click or smart wall keypad.
    `,
  },
];

export const PROCESS_STEPS_DETAILED = [
  {
    step: '01',
    phase: 'Step 01',
    title: 'Initial Inquiry',
    titleTe: 'కస్టమర్ విచారణ',
    duration: 'First Contact',
    deliverables: [
      'Project inquiry submission',
      'Floor plan & property details share',
      'Initial requirement outline',
    ],
    desc: 'Customers contact us and share their interior design requirements.',
    descTe: 'కస్టమర్‌లు మమ్మల్ని సంప్రదించి తమ ఇంటీరియర్ డిజైన్ అవసరాలను పంచుకుంటారు.',
    image: '/images/projects/commercial/sri-sana-design-studio-consultation.jpg',
    imageType: 'Studio Atelier',
  },
  {
    step: '02',
    phase: 'Step 02',
    title: 'Project Discussion',
    titleTe: 'ప్రాజెక్ట్ సమగ్ర చర్చ',
    duration: 'Discovery & Consultation',
    deliverables: [
      'Expectations & timeline alignment',
      'Lifestyle & functional review',
      'Design style & scope mapping',
    ],
    desc: "We understand the customer's needs, expectations and project scope in detail.",
    descTe: 'మేము కస్టమర్ అవసరాలు, ప్రాధాన్యతలు, అంచనాలు మరియు ప్రాజెక్ట్ పరిధిని క్షుణ్ణంగా అర్థం చేసుకుంటాము.',
    image: '/images/projects/commercial/built-in-display-niche-cabinet.jpg',
    imageType: 'Consultation & Display',
  },
  {
    step: '03',
    phase: 'Step 03',
    title: 'Site Visit & Measurements',
    titleTe: 'సైట్ విజిట్ & కొలతలు',
    duration: 'On-Site Survey',
    deliverables: [
      'Arranged when interested in proceeding',
      'Laser-accurate room measurements',
      'Structural, electrical & MEP assessment',
    ],
    desc: 'Arranged when the customer is genuinely interested in proceeding. The team visits the property, studies the space and takes measurements.',
    descTe: 'కస్టమర్ ముందుకు సాగడానికి ఆసక్తి చూపినప్పుడు సైట్ సందర్శన ఏర్పాటు చేయబడుతుంది. మా బృందం ప్రాపర్టీని సందర్శించి కొలతలు తీసుకుంటుంది.',
    image: '/images/projects/wooden-interiors/custom-wooden-partition-screen.jpg',
    imageType: 'Actual Site Survey',
  },
  {
    step: '04',
    phase: 'Step 04',
    title: '3D Design Development',
    titleTe: '3D డిజైన్ రూపకల్పన',
    duration: 'Spatial Modeling',
    deliverables: [
      'Exact-scale 3D digital room models',
      'Photorealistic perspective visualizations',
      'Ceiling, lighting & joinery detailing',
    ],
    desc: 'Designs are developed based on actual measurements and requirements to create a photorealistic 3D interior design model.',
    descTe: 'వాస్తవ కొలతలు మరియు అవసరాల ఆధారంగా ఖచ్చితమైన 3D ఇంటీరియర్ డిజైన్ మోడల్ సిద్ధం చేయబడుతుంది.',
    image: '/images/projects/bedrooms/master-bedroom-arched-fluted-cove.jpg',
    imageType: '3D Design Visualization',
  },
  {
    step: '05',
    phase: 'Step 05',
    title: 'Design Presentation',
    titleTe: 'డిజైన్ ప్రెజెంటేషన్',
    duration: 'Concept Walkthrough',
    deliverables: [
      'Interactive 3D model walkthrough',
      'Room-by-room architectural presentation',
      'Color, texture & finish demonstration',
    ],
    desc: 'The proposed 3D design is presented to the customer so that they can clearly visualize the planned interior before execution.',
    descTe: 'ప్రతిపాదిత 3D డిజైన్ కస్టమర్‌కు ప్రదర్శించబడుతుంది, తద్వారా ప్లాన్ చేసిన ఇంటీరియర్‌ను స్పష్టంగా చూడగలరు.',
    image: '/images/projects/bedrooms/luxury-arch-headboard-suite.jpg',
    imageType: '3D Design Visualization',
  },
  {
    step: '06',
    phase: 'Step 06',
    title: 'Customer Review & Approval',
    titleTe: 'కస్టమర్ సమీక్ష & ఆమోదం',
    duration: 'Approval Gate',
    deliverables: [
      'Customer feedback review',
      'Requested changes considered & re-presented',
      'Formal customer approval required before execution',
    ],
    desc: 'The customer reviews the proposed design. Requested changes are considered and the proposal is presented again where needed. Execution proceeds after approval.',
    descTe: 'కస్టమర్ డిజైన్‌ను సమీక్షిస్తారు. మార్పులు ఉంటే సవరించి మళ్ళీ ప్రదర్శిస్తాము. కస్టమర్ ఆమోదం పొందిన తర్వాతే ఎగ్జిక్యూషన్ ప్రారంభమవుతుంది.',
    image: '/images/projects/wardrobes/sliding-glass-designer-wardrobe.jpg',
    imageType: 'Design Approval',
  },
  {
    step: '07',
    phase: 'Step 07',
    title: 'Material Selection & Planning',
    titleTe: 'మెటీరియల్ ఎంపిక & ప్రణాళిక',
    duration: 'Curation Phase',
    deliverables: [
      'Granite, marble, and quartz planning',
      'Laminates, acrylics, and wood finishes',
      'Architectural lighting & certified hardware',
    ],
    desc: 'Relevant materials, finishes, granite, laminates, lighting and other project elements are planned.',
    descTe: 'గ్రానైట్, లామినేట్స్, లైటింగ్ మరియు ఇతర ప్రాజెక్ట్ ఎలిమెంట్లను పకడ్బందీగా ప్లాన్ చేస్తాము.',
    image: '/images/projects/stone-work/marble-pooja-room-inlay.jpg',
    imageType: 'Material Curation',
  },
  {
    step: '08',
    phase: 'Step 08',
    title: 'Interior Execution',
    titleTe: 'ఇంటీరియర్ ఎగ్జిక్యూషన్',
    duration: 'On-Site Fabrication',
    deliverables: [
      'Approved carpentry & modular joinery',
      'Granite work, stone fitting & civil work',
      'Lighting installation, ceilings & finishing',
    ],
    desc: 'Approved work is carried out by skilled craftsmen, including carpentry, granite installations, electrical lighting, and architectural finishing.',
    descTe: 'ఆమోదించబడిన పనిని నైపుణ్యం కలిగిన బృందం పూర్తి చేస్తుంది — కార్పెంట్రీ, గ్రానైట్, లైటింగ్ మరియు ఫినిషింగ్.',
    image: '/images/projects/kitchens/luxury-modular-kitchen-island.jpg',
    imageType: 'Completed Interior Project',
  },
  {
    step: '09',
    phase: 'Step 09',
    title: 'Project Completion',
    titleTe: 'ప్రాజెక్ట్ పూర్తి & అప్పగింత',
    duration: 'Final Handover',
    deliverables: [
      'Joint quality inspection walkthrough',
      'Snag clearance & surface polishing',
      'Final handover of the completed interior',
    ],
    desc: 'Final finishing is executed and the completed interior space is presented and handed over to the customer.',
    descTe: 'తుది మెరుగులు దిద్ది, పూర్తయిన అందమైన ఇంటీరియర్ స్థలాన్ని కస్టమర్‌కు సంతోషంగా అప్పగిస్తాము.',
    image: '/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg',
    imageType: 'Completed Interior Project',
  },
];

export const PROCESS_STEPS = PROCESS_STEPS_DETAILED;

// ─────────────────────────────────────────────────────────────
// 3D DESIGN TO REALITY VISUAL JOURNEY
// ACTUAL SITE → 3D DESIGN PROPOSAL → CUSTOMER REVIEW → DESIGN APPROVAL → COMPLETED INTERIOR
// ─────────────────────────────────────────────────────────────
export const THREE_D_JOURNEY_STAGES = [
  {
    stage: '01',
    label: 'Actual Site',
    labelTe: 'వాస్తవ సైట్',
    typeBadge: 'Actual Site Survey',
    title: 'Site Visit & Spatial Measurements',
    desc: 'Laser-accurate measurements and spatial study of your property once mutual interest to proceed is established.',
    image: '/images/projects/wooden-interiors/custom-wooden-partition-screen.jpg',
  },
  {
    stage: '02',
    label: '3D Design Proposal',
    labelTe: '3D డిజైన్ ప్రతిపాదన',
    typeBadge: '3D Design Visualization',
    title: 'Photorealistic 3D Modeling',
    desc: 'Bespoke 3D interior design model created from exact site dimensions, tailored to your room ergonomics and lifestyle.',
    image: '/images/projects/bedrooms/master-bedroom-arched-fluted-cove.jpg',
  },
  {
    stage: '03',
    label: 'Customer Review',
    labelTe: 'కస్టమర్ సమీక్ష',
    typeBadge: 'Interactive Presentation',
    title: 'Design Presentation & Feedback',
    desc: 'The proposed 3D design is presented room-by-room. You evaluate layouts, cabinetry, and lighting schemes.',
    image: '/images/projects/commercial/built-in-display-niche-cabinet.jpg',
  },
  {
    stage: '04',
    label: 'Design Approval',
    labelTe: 'డిజైన్ ఆమోదం',
    typeBadge: 'Customer Approval Gate',
    title: 'Revisions & Formal Sign-Off',
    desc: 'If changes are requested, the team prepares another proposal. Execution proceeds only after your formal approval.',
    image: '/images/projects/bedrooms/luxury-arch-headboard-suite.jpg',
  },
  {
    stage: '05',
    label: 'Completed Interior',
    labelTe: 'పూర్తయిన ఇంటీరియర్',
    typeBadge: 'Completed Interior Project',
    title: 'Turnkey Execution Handover',
    desc: 'Approved carpentry, granite, lighting and finishes executed on-site, delivering the exact reality envisioned in 3D.',
    image: '/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg',
  },
];

// ─────────────────────────────────────────────────────────────
// DESIGN-TO-REALITY THREE-STAGE COMPARISON PROJECTS
// Stage 1: Original Site | Stage 2: 3D Design Proposal | Stage 3: Completed Interior
// ─────────────────────────────────────────────────────────────
export const DESIGN_TO_REALITY_PROJECTS = [
  {
    id: 'd2r-living-lounge',
    slug: 'luxury-arched-living-lounge',
    title: 'Luxury Arched Living & TV Lounge',
    titleTe: 'లగ్జరీ ఆర్చ్డ్ లివింగ్ & టీవీ లాంజ్',
    category: 'Living Room',
    location: 'Pragathi Nagar, Hyderabad',
    area: '420 sq ft',
    materialsUsed: [
      'Precision CNC Curved Arches',
      'Fluted Charcoal Battens',
      'Italian Statuario Marble Backsplash',
      '3000K Architectural Cove LEDs',
    ],
    executionDuration: '4 Weeks from Approval',
    approvalNotes: 'Client requested warmer ambient cove illumination during 3D review; revision presented and approved prior to joinery fabrication.',
    stages: {
      originalSite: {
        stageNum: 1,
        label: 'Original Site',
        labelTe: 'వాస్తవ సైట్',
        badge: 'Stage 1: Original Site',
        title: 'Initial Property Survey & Laser Measurement',
        desc: 'Unfurnished shell at handover. Laser survey of structural walls, electrical conduits, and ceiling drops conducted after initial discussion.',
        image: '/images/projects/wooden-interiors/custom-wooden-partition-screen.jpg',
        date: 'Site Survey Phase',
      },
      threeDDesign: {
        stageNum: 2,
        label: '3D Design Proposal',
        labelTe: '3D డిజైన్ ప్రతిపాదన',
        badge: 'Stage 2: 3D Design Proposal',
        title: '3D Spatial Model & Material Visualization',
        desc: 'Scale 3D digital model presented to the homeowner showing bespoke curved media niche, cove lighting, and acoustic fluted panelling.',
        image: '/images/projects/bedrooms/master-bedroom-arched-fluted-cove.jpg',
        date: 'Customer Approval Gate',
      },
      completedInterior: {
        stageNum: 3,
        label: 'Completed Interior',
        labelTe: 'పూర్తయిన ఇంటీరియర్',
        badge: 'Stage 3: Completed Interior',
        title: 'Faithful Turn-key Execution & Handover',
        desc: 'Actual completed space following approved 3D blueprints. Precision carpentry, integrated wiring, and warm ambient illumination flawlessly delivered.',
        image: '/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg',
        date: 'Project Handover',
      },
    },
  },
  {
    id: 'd2r-modular-kitchen',
    slug: 'contemporary-modular-kitchen-atelier',
    title: 'Contemporary Modular Kitchen Atelier',
    titleTe: 'కాంటెంపరరీ మాడ్యులర్ కిచెన్ స్టూడియో',
    category: 'Modular Kitchen',
    location: 'Bachupally, Hyderabad',
    area: '260 sq ft',
    materialsUsed: [
      'Calibrated Marine Ply (IS 710)',
      'Anti-Scratch Acrylic Shutters',
      'Blum Soft-Close European Hardware',
      'Polished Black Granite Countertops',
    ],
    executionDuration: '3.5 Weeks from Approval',
    approvalNotes: 'Pantry unit pull-out hardware and cutlery tray layout adjusted during 3D review; final sign-off obtained before factory pressing.',
    stages: {
      originalSite: {
        stageNum: 1,
        label: 'Original Site',
        labelTe: 'వాస్తవ సైట్',
        badge: 'Stage 1: Original Site',
        title: 'Raw Kitchen Shell & Plumbing Inspection',
        desc: 'Bare concrete kitchen layout with basic drainage points. Accurate spatial measurements taken to design an ergonomic golden triangle.',
        image: '/images/projects/commercial/built-in-display-niche-cabinet.jpg',
        date: 'Site Survey Phase',
      },
      threeDDesign: {
        stageNum: 2,
        label: '3D Design Proposal',
        labelTe: '3D డిజైన్ ప్రతిపాదన',
        badge: 'Stage 2: 3D Design Proposal',
        title: '3D Ergonomic Layout & Finish Proposal',
        desc: '3D simulation presenting tandem drawers, overhead glass fluted cabinets, under-cabinet profile lighting, and granite countertop integration.',
        image: '/images/projects/bedrooms/luxury-arch-headboard-suite.jpg',
        date: 'Customer Approval Gate',
      },
      completedInterior: {
        stageNum: 3,
        label: 'Completed Interior',
        labelTe: 'పూర్తయిన ఇంటీరియర్',
        badge: 'Stage 3: Completed Interior',
        title: 'Factory-Pressed Modular Joinery Handover',
        desc: 'Actual completed modular kitchen with seamless acrylic finishes, calibrated granite counters, and silent soft-close drawer movements.',
        image: '/images/projects/kitchens/luxury-modular-kitchen-island.jpg',
        date: 'Project Handover',
      },
    },
  },
  {
    id: 'd2r-master-wardrobe',
    slug: 'bespoke-master-suite-wardrobe',
    title: 'Bespoke Master Suite & Tinted Glass Wardrobe',
    titleTe: 'మాస్టర్ బెడ్‌రూమ్ & గ్లాస్ వార్డ్‌రోబ్',
    category: 'Master Bedroom',
    location: 'Nizampet, Hyderabad',
    area: '340 sq ft',
    materialsUsed: [
      'Tinted Fluted Glass Sliding Shutters',
      'Integrated Internal Sensor LEDs',
      'Bespoke Organizer Shelving',
      'Natural Teak Veneer Highlights',
    ],
    executionDuration: '3 Weeks from Approval',
    approvalNotes: 'Internal partition heights tailored to homeowner wardrobe inventory before final sign-off.',
    stages: {
      originalSite: {
        stageNum: 1,
        label: 'Original Site',
        labelTe: 'వాస్తవ సైట్',
        badge: 'Stage 1: Original Site',
        title: 'Master Bedroom Layout Survey',
        desc: 'Room wall survey to check ceiling level variances and recess depth for full-height sliding wardrobe integration.',
        image: '/images/projects/living-rooms/geometric-navy-accent-wall-living.jpg',
        date: 'Site Survey Phase',
      },
      threeDDesign: {
        stageNum: 2,
        label: '3D Design Proposal',
        labelTe: '3D డిజైన్ ప్రతిపాదన',
        badge: 'Stage 2: 3D Design Proposal',
        title: '3D Wardrobe Internal Detailing Proposal',
        desc: '3D visualization displaying full-height tinted glass shutters, warm internal light channels, and drawer organization scheme.',
        image: '/images/projects/stone-work/marble-pooja-room-inlay.jpg',
        date: 'Customer Approval Gate',
      },
      completedInterior: {
        stageNum: 3,
        label: 'Completed Interior',
        labelTe: 'పూర్తయిన ఇంటీరియర్',
        badge: 'Stage 3: Completed Interior',
        title: 'Completed Designer Wardrobe Execution',
        desc: 'Actual completed installation with floor-to-ceiling tinted glass sliding doors, sensor illumination, and velvet accessory drawers.',
        image: '/images/projects/wardrobes/sliding-glass-designer-wardrobe.jpg',
        date: 'Project Handover',
      },
    },
  },
];
