import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useApp } from '@context/AppContext';

export const PROVIDED_SERVICES = [
  {
    id: 'architectural-design',
    number: '01',
    title: 'Interior Architectural Design',
    titleTe: 'ఇంటీరియర్ ఆర్కిటెక్చరల్ డిజైన్',
    shortDesc: 'Comprehensive space planning, structural spatial flow, custom false ceiling concepts, and cohesive CAD working drawings.',
    shortDescTe: 'సమగ్ర స్థల ప్రణాళిక, నిర్మాణ లేఅవుట్, ఫాల్స్ సీలింగ్ కాన్సెప్ట్‌లు మరియు CAD వర్కింగ్ డ్రాయింగ్‌లు.',
    image: '/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg',
    path: '/services/architectural-design',
    highlight: 'Spatial Planning & Ceilings',
  },
  {
    id: 'modular-kitchens-joinery',
    number: '02',
    title: 'Modular Kitchens & Wardrobes',
    titleTe: 'మాడ్యులర్ కిచెన్‌లు & వార్డ్‌రోబ్‌లు',
    shortDesc: 'Factory-pressed calibrated marine ply, anti-scratch acrylic finishes, tandem drawers, and certified European soft-close joinery.',
    shortDescTe: 'ఫ్యాక్టరీ-ఫినిష్డ్ మెరైన్ ప్లై, యాక్రిలిక్ షట్టర్లు మరియు యూరోపియన్ సాఫ్ట్-క్లోజ్ హార్డ్‌వేర్.',
    image: '/images/projects/kitchens/sri-sana-modular-kitchen-atelier.jpg',
    path: '/services/architectural-design',
    highlight: 'IS 710 Calibrated Joinery',
  },
  {
    id: 'lighting-design',
    number: '03',
    title: 'Architectural Lighting Design',
    titleTe: 'లైటింగ్ డిజైన్',
    shortDesc: 'Layered 3000K warm ambient cove illumination, anti-glare architectural spots, profile LED channels, and scene automation.',
    shortDescTe: '3000K వెచ్చని కోవ్ లైటింగ్, ప్రొఫైల్ ఎల్ఈడీలు మరియు స్మార్ట్ లైటింగ్ ప్లాన్స్.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=900&q=85&auto=format&fit=crop',
    path: '/services/lighting-design',
    highlight: 'Warm 3000K Illumination',
  },
  {
    id: 'stone-design',
    number: '04',
    title: 'Stone & Granite Design',
    titleTe: 'స్టోన్ & గ్రానైట్ డిజైన్',
    shortDesc: 'Precision granite kitchen countertops, bookmatched marble feature walls, seamless waterfall edges, and stone CNC wall inlays.',
    shortDescTe: 'కాలిబ్రేటెడ్ గ్రానైట్ కౌంటర్‌టాప్‌లు, ఇటాలియన్ మార్బుల్ మరియు రాతి క్లాడింగ్ వర్క్.',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=85&auto=format&fit=crop',
    path: '/services/stone-design',
    highlight: 'Natural Granite & Marble',
  },
  {
    id: 'stucco-design',
    number: '05',
    title: 'Stucco & Wall Finishes',
    titleTe: 'స్టుకో & వాల్ ఫినిషింగ్స్',
    shortDesc: 'Hand-troweled Venetian plasters, fluted charcoal wall battens, acoustic micro-cement, and tactile architectural surfaces.',
    shortDescTe: 'వెనీషియన్ ప్లాస్టర్, ఫ్లూటెడ్ ప్యానెల్స్ మరియు ఆర్కిటెక్చరల్ వాల్ టెక్స్చర్‌లు.',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900&q=85&auto=format&fit=crop',
    path: '/services/stucco-design',
    highlight: 'Textured Surface Art',
  },
  {
    id: 'window-design',
    number: '06',
    title: 'Window & Fenestration Design',
    titleTe: 'విండో & ఫెనెస్ట్రేషన్ డిజైన్',
    shortDesc: 'Acoustic thermal glazing, tinted fluted glass sliding partitions, slimline framing, and integrated motorized drapery tracks.',
    shortDescTe: 'అకౌస్టిక్ గ్లేజింగ్, టింటెడ్ ఫ్లూటెడ్ గ్లాస్ పార్టిషన్లు మరియు మోడ్రన్ ఫ్రేమింగ్.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=85&auto=format&fit=crop',
    path: '/services/window-design',
    highlight: 'Acoustic & Fluted Glass',
  },
  {
    id: 'office-design',
    number: '07',
    title: 'Commercial & Office Design',
    titleTe: 'కమర్షియల్ & ఆఫీస్ డిజైన్',
    shortDesc: 'High-performance executive director suites, collaborative boardrooms, ergonomic workstations, and brand reception ateliers.',
    shortDescTe: 'ఎగ్జిక్యూటివ్ సూట్‌లు, కాన్ఫరెన్స్ రూమ్‌లు మరియు ఎర్గోనామిక్ వర్క్‌స్టేషన్‌లు.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=85&auto=format&fit=crop',
    path: '/services/office-design',
    highlight: 'Executive Workspaces',
  },
];

