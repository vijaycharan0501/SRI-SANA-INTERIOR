import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionHeading from '@components/ui/SectionHeading';
import { PROCESS_STEPS_DETAILED, getWhatsAppUrl } from '@constants/brand';
import { useApp } from '@context/AppContext';
import Lightbox from '@components/ui/Lightbox';

// Confirmed interior execution services
const INTERIOR_SERVICES = [
  {
    title: 'Interior Architectural Design',
    desc: 'Comprehensive spatial planning, zoning, custom elevations, and ergonomic room layouts tailored to your lifestyle.',
    image: '/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg',
    tag: 'Space Planning',
  },
  {
    title: 'Modular Kitchen & Carpentry',
    desc: 'Precision modular cabinetry, acrylic gloss shutters, soft-close hardware, and bespoke bedroom wardrobe joinery.',
    image: '/images/projects/kitchens/sri-sana-modular-kitchen-atelier.jpg',
    tag: 'Custom Joinery',
  },
  {
    title: 'Granite & Stone Work',
    desc: 'Polished granite countertops, natural quartz slabs, waterjet marble inlays, and durable stone wall claddings.',
    image: '/images/projects/stone-work/marble-pooja-room-inlay.jpg',
    tag: 'Stone Finishes',
  },
  {
    title: 'Lighting Solutions',
    desc: 'Architectural ceiling cove lighting, ambient LEDs, magnetic tracks, focused task spots, and statement chandeliers.',
    image: '/images/projects/lighting/cage-chandelier-accent-lighting.jpg',
    tag: 'Illumination',
  },
  {
    title: 'Window Design',
    desc: 'Refined window treatments, custom architectural framing, natural ventilation planning, and daylight harmony.',
    image: '/images/projects/bedrooms/master-bedroom-arched-fluted-cove.jpg',
    tag: 'Architectural Framing',
  },
  {
    title: 'Wall Finishes',
    desc: 'Architectural fluted battens, textured luxury paints, acoustic wood paneling, and distinctive geometric feature walls.',
    image: '/images/projects/living-rooms/geometric-navy-accent-wall-living.jpg',
    tag: 'Surface Textures',
  },
  {
    title: 'Pooja Mandir & Sacred Woodcraft',
    desc: 'Bespoke hand-carved teak sanctums, CNC backlit marble panels, and bi-fold fluted glass prayer enclosures.',
    image: '/images/projects/pooja-units/grand-carved-teak-pooja-room.jpg',
    tag: 'Sacred Joinery',
  },
  {
    title: 'Designer Wardrobes & Storage',
    desc: 'Full-height tinted glass sliding wardrobes, internal sensor illumination, and customized organizer partitions.',
    image: '/images/projects/wardrobes/sliding-glass-designer-wardrobe.jpg',
    tag: 'Storage Systems',
  },
];

