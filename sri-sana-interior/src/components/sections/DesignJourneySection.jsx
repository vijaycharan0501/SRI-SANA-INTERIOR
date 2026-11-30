import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@context/AppContext';

export const DESIGN_JOURNEY_STAGES = [
  {
    id: 'stage-01',
    number: '01',
    title: 'Initial Inquiry',
    titleTe: 'కస్టమర్ విచారణ',
    subtitle: 'Share Your Ideas & Spatial Scope',
    subtitleTe: 'మీ అవసరాలు మరియు ప్రాథమిక ఆలోచనలను పంచుకోండి',
    desc: 'Get in touch with us and share your interior requirements, expectations, and initial ideas.',
    descTe: 'శ్రీ సానా బృందాన్ని సంప్రదించి మీ ఇంటీరియర్ అవసరాలు, ప్రాధాన్యతలు మరియు అంచనాలను పంచుకోండి.',
    image: '/images/process/stage-01-initial-inquiry.jpg',
    keyNote: 'First Contact & Requirement Submission',
    keyNoteTe: 'మొదటి సంప్రదింపు & ప్రాథమిక పరిశీలన',
    visualAlt: 'Initial inquiry via online form and phone consultation at SRI SANA Interiors',
    checklist: ['Contact Form', 'Phone Consultation', 'Design Requirements'],
  },
  {
    id: 'stage-02',
    number: '02',
    title: 'Project Discussion',
    titleTe: 'ప్రాజెక్ట్ సమగ్ర చర్చ',
    subtitle: 'Understanding Style, Budget & Scope',
    subtitleTe: 'శైలి, బడ్జెట్ మరియు ప్రాజెక్ట్ పరిధి సమగ్ర అవగాహన',
    desc: 'We understand your needs, style, budget and project scope in detail before moving forward.',
    descTe: 'ముందుకు సాగడానికి ముందే మేము మీ జీవనశైలి, అంచనాలు, బడ్జెట్ మరియు ప్రాజెక్ట్ పరిధిని లోతుగా చర్చిస్తాము.',
    image: '/images/process/stage-02-project-discussion.jpg',
    keyNote: 'Discovery & Consultation Alignment',
    keyNoteTe: 'స్పష్టమైన ప్రణాళిక & బడ్జెట్ సమన్వయం',
    visualAlt: 'In-depth interior design consultation and architectural layout discussion',
    checklist: ['Lifestyle Needs', 'Budget Alignment', 'Aesthetic Preference'],
  },
  {
    id: 'stage-03',
    number: '03',
    title: 'Site Visit & Measurements',
    titleTe: 'సైట్ విజిట్ & ఖచ్చితమైన కొలతలు',
    subtitle: 'Laser Room Survey & Spatial Assessment',
    subtitleTe: 'లేజర్ కొలతలు మరియు వాస్తవ సైట్ పరిశీలన',
    desc: 'We visit your space (when you are ready to proceed) and take accurate measurements to understand the layout.',
    descTe: 'మీరు ముందుకు సాగడానికి ఆసక్తి చూపినప్పుడు, మేము మీ స్పేస్‌ను సందర్శించి ఖచ్చితమైన లేజర్ కొలతలు తీసుకుంటాము.',
    image: '/images/process/stage-03-site-visit-measurements.jpg',
    keyNote: 'Arranged when interested in proceeding',
    keyNoteTe: 'ముందుకు సాగడానికి ఆసక్తి ఉన్నప్పుడు మాత్రమే సైట్ సందర్శన',
    visualAlt: 'Architectural room survey with precision laser measure and floor blueprints',
    checklist: ['Laser Measurements', 'Wall Inspection', 'Electrical & Plumbing Layout'],
  },
  {
    id: 'stage-04',
    number: '04',
    title: '3D Design Development & Presentation',
    titleTe: '3D డిజైన్ డెవలప్‌మెంట్ & ప్రెజెంటేషన్',
    subtitle: 'Photorealistic Spatial Room Modeling',
    subtitleTe: 'ఖచ్చితమైన కొలతలతో ఫోటోరియలిస్టిక్ 3D మోడల్',
    desc: 'We create a detailed 3D design based on your space and present it for your comprehensive review.',
    descTe: 'మీ వాస్తవ కొలతలు మరియు ప్రాధాన్యతల ఆధారంగా సమగ్ర 3D మోడల్ రూపొందించి మీ సమీక్ష కోసం ప్రదర్శిస్తాము.',
    image: '/images/process/stage-04-3d-design-development.jpg',
    keyNote: 'Exact Scale Photorealistic 3D Visualization',
    keyNoteTe: 'వాస్తవిక 3D ఇంటీరియర్ ప్రెజెంటేషన్',
    visualAlt: 'Computer CAD 3D modeling and photorealistic interior spatial render presentation',
    checklist: ['3D Walkthrough', 'Lighting & Color Previews', 'Spatial Optimization'],
  },
  {
    id: 'stage-05',
    number: '05',
    title: 'Design Review & Approval',
    titleTe: 'డిజైన్ సమీక్ష & క్లయింట్ ఆమోదం',
    subtitle: 'Feedback, Refinements & Formal Sign-Off',
    subtitleTe: 'అభిప్రాయాలు, మార్పులు మరియు అధికారిక సంతకం',
    desc: 'You review the design, share feedback, and we finalize it after your formal approval.',
    descTe: 'ప్రతిపాదిత డిజైన్‌ను సమీక్షించండి, మీ మార్పులను చర్చించండి మరియు మీ అధికారిక ఆమోదం తర్వాత మాత్రమే పనులు ప్రారంభమవుతాయి.',
    image: '/images/process/stage-05-design-review-approval.jpg',
    keyNote: 'Review ✓ Feedback ✓ Modifications ✓ Approval ✓',
    keyNoteTe: 'సమీక్ష ✓ అభిప్రాయం ✓ మార్పులు ✓ ఆమోదం ✓',
    visualAlt: 'Design checklist review, client feedback consultation and formal project approval',
    checklist: ['Review ✓', 'Feedback ✓', 'Modifications ✓', 'Approval ✓'],
  },
  {
    id: 'stage-06',
    number: '06',
    title: 'Interior Execution & Handover',
    titleTe: 'ఇంటీరియర్ ఎగ్జిక్యూషన్ & హ్యాండోవర్',
    subtitle: 'Material Planning, Turnkey Execution & Handover',
    subtitleTe: 'మెటీరియల్స్ ప్లానింగ్, నాణ్యమైన పని మరియు సకాలంలో అప్పగింత',
    desc: 'We plan materials, execute the approved design with quality, and hand over your finished space on time.',
    descTe: 'డిజైన్ ఆమోదం తర్వాత, మేము మెటీరియల్స్‌ను ప్లాన్ చేసి, నాణ్యతతో కూడిన పనిని పూర్తి చేసి సకాలంలో అప్పగిస్తాము.',
    image: '/images/process/stage-06-execution-and-handover.jpg',
    keyNote: 'Material Planning → Quality Execution → Key Handover',
    keyNoteTe: 'మెటీరియల్ ప్లానింగ్ → పని పూర్తి → కీస్ హ్యాండోవర్',
    visualAlt: 'Finished luxury residential interior and key handover ceremony',
    checklist: ['Material Quality Checks', 'Factory-finish Joinery', 'Final Walkthrough & Keys Handover'],
  },
];

