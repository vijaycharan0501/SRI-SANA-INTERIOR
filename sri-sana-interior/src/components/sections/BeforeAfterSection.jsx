import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '@context/AppContext';
import BeforeAfterSlider from '@components/ui/BeforeAfterSlider';

// Maintainable data structure for the 3 transformation categories
export const TRANSFORMATIONS = [
  {
    id: 'bedroom',
    title: 'Bedroom Transformation',
    titleTe: 'బెడ్‌రూమ్ రూపాంతరం',
    subtitle: 'From Bare Shell to Warm Sanctuary',
    subtitleTe: 'సాధారణ స్పేస్ నుండి విలాసవంతమైన బెడ్‌రూమ్ వరకు',
    beforeImage: '/images/transformations/bedroom-before.jpg',
    afterImage: '/images/transformations/bedroom-after.jpg',
    beforeAlt: 'Original bedroom space before SRI SANA interior work',
    afterAlt: 'Completed luxury bedroom suite with arched headboard and cove lighting',
    improvements: [
      'Full-height integrated wardrobe with lofts',
      'Arched headboard with vertical fluted texture',
      'Concealed 3000K warm LED cove lighting',
      'Ergonomic spatial planning & acoustic comfort',
    ],
    improvementsTe: [
      'ఫుల్-హైట్ ఇంటిగ్రేటెడ్ వార్డ్‌రోబ్',
      'ఆర్చ్డ్ ఫ్లూటెడ్ హెడ్‌బోర్డ్ మరియు ప్యానెలింగ్',
      'కన్సీల్డ్ వార్మ్ 3000K కోవ్ లైటింగ్',
      'అనుకూలమైన స్పేస్ ప్లానింగ్',
    ],
    description:
      'We transformed an empty bedroom shell into an architectural private retreat, integrating full-height modular wardrobes, tailored acoustic headboard panelling, and warm ambient cove illumination.',
    descriptionTe:
      'ఖాళీగా ఉన్న బెడ్‌రూమ్‌ను సమగ్ర వార్డ్‌రోబ్, ప్రీమియం హెడ్‌బోర్డ్ మరియు ఆహ్లాదకరమైన ఆర్కిటెక్చరల్ కోవ్ లైటింగ్‌తో విలాసవంతమైన ప్రైవేట్ స్పేస్‌గా తీర్చిదిద్దాము.',
  },
  {
    id: 'living-area',
    title: 'Living Area Transformation',
    titleTe: 'లివింగ్ ఏరియా రూపాంతరం',
    subtitle: 'From Unfinished Hall to Sculptural Lounge',
    subtitleTe: 'సాధారణ హాల్ నుండి అద్భుతమైన లివింగ్ లాంజ్ వరకు',
    beforeImage: '/images/transformations/living-before.jpg',
    afterImage: '/images/transformations/living-after.jpg',
    beforeAlt: 'Original empty living hall before interior execution',
    afterAlt: 'Completed luxury living room with custom arched TV wall and perimeter cove lighting',
    improvements: [
      'Custom arched alcove TV entertainment wall',
      'Warm perimeter LED cove illumination',
      'Floating media console with soft-close Blum hardware',
      'Cohesive natural walnut & architectural charcoal palette',
    ],
    improvementsTe: [
      'కస్టమ్ ఆర్చ్డ్ టీవీ ఎంటర్‌టైన్‌మెంట్ వాల్',
      'పెరిమీటర్ ఎల్‌ఈడీ కోవ్ లైటింగ్',
      'సాఫ్ట్-క్లోజ్ బ్లమ్ ఫ్లోటింగ్ మీడియా కన్సోల్',
      'వాల్‌నట్ & చార్‌కోల్ ఆర్కిటెక్చరల్ కలర్ కాంబినేషన్',
    ],
    description:
      'An expansive bare living area brought to life with a bespoke arched TV media wall, perimeter ceiling illumination, floating joinery, and thoughtfully balanced architectural textures.',
    descriptionTe:
      'సాధారణ హాల్‌ను కస్టమ్ ఆర్చ్ టీవీ యూనిట్, వార్మ్ లైటింగ్ మరియు అధునాతన వాల్ ప్యానెలింగ్‌తో కుటుంబం గర్వపడేలా లివింగ్ లాంజ్‌గా మార్చాము.',
  },
  {
    id: 'modular-kitchen',
    title: 'Modular Kitchen Transformation',
    titleTe: 'మోడ్యులర్ కిచెన్ రూపాంతరం',
    subtitle: 'From Basic Slab to High-Gloss Atelier',
    subtitleTe: 'సాధారణ కిచెన్ నుండి హై-గ్లాస్ మోడ్యులర్ కిచెన్ వరకు',
    beforeImage: '/images/transformations/kitchen-before.jpg',
    afterImage: '/images/transformations/kitchen-after.jpg',
    beforeAlt: 'Original kitchen space before modular interior installation',
    afterAlt: 'Completed luxury modular kitchen with acrylic cabinetry and engineered quartz island',
    improvements: [
      'High-gloss acrylic cabinets with seamless edge profiles',
      'Stain-resistant engineered quartz countertops',
      'Optimized work triangle: cooking, washing & preparation',
      'Under-cabinet shadow-free task lighting',
    ],
    improvementsTe: [
      'హై-గ్లాస్ యాక్రిలిక్ క్యాబినెట్స్',
      'స్టెయిన్-రెసిస్టెంట్ ఇంజనీర్డ్ క్వార్ట్జ్ కౌంటర్‌టాప్స్',
      'ఖచ్చితమైన వర్క్ ట్రయాంగిల్ అమరిక',
      'క్యాబినెట్ కింద టాస్క్ లైటింగ్',
    ],
    description:
      'Complete culinary revamp featuring precision German Blum hardware, scratch-resistant high-gloss acrylic shutters, calacatta quartz surfaces, and concealed shadow-free task lighting.',
    descriptionTe:
      'సాధారణ కిచెన్‌ను ఖచ్చితమైన బ్లమ్ హార్డ్‌వేర్, హై-గ్లాస్ యాక్రిలిక్ షట్టర్లు మరియు ఇంజనీర్డ్ క్వార్ట్జ్ సర్ఫేస్‌తో అత్యంత ఉపయోగకరమైన మోడ్యులర్ కిచెన్‌గా రూపొందించాము.',
  },
];