export default function Process() {
  const { language } = useApp();
  const isTe = language === 'te';

  const [activeStep, setActiveStep] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const current = PROCESS_STEPS_DETAILED[activeStep];
  const stepImages = PROCESS_STEPS_DETAILED.map((s) => s.image).filter(Boolean);

  const openLightboxAt = (idx, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

  return (
    <div className="page-enter pt-20">
      {/* ── HERO BANNER ── */}
      <section className="relative h-[340px] sm:h-[400px] lg:h-[460px] overflow-hidden flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg)` }}
        />
        <div className="absolute inset-0 bg-[#06102B]/85 backdrop-blur-[2px]" />
        <div className="relative z-10 container-luxury pb-10 sm:pb-16">
          <p className="eyebrow mb-1 text-[#C2A477]">{isTe ? 'పారదర్శక పని విధానం' : 'Our Complete Turn-Key Working Process'}</p>
          <span className="w-12 h-0.5 bg-[#C2A477] block mb-3" />
          <h1
            className="font-serif text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-semibold text-white mt-2 leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {isTe ? 'మీ స్థలం నుండి మీ కలల గృహం వరకు' : 'From Your Space to Your Dream Home'}
          </h1>
          <p className="text-white/80 text-xs sm:text-sm md:text-base max-w-2xl mt-3 sm:mt-4 leading-relaxed font-normal">
            {isTe
              ? 'శ్రీ సానా ఇంటీరియర్స్‌లో విచారణ, ప్రాథమిక చర్చ, కస్టమర్ ఆసక్తి, సైట్ సందర్శన, 3D డిజైన్, ఆమోదం మరియు పూర్తి ఎగ్జిక్యూషన్‌తో కూడిన 9 దశల స్పష్టమైన ప్రయాణం.'
              : 'Discover how SRI SANA Interiors operates: starting with customer inquiry and an initial discussion, followed by arranging the site visit, 3D modeling, customer approval, and complete on-site turnkey execution.'}
          </p>
        </div>
      </section>

      {/* ── INTERACTIVE TIMELINE SELECTOR (7 STAGES) ── */}
      <section className="bg-white border-b border-[#E8E0D6] sticky top-[64px] sm:top-16 z-30 shadow-xs">
        <div className="container-luxury py-3 sm:py-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 sm:gap-3 min-w-max">
            {PROCESS_STEPS_DETAILED.map((step, idx) => (
              <button
                key={step.step}
                onClick={() => setActiveStep(idx)}
                className={`flex items-center gap-2.5 px-3.5 sm:px-4 py-2 text-[0.68rem] sm:text-xs uppercase tracking-wider transition-all duration-200 border rounded-xs cursor-pointer ${
                  activeStep === idx
                    ? 'bg-[#06102B] text-[#00D2FF] border-[#06102B] font-semibold shadow-xs'
                    : 'bg-[#FAF7F2] text-[#6B6B6B] border-[#E8E0D6] hover:border-[#C5A46D] hover:text-[#06102B]'
                }`}
              >
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[0.62rem] font-bold ${
                  activeStep === idx ? 'bg-[#00D2FF] text-[#06102B]' : 'bg-[#E8E0D6] text-[#242424]'
                }`}>
                  {step.step}
                </span>
                <span>{step.phase}: {step.title.split('&')[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACTIVE STAGE DEEP DIVE ── */}
      <section className="section-padding bg-[#F5F0E8]">
        <div className="container-luxury">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="bg-white border border-[#E8E0D6] p-6 sm:p-10 lg:p-12 shadow-sm rounded-xs"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

                {/* Left: Phase Title, Narrative & Stage Visual */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-3xl sm:text-4xl font-bold text-[#C5A46D]" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Stage {current.step}
                    </span>
                    <span className="text-xs uppercase tracking-widest text-[#786957] bg-[#FAF7F2] px-3 py-1 border border-[#E8E0D6] font-medium">
                      {current.duration}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#242424]" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {isTe && current.titleTe ? current.titleTe : current.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[#5C5549] leading-relaxed">
                    {isTe && current.descTe ? current.descTe : current.desc}
                  </p>

                  {/* Stage Visual */}
                  {current.image && (
                    <div
                      className="aspect-[16/9] overflow-hidden bg-[#DED4C5] rounded-xs border border-[#E8E2D7] relative cursor-pointer group"
                      onClick={(e) => openLightboxAt(activeStep, e)}
                    >
                      <picture>
                        <source srcSet={current.image.replace('.jpg', '.webp')} type="image/webp" />
                        <img
                          src={current.image}
                          alt={current.title}
                          className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                          loading="lazy"
                        />
                      </picture>
                      <div className="absolute top-3 left-3 bg-[#06102B]/90 text-white text-[0.62rem] tracking-wider uppercase px-3 py-1 border border-[#C2A477]/40">
                        {current.phase} · Site Reference Photo
                      </div>
                      <div className="absolute bottom-3 right-3 bg-black/70 text-white p-2 rounded-full text-xs">
                        🔍 Click to Enlarge
                      </div>
                    </div>
                  )}

                  {/* Deliverables Checklist */}
                  <div className="pt-4 border-t border-[#E8E0D6]">
                    <h4 className="text-xs uppercase tracking-widest text-[#242424] font-semibold mb-3">
                      Key Deliverables & Action Items:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {current.deliverables.map((del, dIdx) => (
                        <div key={dIdx} className="flex items-start gap-2.5 text-xs text-[#444444] p-3 bg-[#FAF7F2] border border-[#E8E0D6] rounded-2xs">
                          <span className="text-[#00D2FF] font-bold">✓</span>
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Quality Guarantee & Navigation */}
                <div className="lg:col-span-5 bg-[#FAF7F2] p-6 sm:p-8 border border-[#E8E0D6] space-y-6 rounded-xs">
                  <div className="border-b border-[#E8E0D6] pb-4">
                    <span className="text-[0.65rem] tracking-[0.18em] uppercase text-[#C5A46D] font-bold block mb-1">
                      Our Quality Commitment
                    </span>
                    <h3 className="font-serif text-lg font-semibold text-[#242424]" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Transparent Execution Standard
                    </h3>
                  </div>

                  <p className="text-xs text-[#6B6152] leading-relaxed">
                    At SRI SANA Interiors, no work proceeds without your explicit review and sign-off. The proposed 3D design serves as our shared blueprint for on-site carpentry, stone cutting, and electrical execution.
                  </p>

                  <div className="space-y-3 text-xs text-[#242424]">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[#C5A46D] font-bold">◈</span>
                      <span>Review & approve 3D design before work starts</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-[#C5A46D] font-bold">◈</span>
                      <span>Direct founder coordination throughout the project</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-[#C5A46D] font-bold">◈</span>
                      <span>Milestone-based progress with transparent specifications</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-[#C5A46D] font-bold">◈</span>
                      <span>Committed timeline handover in Pragathi Nagar & Hyderabad</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E8E0D6] flex items-center justify-between">
                    <button
                      disabled={activeStep === 0}
                      onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                      className="text-xs uppercase tracking-wider text-[#6B6B6B] disabled:opacity-30 hover:text-[#06102B] cursor-pointer"
                    >
                      ← Previous Stage
                    </button>
                    <button
                      disabled={activeStep === PROCESS_STEPS_DETAILED.length - 1}
                      onClick={() => setActiveStep((prev) => Math.min(PROCESS_STEPS_DETAILED.length - 1, prev + 1))}
                      className="text-xs uppercase tracking-wider text-[#06102B] disabled:opacity-30 font-semibold hover:text-[#C5A46D] cursor-pointer"
                    >
                      Next Stage →
                    </button>
                  </div>

                  <div className="pt-2">
                    <Link
                      to="/contact#book-consultation"
                      className="btn-primary text-xs w-full justify-center text-center"
                    >
                      Book a Site Visit for Your Space
                    </Link>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── 3D DESIGN APPROVAL FEATURE ── */}
      <section className="section-padding bg-white border-t border-[#E8E0D6]">
        <div className="container-luxury">
          <div className="max-w-3xl mb-12">
            <span className="eyebrow text-[#06102B]">
              {isTe ? 'పారదర్శక డిజైన్ ప్రక్రియ' : 'The Sri Sana 3D Workflow'}
            </span>
            <h2
              className="font-serif text-2xl sm:text-4xl font-semibold text-[#242424] mt-2 mb-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {isTe
                ? 'వాస్తవ సైట్ → 3D డిజైన్ ప్రతిపాదన → పూర్తయిన ఇంటీరియర్'
                : 'Actual Site → 3D Design Proposal → Completed Interior'}
            </h2>
            <p className="text-xs sm:text-sm text-[#5C5549] leading-relaxed">
              Customers can review the proposed 3D design and request changes before interior execution starts. If adjustments are needed, our team revises the design and presents it again. Execution proceeds only after customer approval.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Step 1 */}
            <div className="bg-[#FAF7F2] border border-[#E8E2D7] p-6 rounded-xs flex flex-col justify-between">
              <div>
                <span className="text-[0.65rem] tracking-wider uppercase text-[#C5A46D] font-bold block mb-1">Step 1</span>
                <h3 className="font-serif text-lg font-semibold text-[#242424] mb-2">Actual Site & Dimensions</h3>
                <p className="text-xs text-[#5C5549] leading-relaxed mb-4">
                  On-site laser room survey, structural assessment, and understanding customer lifestyle and functional requirements.
                </p>
              </div>
              <span className="text-[0.7rem] text-[#786957] font-semibold pt-3 border-t border-[#E8E2D7]">
                ✓ Laser Precision Site Survey
              </span>
            </div>

            {/* Step 2 */}
            <div className="bg-[#06102B] text-white border-2 border-[#00D2FF]/60 p-6 rounded-xs flex flex-col justify-between shadow-md">
              <div>
                <span className="text-[0.65rem] tracking-wider uppercase text-[#00D2FF] font-bold block mb-1">Step 2 (Customer Gate)</span>
                <h3 className="font-serif text-lg font-semibold text-white mb-2">3D Design Proposal & Review</h3>
                <p className="text-xs text-white/80 leading-relaxed mb-4">
                  The team prepares a 3D interior model based on measurements. Customers review the proposed design and can request changes. We revise and present it again until approved.
                </p>
              </div>
              <span className="text-[0.7rem] text-[#00D2FF] font-semibold pt-3 border-t border-white/10">
                ✓ Review & Revise Before Work Starts
              </span>
            </div>

            {/* Step 3 */}
            <div className="bg-[#FAF7F2] border border-[#E8E2D7] p-6 rounded-xs flex flex-col justify-between">
              <div>
                <span className="text-[0.65rem] tracking-wider uppercase text-[#C5A46D] font-bold block mb-1">Step 3</span>
                <h3 className="font-serif text-lg font-semibold text-[#242424] mb-2">Completed Interior Handover</h3>
                <p className="text-xs text-[#5C5549] leading-relaxed mb-4">
                  Carpentry, modular fabrication, granite, lighting, and finishes executed on-site strictly matching the approved 3D design.
                </p>
              </div>
              <span className="text-[0.7rem] text-[#786957] font-semibold pt-3 border-t border-[#E8E2D7]">
                ✓ 100% Faithful On-Site Delivery
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── ALL 9 STEPS SUMMARY GRID ── */}
      <section className="section-padding bg-[#FAF7F2] border-t border-[#E8E0D6]">
        <div className="container-luxury">
          <SectionHeading
            eyebrow={isTe ? 'సంక్షిప్త సారాంశం' : 'Complete Methodology'}
            title={isTe ? 'తొమ్మిది దశల సమగ్ర వివరణ' : 'Nine Stages at a Glance'}
            subtitle="Click any stage to examine its detailed scope, deliverables, and timeline."
            align="center"
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {PROCESS_STEPS_DETAILED.map((step, idx) => (
              <div
                key={step.step}
                onClick={() => {
                  setActiveStep(idx);
                  window.scrollTo({ top: 400, behavior: 'smooth' });
                }}
                className={`p-6 border cursor-pointer transition-all duration-200 rounded-xs flex flex-col justify-between ${
                  activeStep === idx
                    ? 'border-[#06102B] bg-white shadow-md'
                    : 'border-[#E8E0D6] bg-white/70 hover:border-[#C5A46D]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-serif text-2xl font-bold text-[#C5A46D]" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {step.step}
                    </span>
                    <span className="text-[0.62rem] text-[#8A7A6A] uppercase tracking-wider font-semibold bg-[#FAF7F2] px-2 py-0.5 border border-[#E8E0D6]">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="font-serif text-base font-semibold text-[#242424] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {isTe && step.titleTe ? step.titleTe : step.title}
                  </h3>
                  <p className="text-xs text-[#6B6B6B] leading-relaxed line-clamp-3 mb-4">
                    {isTe && step.descTe ? step.descTe : step.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#E8E2D7] text-[0.68rem] text-[#06102B] font-semibold flex items-center justify-between">
                  <span>Explore Stage Details</span>
                  <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPLETE INTERIOR WORK WE HANDLE ── */}
      <section className="section-padding bg-white border-t border-[#E8E0D6]">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Confirmed Services & Craftsmanship"
            title="Complete Interior Work We Handle"
            subtitle="Precision carpentry, granite fabrication, false ceiling, and architectural lighting delivered turn-key."
            align="center"
            className="mb-14"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INTERIOR_SERVICES.map((srv) => (
              <div
                key={srv.title}
                className="bg-[#FAF7F2] border border-[#E8E0D6] rounded-xs overflow-hidden flex flex-col group hover:border-[#C5A46D] transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#DED4C5]">
                  <picture>
                    <source srcSet={srv.image.replace('.jpg', '.webp')} type="image/webp" />
                    <img
                      src={srv.image}
                      alt={srv.title}
                      className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                      loading="lazy"
                    />
                  </picture>
                </div>
                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <span className="text-[0.6rem] uppercase tracking-wider text-[#C5A46D] font-bold block mb-1">
                      {srv.tag}
                    </span>
                    <h4 className="font-serif text-base font-semibold text-[#242424] mb-2">
                      {srv.title}
                    </h4>
                    <p className="text-xs text-[#6B6152] leading-relaxed mb-4">
                      {srv.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#E8E2D7] text-[0.68rem] text-[#786957] font-semibold flex items-center justify-between">
                    <span>Turn-key Execution</span>
                    <span>✓</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CALL TO ACTION (SECTION 5) ── */}
      <section className="bg-[#06102B] text-white py-16 sm:py-20 border-t border-[#C2A477]/30">
        <div className="container-luxury max-w-3xl text-center">
          <span className="text-xs uppercase tracking-widest text-[#00D2FF] mb-2 block font-semibold">
            {isTe ? 'మీ ఇంటీరియర్ ప్రయాణాన్ని ప్రారంభించండి' : 'Initial Discussion & Inquiry'}
          </span>
          <h2
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold mb-4 text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {isTe ? 'మీ స్థలాన్ని మార్చడానికి సిద్ధంగా ఉన్నారా?' : 'Ready to Transform Your Space?'}
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-white/80 max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
            {isTe
              ? 'మా బృందాన్ని సంప్రదించి మీ ఇంటీరియర్ అవసరాలను తెలియజేయండి. ప్రాథమిక చర్చ తర్వాత, మీరు ముందుకు సాగడానికి ఆసక్తి చూపినప్పుడు సైట్ విజిట్ మరియు 3D డిజైన్ ప్లానింగ్ ఏర్పాటు చేయబడుతుంది.'
              : 'Connect with our team to share your interior design requirements. After an initial discussion to understand your expectations, and when you are interested in moving forward, our team arranges a detailed site visit and develops your 3D design proposal.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact#book-consultation"
              className="btn-primary text-xs sm:text-sm px-8 py-3.5"
            >
              {isTe ? 'ప్రాజెక్ట్ చర్చ ప్రారంభించండి' : 'Discuss Your Project'}
            </Link>
            <a
              href={getWhatsAppUrl('Hello Sri Sana, I would like to inquire about interior design services for my property.')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 border border-[#00D2FF]/60 text-[#00D2FF] hover:bg-[#00D2FF] hover:text-[#06102B] transition-colors text-xs uppercase tracking-wider font-semibold rounded-xs"
            >
              Chat on WhatsApp 💬
            </a>
          </div>
        </div>
      </section>

      {/* High-Resolution Lightbox Modal */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={stepImages}
        currentIndex={lightboxIndex}
        onIndexChange={setLightboxIndex}
      />
    </div>
  );
}