export default function DesignJourneySection() {
  const { language } = useApp();
  const isTe = language === 'te';

  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [viewMode, setViewMode] = useState('interactive'); // 'interactive' | 'roadmap'
  const [modalImage, setModalImage] = useState(null);

  const activeStage = DESIGN_JOURNEY_STAGES[activeStageIndex];

  const handleDiscussClick = (e) => {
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
      id="design-journey"
      className="bg-[#EDE3D3] section-padding border-b border-[#D8CFBF] relative overflow-hidden"
      aria-labelledby="journey-heading"
    >
      {/* Background Architectural Blueprint Texture */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none bg-repeat"
        style={{
          backgroundImage: 'radial-gradient(#252B35 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="container-luxury relative z-10">

        {/* ── HEADER BANNER ── */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-12">
          {/* Official Emblem & Monogram Tag */}
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-6 w-auto aspect-[1024/659] rounded overflow-hidden border border-[#C7A45D]/50 bg-[#252B35] shrink-0">
              <img
                src="/images/logo/sri-sana-logo.jpg"
                alt="SRI SANA Logo Emblem"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="w-8 h-px bg-[#C7A45D]" />
            <span className="text-[0.68rem] tracking-[0.24em] uppercase font-bold text-[#A98260]">
              SRI SANA INTERIORS · DESIGNING DREAMS
            </span>
            <span className="w-8 h-px bg-[#C7A45D]" />
          </div>

          <h2
            id="journey-heading"
            className="font-serif text-3xl sm:text-5xl lg:text-[3.2rem] font-medium text-[#252B35] leading-tight mb-4"
            style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
          >
            {isTe ? 'శ్రీ సానా ప్రాజెక్ట్ జర్నీ' : 'The SRI SANA Project Journey'}
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-[#5C5549] max-w-2xl mx-auto leading-relaxed">
            {isTe
              ? 'మీ ఆలోచనలను అందమైన, ఉపయోగకరమైన ఇంటీరియర్స్‌గా మార్చే స్పష్టమైన మరియు సమగ్రమైన ప్రక్రియ.'
              : 'A clear and collaborative process that turns your ideas into beautiful, functional interiors.'}
          </p>

          {/* View Mode Switcher Pills */}
          <div className="inline-flex p-1 bg-[#FAF7F2] border border-[#D8CFBF] rounded-full mt-6 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode('interactive')}
              className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                viewMode === 'interactive'
                  ? 'bg-[#263C36] text-[#EDE3D3] shadow-md'
                  : 'text-[#5C5549] hover:text-[#252B35]'
              }`}
            >
              {isTe ? 'దశలవారీ ప్రక్రియ' : 'Step-by-Step Working Stages'}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('roadmap')}
              className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                viewMode === 'roadmap'
                  ? 'bg-[#263C36] text-[#EDE3D3] shadow-md'
                  : 'text-[#5C5549] hover:text-[#252B35]'
              }`}
            >
              {isTe ? 'రోడ్‌మ్యాప్ గ్రాఫిక్' : 'Master Roadmap Overview'}
            </button>
          </div>
        </div>

        {/* ── MASTER ROADMAP GRAPHIC VIEW ── */}
        {viewMode === 'roadmap' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="mb-12 bg-[#FAF7F2] p-4 sm:p-6 lg:p-8 rounded-xs border-2 border-[#C7A45D] shadow-xl"
          >
            <div className="relative group overflow-hidden rounded-xs border border-[#D8CFBF] bg-[#252B35]">
              <img
                src="/images/process/sri-sana-project-journey-roadmap.jpg"
                alt="The SRI SANA Project Journey - Comprehensive 6-Stage Roadmap"
                className="w-full h-auto object-contain cursor-pointer transition-transform duration-500 group-hover:scale-[1.01]"
                onClick={() =>
                  setModalImage({
                    src: '/images/process/sri-sana-project-journey-roadmap.jpg',
                    title: 'The SRI SANA Project Journey',
                    desc: 'A clear and collaborative process that turns your ideas into beautiful, functional interiors.',
                  })
                }
              />
              <div className="absolute bottom-4 right-4 bg-[#252B35]/90 text-white text-xs px-3 py-1.5 rounded-2xs border border-[#C7A45D] backdrop-blur-xs flex items-center gap-1.5 pointer-events-none">
                <span>🔍 Click image to view full high-res roadmap</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#5C5549] border-t border-[#D8CFBF] pt-4">
              <span>01 Initial Inquiry → 02 Project Discussion → 03 Site Visit → 04 3D Presentation → 05 Client Approval → 06 Handover</span>
              <button
                type="button"
                onClick={() => setViewMode('interactive')}
                className="text-[#263C36] font-bold underline hover:text-[#A98260] cursor-pointer"
              >
                Inspect detailed working stage photos →
              </button>
            </div>
          </motion.div>
        )}

        {/* ── STEP-BY-STEP WORKING STAGES (INTERACTIVE VIEW) ── */}
        {viewMode === 'interactive' && (
          <>
            {/* Desktop / Tablet Winding Pathway Stepper */}
            <div className="hidden lg:block relative mb-12 bg-[#FAF7F2] p-8 xl:p-10 rounded-xs border border-[#D8CFBF] shadow-lg">

              {/* SVG Winding Road Pathway with Dual Gold Borders */}
              <div className="relative w-full h-[180px] mb-8 select-none">
                <svg
                  className="w-full h-full overflow-visible"
                  viewBox="0 0 1000 180"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  {/* Outer Golden Border */}
                  <path
                    d="M 50 140 C 180 140, 160 50, 300 50 C 420 50, 440 130, 560 130 C 680 130, 700 45, 820 45 C 900 45, 920 90, 950 90"
                    stroke="#C7A45D"
                    strokeWidth="24"
                    strokeLinecap="round"
                    className="opacity-40"
                  />
                  {/* Main Forest-Green Road Ribbon */}
                  <path
                    d="M 50 140 C 180 140, 160 50, 300 50 C 420 50, 440 130, 560 130 C 680 130, 700 45, 820 45 C 900 45, 920 90, 950 90"
                    stroke="#263C36"
                    strokeWidth="18"
                    strokeLinecap="round"
                  />
                  {/* Center Golden Dash Guidelines */}
                  <path
                    d="M 50 140 C 180 140, 160 50, 300 50 C 420 50, 440 130, 560 130 C 680 130, 700 45, 820 45 C 900 45, 920 90, 950 90"
                    stroke="#C7A45D"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                </svg>

                {/* 6 Milestone Nodes Placed Along the Winding Curve */}
                <div className="absolute inset-0 pointer-events-none">
                  {[
                    { left: '4%',  top: '72%' },
                    { left: '22%', top: '38%' },
                    { left: '40%', top: '22%' },
                    { left: '57%', top: '68%' },
                    { left: '76%', top: '20%' },
                    { left: '94%', top: '46%' },
                  ].map((pos, idx) => {
                    const stage = DESIGN_JOURNEY_STAGES[idx];
                    const isActive = activeStageIndex === idx;

                    return (
                      <div
                        key={stage.id}
                        style={{ left: pos.left, top: pos.top }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
                      >
                        <button
                          type="button"
                          onMouseEnter={() => setActiveStageIndex(idx)}
                          onClick={() => setActiveStageIndex(idx)}
                          aria-label={`Milestone ${stage.number}: ${stage.title}`}
                          className="group relative flex flex-col items-center cursor-pointer transition-all duration-300 focus:outline-none"
                        >
                          {/* Milestone Gold Teardrop Badge */}
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 shadow-md ${
                              isActive
                                ? 'bg-[#C7A45D] text-[#252B35] scale-125 ring-4 ring-[#263C36] ring-offset-2 shadow-[0_0_22px_rgba(199,164,93,0.7)]'
                                : 'bg-[#252B35] text-[#EDE3D3] border-2 border-[#C7A45D] group-hover:scale-110 group-hover:bg-[#C7A45D] group-hover:text-[#252B35]'
                            }`}
                          >
                            {stage.number}
                          </div>

                          {/* Floating Micro Label */}
                          <span
                            className={`mt-2 text-[0.64rem] uppercase tracking-wider font-bold whitespace-nowrap px-2.5 py-0.5 rounded-2xs transition-colors duration-200 shadow-xs ${
                              isActive
                                ? 'bg-[#263C36] text-[#EDE3D3] ring-1 ring-[#C7A45D]'
                                : 'bg-white text-[#252B35] border border-[#D8CFBF] group-hover:bg-[#252B35] group-hover:text-white'
                            }`}
                          >
                            {stage.title}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ── ACTIVE STAGE SPOTLIGHT CARD ── */}
              <div className="bg-white border-2 border-[#C7A45D] p-6 xl:p-8 rounded-xs shadow-xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                  >
                    {/* Left 6 Cols: High-Resolution Process Photograph */}
                    <div className="lg:col-span-6 relative">
                      <div
                        className="relative aspect-[16/11] overflow-hidden rounded-xs border-2 border-[#D8CFBF] bg-[#252B35] cursor-pointer group shadow-inner"
                        onClick={() =>
                          setModalImage({
                            src: activeStage.image,
                            title: `Stage ${activeStage.number}: ${activeStage.title}`,
                            desc: activeStage.desc,
                          })
                        }
                      >
                        <img
                          src={activeStage.image}
                          alt={activeStage.visualAlt}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                          <span className="text-white text-xs bg-[#252B35]/80 px-3 py-1 rounded-2xs border border-[#C7A45D]">
                            🔍 Click to expand image
                          </span>
                        </div>
                        <div className="absolute top-3 left-3 bg-[#C7A45D] text-[#252B35] text-[0.65rem] font-bold tracking-widest uppercase px-3 py-1 shadow-sm">
                          Stage {activeStage.number} of 06
                        </div>
                        <div className="absolute bottom-3 left-3 bg-[#252B35]/90 text-white text-[0.62rem] font-medium tracking-wider uppercase px-2.5 py-1 border border-white/20 backdrop-blur-xs">
                          {isTe ? activeStage.keyNoteTe : activeStage.keyNote}
                        </div>
                      </div>
                    </div>

                    {/* Right 6 Cols: Stage Headline, Narrative, and Process Checklist */}
                    <div className="lg:col-span-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#C7A45D]" />
                          <span className="text-[0.68rem] tracking-[0.2em] uppercase font-bold text-[#A98260]">
                            Working Process Stage {activeStage.number}
                          </span>
                        </div>

                        <h3
                          className="font-serif text-2xl sm:text-3xl font-medium text-[#252B35] mb-2 leading-tight"
                          style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
                        >
                          {isTe ? activeStage.titleTe : activeStage.title}
                        </h3>

                        <p className="text-xs font-semibold text-[#A98260] uppercase tracking-wider mb-4">
                          {isTe ? activeStage.subtitleTe : activeStage.subtitle}
                        </p>

                        <p className="text-sm text-[#5C5549] leading-relaxed mb-5 font-normal">
                          {isTe ? activeStage.descTe : activeStage.desc}
                        </p>

                        {/* Checklist tags matching reference diorama */}
                        <div className="mb-5">
                          <span className="text-[0.68rem] uppercase font-bold text-[#252B35] tracking-wider block mb-2">
                            Key Process Actions:
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {activeStage.checklist.map((item, idx) => (
                              <span
                                key={idx}
                                className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FAF7F2] border border-[#D8CFBF] rounded-2xs text-xs font-medium text-[#263C36]"
                              >
                                <span className="text-[#C7A45D] font-bold">✓</span>
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Standard Principle Box */}
                        <div className="bg-[#FAF7F2] p-3.5 border-l-4 border-[#263C36] rounded-2xs text-xs text-[#252B35]">
                          <span className="font-bold text-[#263C36]">Process Principle: </span>
                          <span className="text-[#5C5549]">
                            {isTe ? activeStage.keyNoteTe : activeStage.keyNote}
                          </span>
                        </div>
                      </div>

                      {/* Stage Quick Switch Controls */}
                      <div className="pt-6 mt-6 border-t border-[#D8CFBF]/60 flex items-center justify-between text-xs font-semibold">
                        <button
                          disabled={activeStageIndex === 0}
                          onClick={() => setActiveStageIndex((p) => Math.max(0, p - 1))}
                          className="px-3.5 py-1.5 border border-[#D8CFBF] rounded-2xs uppercase tracking-wider text-[#252B35] hover:bg-[#252B35] hover:text-white disabled:opacity-30 cursor-pointer transition-colors"
                        >
                          ← Previous Stage
                        </button>
                        <span className="text-[0.72rem] text-[#A98260] tracking-widest uppercase font-bold">
                          Stage {activeStageIndex + 1} of 06
                        </span>
                        <button
                          disabled={activeStageIndex === DESIGN_JOURNEY_STAGES.length - 1}
                          onClick={() => setActiveStageIndex((p) => Math.min(DESIGN_JOURNEY_STAGES.length - 1, p + 1))}
                          className="px-3.5 py-1.5 bg-[#263C36] text-white rounded-2xs uppercase tracking-wider hover:bg-[#324f47] disabled:opacity-30 cursor-pointer transition-colors"
                        >
                          Next Stage →
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Mobile & Tablet Responsive Stepper */}
            <div className="lg:hidden mb-12 space-y-6">
              {/* Milestone Number Tap Buttons */}
              <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
                {DESIGN_JOURNEY_STAGES.map((stg, i) => {
                  const isSelected = activeStageIndex === i;
                  return (
                    <button
                      key={stg.id}
                      onClick={() => setActiveStageIndex(i)}
                      className={`py-3 px-1 rounded-xs flex flex-col items-center justify-center border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#C7A45D] text-[#252B35] border-[#C7A45D] font-bold shadow-md scale-102'
                          : 'bg-white text-[#252B35] border-[#D8CFBF] hover:border-[#A98260]'
                      }`}
                    >
                      <span className="text-xs font-bold">{stg.number}</span>
                      <span className="text-[0.55rem] uppercase tracking-tighter truncate max-w-full">
                        Step {i + 1}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Mobile Stage Card */}
              <div className="bg-white border-2 border-[#C7A45D] p-5 rounded-xs shadow-md">
                <div
                  className="relative aspect-[16/10] overflow-hidden rounded-2xs bg-[#252B35] mb-4 cursor-pointer"
                  onClick={() =>
                    setModalImage({
                      src: activeStage.image,
                      title: `Stage ${activeStage.number}: ${activeStage.title}`,
                      desc: activeStage.desc,
                    })
                  }
                >
                  <img
                    src={activeStage.image}
                    alt={activeStage.visualAlt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-[#C7A45D] text-[#252B35] text-[0.6rem] font-bold uppercase tracking-wider px-2.5 py-0.5">
                    Stage {activeStage.number} of 06
                  </div>
                  <div className="absolute bottom-2.5 right-2.5 bg-black/70 text-white text-[0.6rem] px-2 py-0.5 rounded-2xs">
                    Tap to expand
                  </div>
                </div>

                <h3
                  className="font-serif text-xl font-medium text-[#252B35] mb-1"
                  style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
                >
                  {isTe ? activeStage.titleTe : activeStage.title}
                </h3>

                <p className="text-[0.7rem] font-semibold text-[#A98260] uppercase tracking-wider mb-2">
                  {isTe ? activeStage.subtitleTe : activeStage.subtitle}
                </p>

                <p className="text-xs text-[#5C5549] leading-relaxed mb-4">
                  {isTe ? activeStage.descTe : activeStage.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {activeStage.checklist.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 bg-[#FAF7F2] border border-[#D8CFBF] rounded-2xs text-[0.68rem] text-[#263C36]"
                    >
                      ✓ {item}
                    </span>
                  ))}
                </div>

                <div className="p-3 bg-[#FAF7F2] border-l-3 border-[#263C36] rounded-2xs text-[0.72rem] text-[#252B35]">
                  <span className="font-bold">Standard: </span>
                  <span>{isTe ? activeStage.keyNoteTe : activeStage.keyNote}</span>
                </div>
              </div>
            </div>
          </>
        )}

        {/* ── PROMINENT CTA BUTTON (Discuss Your Project →) ── */}
        <div className="text-center pt-4">
          <a
            href="#book-consultation"
            onClick={handleDiscussClick}
            className="inline-flex items-center gap-3 px-8 sm:px-10 py-4 bg-[#263C36] text-white hover:bg-[#1d2f2a] border-2 border-[#C7A45D] font-bold text-xs sm:text-sm uppercase tracking-[0.16em] transition-all duration-300 shadow-xl rounded-full group cursor-pointer"
          >
            <span>{isTe ? 'మీ ప్రాజెక్ట్‌ను చర్చించండి' : 'DISCUSS YOUR PROJECT'}</span>
            <span className="text-[#C7A45D] text-base group-hover:translate-x-1.5 transition-transform duration-200">
              →
            </span>
          </a>
          <p className="text-[0.74rem] text-[#5C5549] mt-3">
            {isTe
              ? 'ప్రారంభ సంప్రదింపు ఉచితం. ముందుకు సాగడానికి ఆసక్తి ఉన్నప్పుడు మాత్రమే సైట్ సందర్శన.'
              : 'Initial requirement discussion. Site visits arranged upon mutual interest to proceed.'}
          </p>
        </div>

      </div>

      {/* ── IMAGE LIGHTBOX MODAL ── */}
      {modalImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModalImage(null)}
        >
          <div
            className="bg-[#FAF7F2] border-2 border-[#C7A45D] max-w-4xl w-full max-h-[90vh] overflow-hidden rounded-xs shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 bg-[#252B35] text-white flex items-center justify-between border-b border-[#C7A45D]">
              <div>
                <h4 className="font-serif text-lg font-medium text-[#EDE3D3]">{modalImage.title}</h4>
                <p className="text-xs text-[#A98260]">{modalImage.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => setModalImage(null)}
                className="text-white hover:text-[#C7A45D] text-2xl font-bold px-2 py-1 cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="p-2 overflow-auto flex items-center justify-center bg-[#1a1e24] max-h-[75vh]">
              <img
                src={modalImage.src}
                alt={modalImage.title}
                className="max-h-[70vh] w-auto object-contain rounded-2xs"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