export default function BeforeAfterSection() {
  const { language } = useApp();
  const isTe = language === 'te';

  const handleConsultationClick = (e) => {
    e.preventDefault();
    const el = document.getElementById('book-consultation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.location.hash = '#book-consultation';
    }
  };

  return (
    <section
      id="before-after"
      className="bg-[#EDE3D3] section-padding border-b border-[#D8CFBF] relative overflow-hidden"
      aria-labelledby="transformations-heading"
    >
      {/* Background Architectural Blueprint Pattern */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none bg-repeat"
        style={{
          backgroundImage: 'radial-gradient(#252B35 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="container-luxury relative z-10">

        {/* ── SECTION HEADER ── */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          {/* Small Label */}
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-px bg-[#C7A45D]" />
            <span className="text-[0.68rem] tracking-[0.24em] uppercase font-bold text-[#A98260]">
              {isTe ? 'శ్రీ సానా ఇంటీరియర్స్ — మా రూపాంతరాలు' : 'SRI SANA INTERIORS — OUR TRANSFORMATIONS'}
            </span>
            <span className="w-8 h-px bg-[#C7A45D]" />
          </div>

          {/* Main Heading */}
          <h2
            id="transformations-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-medium text-[#252B35] leading-tight mb-4"
            style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
          >
            {isTe ? 'సాధారణ స్పేస్ నుండి అసాధారణ ఇంటీరియర్స్ వరకు' : 'From Ordinary to Extraordinary'}
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-[#5C5549] leading-relaxed">
            {isTe
              ? 'మేము సాధారణ స్పేస్‌లను అందమైన, ఉపయోగకరమైన మరియు ఆలోచనాత్మకమైన ఇంటీరియర్స్‌గా ఎలా మారుస్తామో పరిశీలించండి.'
              : 'Discover how we transform existing spaces into beautiful, functional, and thoughtfully designed interiors.'}
          </p>
        </div>

        {/* ── THREE COMPARISON BLOCKS (EDITORIAL ALTERNATING LAYOUT) ── */}
        <div className="space-y-16 sm:space-y-24">
          {TRANSFORMATIONS.map((item, index) => {
            const isReversed = index % 2 === 1;

            return (
              <div
                key={item.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center bg-[#FAF7F2] p-6 sm:p-10 rounded-xs border border-[#D8CFBF] shadow-lg`}
              >
                {/* ── SLIDER COLUMN ── */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <BeforeAfterSlider
                    beforeImage={item.beforeImage}
                    afterImage={item.afterImage}
                    beforeAlt={item.beforeAlt}
                    afterAlt={item.afterAlt}
                    beforeLabel={isTe ? 'మునుపు (BEFORE)' : 'BEFORE'}
                    afterLabel={isTe ? 'తర్వాత (AFTER)' : 'AFTER'}
                    aspectRatio="aspect-[16/10]"
                    initialPosition={50}
                  />
                </div>

                {/* ── DETAIL & NARRATIVE COLUMN ── */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-between ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    {/* Category Tag */}
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#C7A45D]" />
                      <span className="text-[0.68rem] tracking-[0.2em] uppercase font-bold text-[#A98260]">
                        Transformation 0{index + 1}
                      </span>
                    </div>

                    {/* Category Title */}
                    <h3
                      className="font-serif text-2xl sm:text-3xl font-medium text-[#252B35] mb-1.5 leading-snug"
                      style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
                    >
                      {isTe ? item.titleTe : item.title}
                    </h3>

                    {/* Subtitle */}
                    <p className="text-xs font-semibold text-[#A98260] uppercase tracking-wider mb-4">
                      {isTe ? item.subtitleTe : item.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-[#5C5549] leading-relaxed mb-6 font-normal">
                      {isTe ? item.descriptionTe : item.description}
                    </p>

                    {/* Key Improvements Checklist */}
                    <div className="mb-6">
                      <span className="text-[0.68rem] uppercase font-bold text-[#252B35] tracking-wider block mb-2.5">
                        Key Transformation Enhancements:
                      </span>
                      <ul className="space-y-2">
                        {(isTe ? item.improvementsTe : item.improvements).map((imp, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs text-[#252B35] leading-normal"
                          >
                            <span className="w-4 h-4 rounded-full bg-[#263C36] text-[#C7A45D] flex items-center justify-center font-bold text-[0.6rem] shrink-0 mt-0.5">
                              ✓
                            </span>
                            <span>{imp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Consultation Quick Action */}
                  <div className="pt-5 border-t border-[#D8CFBF]">
                    <a
                      href="#book-consultation"
                      onClick={handleConsultationClick}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#263C36] hover:text-[#A98260] transition-colors group cursor-pointer"
                    >
                      <span>Discuss Your Space Transformation</span>
                      <span className="text-[#C7A45D] group-hover:translate-x-1 transition-transform">
                        →
                      </span>
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* ── BOTTOM PROJECT INQUIRY CTA ── */}
        <div className="text-center pt-16">
          <a
            href="#book-consultation"
            onClick={handleConsultationClick}
            className="inline-flex items-center gap-3 px-8 sm:px-10 py-4 bg-[#263C36] text-white hover:bg-[#1d2f2a] border-2 border-[#C7A45D] font-bold text-xs sm:text-sm uppercase tracking-[0.16em] transition-all duration-300 shadow-xl rounded-full group cursor-pointer"
          >
            <span>{isTe ? 'మీ స్పేస్ రూపాంతరం గురించి చర్చించండి' : 'DISCUSS YOUR TRANSFORMATION'}</span>
            <span className="text-[#C7A45D] text-base group-hover:translate-x-1.5 transition-transform duration-200">
              →
            </span>
          </a>
        </div>

      </div>
    </section>
  );
}
