import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PROCESS_STEPS_DETAILED, getWhatsAppUrl } from '@constants/brand';
import { useApp } from '@context/AppContext';
import Lightbox from '@components/ui/Lightbox';

// Confirmed interior execution disciplines
const INTERIOR_SERVICES = [
  {
    title: 'Interior Architectural Design',
    titleTe: 'ఇంటీరియర్ ఆర్కిటెక్చరల్ డిజైన్',
    desc: 'Comprehensive spatial planning, zoning, custom elevations, and ergonomic room layouts tailored to your lifestyle.',
    image: '/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg',
    tag: 'Space Planning',
  },
  {
    title: 'Modular Kitchen & Carpentry',
    titleTe: 'మోడ్యులర్ కిచెన్ & కార్పెంట్రీ',
    desc: 'Precision modular cabinetry, acrylic gloss shutters, soft-close hardware, and bespoke bedroom wardrobe joinery.',
    image: '/images/projects/kitchens/sri-sana-modular-kitchen-atelier.jpg',
    tag: 'Custom Joinery',
  },
  {
    title: 'Granite & Stone Work',
    titleTe: 'గ్రానైట్ & స్టోన్ వర్క్',
    desc: 'Polished granite countertops, natural quartz slabs, waterjet marble inlays, and durable stone wall claddings.',
    image: '/images/projects/stone-work/marble-pooja-room-inlay.jpg',
    tag: 'Stone Finishes',
  },
  {
    title: 'Lighting Solutions',
    titleTe: 'లైటింగ్ సొల్యూషన్స్',
    desc: 'Architectural ceiling cove lighting, ambient LEDs, magnetic tracks, focused task spots, and statement chandeliers.',
    image: '/images/projects/lighting/cage-chandelier-accent-lighting.jpg',
    tag: 'Illumination',
  },
  {
    title: 'Window Design',
    titleTe: 'విండో డిజైన్',
    desc: 'Refined window treatments, custom architectural framing, natural ventilation planning, and daylight harmony.',
    image: '/images/projects/bedrooms/master-bedroom-arched-fluted-cove.jpg',
    tag: 'Architectural Framing',
  },
  {
    title: 'Wall Finishes',
    titleTe: 'వాల్ ఫినిషింగ్స్',
    desc: 'Architectural fluted battens, textured luxury paints, acoustic wood paneling, and distinctive geometric feature walls.',
    image: '/images/projects/living-rooms/geometric-navy-accent-wall-living.jpg',
    tag: 'Surface Textures',
  },
  {
    title: 'Pooja Mandir & Sacred Woodcraft',
    titleTe: 'పూజా మందిరం & వుడ్‌క్రాఫ్ట్',
    desc: 'Bespoke hand-carved teak sanctums, CNC backlit marble panels, and bi-fold fluted glass prayer enclosures.',
    image: '/images/projects/pooja-units/grand-carved-teak-pooja-room.jpg',
    tag: 'Sacred Joinery',
  },
  {
    title: 'Designer Wardrobes & Storage',
    titleTe: 'వార్డ్‌రోబ్స్ & స్టోరేజ్',
    desc: 'Full-height tinted glass sliding wardrobes, internal sensor illumination, and customized organizer partitions.',
    image: '/images/projects/wardrobes/sliding-glass-designer-wardrobe.jpg',
    tag: 'Storage Systems',
  },
];