export default function ServicesSection() {
  const { language } = useApp();
  const isTe = language === 'te';

  return (
    <section
      id="provided-services"
      className="bg-[#F5EFE6] section-padding border-b border-[#D8CFBF] relative overflow-hidden"
      aria-labelledby="services-heading"
    >
      <div className="container-luxury">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-[#C7A45D]" />
              <span className="text-[0.68rem] tracking-[0.2em] uppercase font-bold text-[#A98260]">
                {isTe ? 'అధికారిక సేవా రంగాలు · హైదరాబాద్' : 'DISCIPLINES OF EXCELLENCE · HYDERABAD'}
              </span>
            </div>

            <h2
              id="services-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#252B35] leading-tight"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTe ? 'మేము అందించే సేవలు' : 'PROVIDED SERVICES'}
            </h2>

            <p className="text-sm sm:text-base text-[#5C5549] mt-3 leading-relaxed font-normal">
              {isTe
                ? 'శ్రీ సానా మోడ్యులర్ ఇంటీరియర్ నిపుణుల ఆధ్వర్యంలో సమగ్ర ఇంటీరియర్ ఆర్కిటెక్చర్, ఫ్యాక్టరీ-ఫినిష్డ్ జాయింట్రీ మరియు మెటీరియల్ ప్లానింగ్ సేవలు.'
                : 'Bespoke interior architecture, calibrated modular joinery, and artisanal finishes crafted to turn your spatial vision into functional, long-lasting reality.'}
            </p>
          </div>

          <div className="shrink-0">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-[#252B35] hover:text-[#A98260] transition-colors pb-1 border-b-2 border-[#C7A45D]"
            >
              <span>{isTe ? 'అన్ని సేవలను చూడండి' : 'View All Specialisms'}</span>
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* ── BALANCED RESPONSIVE GRID ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {PROVIDED_SERVICES.map((svc, idx) => (
            <motion.div
              key={svc.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-white rounded-xs border border-[#D8CFBF] overflow-hidden flex flex-col justify-between group hover:border-[#A98260] hover:shadow-lg transition-all duration-300"
            >
              <div>
                {/* Image Frame */}
                <div className="relative aspect-[16/11] overflow-hidden bg-[#252B35]">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Milestone Number Tag */}
                  <div className="absolute top-3 left-3 bg-[#252B35]/90 text-white text-[0.6rem] font-bold tracking-widest uppercase px-2.5 py-1 border border-[#C7A45D]/40 backdrop-blur-xs">
                    {svc.number}
                  </div>
                  {/* Discipline Highlight */}
                  <div className="absolute bottom-3 right-3 bg-[#EDE3D3]/95 text-[#252B35] text-[0.58rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded-2xs border border-[#D8CFBF]">
                    {svc.highlight}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3
                    className="font-serif text-lg sm:text-xl font-medium text-[#252B35] mb-2 group-hover:text-[#A98260] transition-colors"
                    style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
                  >
                    {isTe ? svc.titleTe : svc.title}
                  </h3>
                  <p className="text-xs text-[#5C5549] leading-relaxed">
                    {isTe ? svc.shortDescTe : svc.shortDesc}
                  </p>
                </div>
              </div>

              {/* Bottom Action */}
              <div className="px-6 pb-6 pt-0">
                <div className="pt-3 border-t border-[#D8CFBF]/50 flex items-center justify-between text-xs">
                  <Link
                    to={svc.path}
                    className="font-bold text-[#252B35] hover:text-[#A98260] transition-colors flex items-center gap-1.5 uppercase tracking-wider text-[0.68rem]"
                  >
                    <span>{isTe ? 'వివరాలు చూడండి' : 'Explore Service'}</span>
                    <span>→</span>
                  </Link>
                  <span className="text-[0.65rem] text-[#A98260] uppercase tracking-wider font-semibold">
                    Turnkey Delivery
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