export default function ProcessSection() {
  const { language } = useApp();
  const isTe = language === 'te';

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const steps = PROCESS_STEPS_DETAILED || [];
  const galleryImages = steps.map((s) => s.image).filter(Boolean);

  const openLightbox = (idx, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

  const handleScrollToBooking = (e) => {
    e.preventDefault();
    const target = document.getElementById('book-consultation');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.location.href = '/contact#book-consultation';
    }
  };

  return (
    <section
      id="working-process"
      className="bg-[#F5F1E9] section-padding border-b border-[#E8E2D7] relative overflow-hidden scroll-mt-20"
      aria-labelledby="process-heading"
    >
      <div className="container-luxury">

        {/* ════════════════════════════════════════════════════════════
            SECTION 1: OUR WORKING PROCESS HEADER
        ════════════════════════════════════════════════════════════ */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#C2A477]" />
              <span className="eyebrow">
                {isTe ? 'శ్రీ సానా పని విధానం · వాస్తవ కస్టమర్ ప్రయాణం' : 'How Sri Sana Operates · Authentic Customer Journey'}
              </span>
            </div>
            <h2
              id="process-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#292724] leading-tight"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTe ? 'మీ స్థలం నుండి మీ కలల గృహం వరకు' : 'From Your Space to Your Dream Home'}
            </h2>
            <p className="text-sm sm:text-base text-[#6B6152] mt-4 leading-relaxed font-normal">
              {isTe
                ? 'శ్రీ సానా ఇంటీరియర్స్ ప్రతి విచారణకూ యాంత్రికంగా కాకుండా, పారదర్శక పద్ధతిలో పనిచేస్తుంది. మొదట మీ అవసరాలను పంచుకున్నాక ప్రాథమిక చర్చ జరుగుతుంది. మీరు మాతో కలిసి పనిచేయడానికి ఆసక్తి కనబరిచిన తర్వాతే సైట్ సందర్శన, కొలతలు, 3D డిజైన్ మరియు మీ ఆమోదంతో పూర్తి ఎగ్జిక్యూషన్ జరుగుతుంది.'
                : 'At SRI SANA Interiors, every successful home begins with genuine mutual alignment. First, customers contact us to share their interior requirements, followed by an initial discussion to understand expectations and preferences. When the customer is interested in proceeding, our team arranges the property site visit, takes precise measurements, and develops a 3D design proposal for review and approval before execution begins.'}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto shrink-0">
            <a
              href="#book-consultation"
              onClick={handleScrollToBooking}
              className="btn-primary text-xs"
            >
              {isTe ? 'విచారణ ప్రారంభించండి' : 'Start Project Inquiry'}
            </a>
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════
            SECTION 2: NINE-STAGE STEP-BY-STEP TIMELINE
        ════════════════════════════════════════════════════════════ */}
        <div className="relative mb-24">
          {/* Vertical Connecting Spine (Centered on desktop, left on mobile) */}
          <div className="hidden lg:block absolute left-1/2 top-10 bottom-10 w-0.5 bg-[#DED4C5] -translate-x-1/2 pointer-events-none" />
          <div className="block lg:hidden absolute left-5 top-10 bottom-10 w-0.5 bg-[#DED4C5] pointer-events-none" />

          <div className="space-y-12 sm:space-y-16">
            {steps.map((stage, idx) => {
              const isEven = idx % 2 === 1;

              return (
                <motion.div
                  key={stage.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                  className={`relative flex flex-col lg:flex-row items-center gap-6 lg:gap-12 ${
                    isEven ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Stage Visual Card (5 Cols equivalent) */}
                  <div className="w-full lg:w-1/2 pl-12 lg:pl-0">
                    <div
                      className="group relative aspect-[16/10] overflow-hidden rounded-xs bg-[#DED4C5] border border-[#E8E2D7] shadow-sm cursor-pointer hover:shadow-lg transition-all duration-300"
                      onClick={(e) => openLightbox(idx, e)}
                    >
                      <picture>
                        <source srcSet={stage.image.replace('.jpg', '.webp')} type="image/webp" />
                        <img
                          src={stage.image}
                          alt={stage.title}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                          loading="lazy"
                        />
                      </picture>

                      {/* Stage Badge Overlay */}
                      <div className="absolute top-4 left-4 bg-[#06102B]/90 text-white text-[0.62rem] tracking-[0.18em] uppercase px-3 py-1 border border-[#C2A477]/40 backdrop-blur-xs font-semibold">
                        {stage.phase}
                      </div>

                      {/* Zoom Indicator */}
                      <div className="absolute bottom-3 right-3 bg-black/70 hover:bg-[#06102B] text-white p-2 rounded-full backdrop-blur-xs transition-colors">
                        <svg className="w-3.5 h-3.5 text-[#C2A477]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Numbered Center Node on Spine */}
                  <div className="absolute left-5 lg:left-1/2 -translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-[#06102B] border-2 border-[#C2A477] text-white text-xs font-bold shadow-md z-10 shrink-0">
                    <span className="text-[#C2A477]">{stage.step}</span>
                  </div>

                  {/* Stage Narrative Content (5 Cols equivalent) */}
                  <div className="w-full lg:w-1/2 pl-12 lg:pl-0">
                    <div className="bg-white p-6 sm:p-8 rounded-xs border border-[#E8E2D7] shadow-xs relative">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[0.65rem] tracking-[0.18em] uppercase text-[#C2A477] font-semibold">
                          Stage {stage.step} · {stage.duration}
                        </span>
                        <span className="text-[0.65rem] text-[#786957] font-medium bg-[#F5F1E9] px-2.5 py-0.5 border border-[#E8E2D7]">
                          Step {idx + 1} of 9
                        </span>
                      </div>

                      <h3
                        className="font-serif text-xl sm:text-2xl font-medium text-[#292724] mb-3 leading-snug"
                        style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
                      >
                        {isTe && stage.titleTe ? stage.titleTe : stage.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#5C5549] leading-relaxed mb-5 font-normal">
                        {isTe && stage.descTe ? stage.descTe : stage.desc}
                      </p>

                      {/* Stage Deliverables & Milestones */}
                      {stage.deliverables && stage.deliverables.length > 0 && (
                        <div className="pt-4 border-t border-[#E8E2D7]">
                          <span className="text-[0.62rem] uppercase tracking-wider text-[#786957] font-semibold block mb-2">
                            Key Deliverables & Action Items:
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {stage.deliverables.map((item, dIdx) => (
                              <div
                                key={dIdx}
                                className="flex items-start gap-2 text-[0.7rem] text-[#444444] bg-[#FAF7F2] p-2 border border-[#E8E2D7]/70 rounded-2xs"
                              >
                                <span className="text-[#00D2FF] font-bold text-xs leading-none">✓</span>
                                <span className="leading-tight">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════
            SECTION 3: 3D DESIGN APPROVAL FEATURE
            ACTUAL SITE → 3D DESIGN PROPOSAL → COMPLETED INTERIOR
        ════════════════════════════════════════════════════════════ */}
        <div className="mb-24 bg-white border border-[#E8E2D7] rounded-xs p-6 sm:p-10 lg:p-12 shadow-sm">
          <div className="max-w-3xl mb-10">
            <span className="eyebrow text-[#06102B]">
              {isTe ? 'పారదర్శక డిజైన్ ప్రక్రియ' : 'Our Design Approval Standard'}
            </span>
            <h3
              className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-[#292724] mt-2 mb-3"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTe
                ? 'వాస్తవ సైట్ → 3D డిజైన్ ప్రతిపాదన → పూర్తయిన ఇంటీరియర్'
                : 'Actual Site → 3D Design Proposal → Completed Interior'}
            </h3>
            <p className="text-xs sm:text-sm text-[#5C5549] leading-relaxed">
              {isTe
                ? 'కస్టమర్లకు ప్రతిపాదిత 3D డిజైన్‌ను సమీక్షించే పూర్తి స్వేచ్ఛ ఉంటుంది. ఏవైనా మార్పులు కోరితే, డిజైన్‌ను సవరించి మళ్ళీ అందిస్తారు. కస్టమర్ పూర్తి ఆమోదం తెలిపిన తర్వాతే ఆన్-సైట్ ఇంటీరియర్ ఎగ్జిక్యూషన్ ప్రారంభమవుతుంది.'
                : 'Customers can review the proposed 3D design and request changes before interior execution starts. If adjustments are requested, the design is revised and presented again. On-site execution proceeds only after customer approval.'}
            </p>
          </div>

          {/* 3-Step Visual Progression Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 relative">

            {/* Step A: Site Visit & Measurements */}
            <div className="bg-[#FAF7F2] border border-[#E8E2D7] p-5 rounded-xs flex flex-col justify-between group hover:border-[#C2A477] transition-all">
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-[#DED4C5] mb-4 relative rounded-2xs">
                  <picture>
                    <source srcSet="/images/projects/wooden-interiors/custom-wooden-partition-screen.webp" type="image/webp" />
                    <img
                      src="/images/projects/wooden-interiors/custom-wooden-partition-screen.jpg"
                      alt="Site Visit & Measurements"
                      className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                      loading="lazy"
                    />
                  </picture>
                  <div className="absolute top-3 left-3 bg-[#06102B] text-white text-[0.6rem] tracking-wider uppercase px-2.5 py-1 font-semibold">
                    1. Property Survey
                  </div>
                </div>
                <h4 className="font-serif text-lg font-medium text-[#292724] mb-2">
                  1. Site Visit & Measurements
                </h4>
                <p className="text-xs text-[#5C5549] leading-relaxed mb-4">
                  Once mutual interest is established, our team visits the property, studies spatial flow, and records precise measurements for 3D modeling.
                </p>
              </div>
              <div className="pt-3 border-t border-[#E8E2D7] text-[0.68rem] text-[#786957] font-medium flex items-center gap-1.5">
                <span className="text-[#00D2FF]">✓</span> Arranged After Initial Discussion
              </div>
            </div>

            {/* Step B: 3D Design Proposal & Approval */}
            <div className="bg-[#06102B] text-white border-2 border-[#00D2FF]/60 p-5 rounded-xs flex flex-col justify-between shadow-md relative group">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#00D2FF] text-[#06102B] text-[0.6rem] font-bold uppercase tracking-widest px-3 py-0.5 rounded-full shadow-xs">
                Customer Approval Gate
              </div>
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-black/40 mb-4 relative rounded-2xs mt-1">
                  <picture>
                    <source srcSet="/images/projects/bedrooms/master-bedroom-arched-fluted-cove.webp" type="image/webp" />
                    <img
                      src="/images/projects/bedrooms/master-bedroom-arched-fluted-cove.jpg"
                      alt="3D Design Proposal"
                      className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                      loading="lazy"
                    />
                  </picture>
                  <div className="absolute top-3 left-3 bg-[#00D2FF] text-[#06102B] text-[0.6rem] tracking-wider uppercase px-2.5 py-1 font-bold">
                    2. 3D Model & Review
                  </div>
                </div>
                <h4 className="font-serif text-lg font-medium text-white mb-2">
                  2. 3D Design & Approval
                </h4>
                <p className="text-xs text-white/80 leading-relaxed mb-4">
                  Designers prepare a 3D model based on measurements. You review the proposed design. If changes are requested, the design is revised and presented again before execution.
                </p>
              </div>
              <div className="pt-3 border-t border-white/10 text-[0.68rem] text-[#00D2FF] font-semibold flex items-center gap-1.5">
                <span>✓</span> Review & Revise Before Work Starts
              </div>
            </div>

            {/* Step C: Complete Interior Execution */}
            <div className="bg-[#FAF7F2] border border-[#E8E2D7] p-5 rounded-xs flex flex-col justify-between group hover:border-[#C2A477] transition-all">
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-[#DED4C5] mb-4 relative rounded-2xs">
                  <picture>
                    <source srcSet="/images/projects/living-rooms/luxury-living-room-tv-unit-arch.webp" type="image/webp" />
                    <img
                      src="/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg"
                      alt="Completed Turnkey Interior"
                      className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                      loading="lazy"
                    />
                  </picture>
                  <div className="absolute top-3 left-3 bg-[#06102B] text-white text-[0.6rem] tracking-wider uppercase px-2.5 py-1 font-semibold">
                    3. Turnkey Handover
                  </div>
                </div>
                <h4 className="font-serif text-lg font-medium text-[#292724] mb-2">
                  3. Execution & Project Handover
                </h4>
                <p className="text-xs text-[#5C5549] leading-relaxed mb-4">
                  Materials are curated, and the approved interior work (modular carpentry, granite, lighting, finishes) is completed on-site to match the approved 3D design.
                </p>
              </div>
              <div className="pt-3 border-t border-[#E8E2D7] text-[0.68rem] text-[#786957] font-medium flex items-center gap-1.5">
                <span className="text-[#00D2FF]">✓</span> 100% Faithful Execution & Completion
              </div>
            </div>

          </div>

          {/* Business Transparency Note */}
          <div className="mt-8 pt-6 border-t border-[#E8E2D7] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#786957]">
            <p className="italic">
              * Design proposals and project planning are structured directly with our design leads based on your property dimensions and agreed project scope.
            </p>
            <a
              href="#book-consultation"
              onClick={handleScrollToBooking}
              className="text-[#06102B] hover:text-[#C2A477] font-semibold uppercase tracking-wider shrink-0 transition-colors"
            >
              Discuss Your Project With Us →
            </a>
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════
            SECTION 4: COMPLETE INTERIOR WORK SHOWCASE
        ════════════════════════════════════════════════════════════ */}
        <div className="mb-24">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-[#C2A477]" />
              <span className="eyebrow">
                {isTe ? 'మా పూర్తి ఇంటీరియర్ సేవలు' : 'End-to-End Scope · Confirmed Services'}
              </span>
            </div>
            <h3
              className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-[#292724]"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTe ? 'శ్రీ సానా నిర్వహించే పూర్తి ఇంటీరియర్ పనులు' : 'Complete Interior Work We Handle'}
            </h3>
            <p className="text-xs sm:text-sm text-[#5C5549] mt-3 leading-relaxed">
              From foundational space planning to the final coat of finish, our in-house teams execute every aspect of your residential or commercial interior.
            </p>
          </div>

          {/* Grid of confirmed services */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INTERIOR_SERVICES.map((srv, idx) => (
              <motion.div
                key={srv.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white border border-[#E8E2D7] rounded-xs overflow-hidden flex flex-col hover:border-[#C2A477] hover:shadow-md transition-all group"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#DED4C5]">
                  <picture>
                    <source srcSet={srv.image.replace('.jpg', '.webp')} type="image/webp" />
                    <img
                      src={srv.image}
                      alt={srv.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                      loading="lazy"
                    />
                  </picture>
                  <div className="absolute top-3 left-3 bg-[#06102B]/85 text-white text-[0.58rem] tracking-wider uppercase px-2 py-0.5 border border-[#C2A477]/30">
                    {srv.tag}
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <h4
                      className="font-serif text-base font-semibold text-[#292724] group-hover:text-[#C2A477] transition-colors mb-2"
                      style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
                    >
                      {isTe && srv.titleTe ? srv.titleTe : srv.title}
                    </h4>
                    <p className="text-xs text-[#6B6152] leading-relaxed mb-4">
                      {srv.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#E8E2D7]/60 flex items-center justify-between text-[0.68rem] text-[#C2A477] font-semibold">
                    <span>Turn-key Execution</span>
                    <span>✓</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════
            SECTION 5: CUSTOMER CALL TO ACTION
        ════════════════════════════════════════════════════════════ */}
        <div className="bg-[#06102B] text-white rounded-xs p-8 sm:p-12 lg:p-16 border border-[#C2A477]/35 relative overflow-hidden shadow-xl">
          {/* Subtle Ambient Background Flare */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-[#1D4ED8]/20 blur-3xl pointer-events-none" />
          <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full bg-[#00D2FF]/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl">
            <span className="text-[0.68rem] tracking-[0.2em] uppercase text-[#00D2FF] font-semibold block mb-2">
              {isTe ? 'మీ ఇంటీరియర్ ప్రయాణాన్ని ప్రారంభించండి' : 'Initial Discussion & Inquiry'}
            </span>

            <h3
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white mb-4 leading-tight"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTe ? 'మీ స్థలాన్ని మార్చడానికి సిద్ధంగా ఉన్నారా?' : 'Ready to Transform Your Space?'}
            </h3>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-8 font-normal">
              {isTe
                ? 'మా బృందాన్ని సంప్రదించి మీ ఇంటీరియర్ అవసరాలను తెలియజేయండి. ప్రాథమిక చర్చ తర్వాత, మీరు ముందుకు సాగడానికి ఆసక్తి చూపినప్పుడు సైట్ విజిట్ మరియు 3D డిజైన్ ప్లానింగ్ ఏర్పాటు చేయబడుతుంది.'
                : 'Connect with our team to share your interior design requirements. After an initial discussion to understand your expectations, and when you are interested in moving forward, our team arranges a detailed site visit and develops your 3D design proposal.'}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#book-consultation"
                onClick={handleScrollToBooking}
                className="btn-primary text-xs sm:text-sm px-7 py-3.5 shadow-lg"
              >
                {isTe ? 'ప్రాజెక్ట్ చర్చ ప్రారంభించండి' : 'Discuss Your Project'}
              </a>

              <a
                href={getWhatsAppUrl('Hello Sri Sana, I would like to inquire about interior design services for my property.')}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 border border-[#00D2FF]/60 text-[#00D2FF] hover:bg-[#00D2FF] hover:text-[#06102B] transition-all text-xs uppercase tracking-wider font-semibold rounded-xs"
              >
                Chat on WhatsApp 💬
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* High-Resolution Lightbox Modal */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={galleryImages}
        currentIndex={lightboxIndex}
        onIndexChange={setLightboxIndex}
      />
    </section>
  );
}
