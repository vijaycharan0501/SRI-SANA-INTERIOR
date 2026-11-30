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
    desc: 'Get in touch with SRI SANA and share your interior requirements, expectations, and initial ideas.',
    descTe: 'శ్రీ సానా బృందాన్ని సంప్రదించి మీ ఇంటీరియర్ అవసరాలు, ప్రాధాన్యతలు మరియు అంచనాలను పంచుకోండి.',
    image: '/images/projects/commercial/sri-sana-design-studio-consultation.jpg',
    keyNote: 'First Contact & Requirement Outline',
    keyNoteTe: 'మొదటి సంప్రదింపు & ప్రాథమిక పరిశీలన',
    visualAlt: 'Customer inquiry and consultation workstation at SRI SANA studio',
  },
  {
    id: 'stage-02',
    number: '02',
    title: 'Project Discussion',
    titleTe: 'ప్రాజెక్ట్ సమగ్ర చర్చ',
    subtitle: 'Understanding Style, Budget & Scope',
    subtitleTe: 'శైలి, బడ్జెట్ మరియు ప్రాజెక్ట్ పరిధి సమగ్ర అవగాహన',
    desc: 'We understand your needs, preferred style, budget, expectations, and project scope before moving forward.',
    descTe: 'ముందుకు సాగడానికి ముందే మేము మీ జీవనశైలి, అంచనాలు, బడ్జెట్ మరియు ప్రాజెక్ట్ పరిధిని లోతుగా చర్చిస్తాము.',
    image: '/images/projects/commercial/built-in-display-niche-cabinet.jpg',
    keyNote: 'Discovery & Consultation Alignment',
    keyNoteTe: 'స్పష్టమైన ప్రణాళిక & బడ్జెట్ సమన్వయం',
    visualAlt: 'Interior design discussion and consultation layout',
  },
  {
    id: 'stage-03',
    number: '03',
    title: 'Site Visit & Measurements',
    titleTe: 'సైట్ విజిట్ & ఖచ్చితమైన కొలతలు',
    subtitle: 'Laser Room Survey & Spatial Assessment',
    subtitleTe: 'లేజర్ కొలతలు మరియు వాస్తవ సైట్ పరిశీలన',
    desc: 'When you are genuinely interested in proceeding, we visit your space and take accurate measurements to understand its layout and requirements.',
    descTe: 'మీరు ముందుకు సాగడానికి ఆసక్తి చూపినప్పుడు, మేము మీ స్పేస్‌ను సందర్శించి ఖచ్చితమైన లేజర్ కొలతలు తీసుకుంటాము.',
    image: '/images/projects/wooden-interiors/custom-wooden-partition-screen.jpg',
    keyNote: 'Arranged when interested in proceeding',
    keyNoteTe: 'ముందుకు సాగడానికి ఆసక్తి ఉన్నప్పుడు మాత్రమే సైట్ సందర్శన',
    visualAlt: 'Actual property site inspection and architectural measurement',
  },
  {
    id: 'stage-04',
    number: '04',
    title: '3D Design Development & Presentation',
    titleTe: '3D డిజైన్ డెవలప్‌మెంట్ & ప్రెజెంటేషన్',
    subtitle: 'Photorealistic Spatial Room Modeling',
    subtitleTe: 'ఖచ్చితమైన కొలతలతో ఫోటోరియలిస్టిక్ 3D మోడల్',
    desc: 'We develop a detailed 3D interior design based on your actual space, measurements, requirements, and preferences, then present the proposal for your review.',
    descTe: 'మీ వాస్తవ కొలతలు మరియు ప్రాధాన్యతల ఆధారంగా సమగ్ర 3D మోడల్ రూపొందించి మీ సమీక్ష కోసం ప్రదర్శిస్తాము.',
    image: '/images/projects/bedrooms/master-bedroom-arched-fluted-cove.jpg',
    keyNote: 'Exact Scale 3D Visualization',
    keyNoteTe: 'వాస్తవిక 3D ఇంటీరియర్ ప్రెజెంటేషన్',
    visualAlt: 'Detailed 3D interior design proposal and spatial model',
  },
  {
    id: 'stage-05',
    number: '05',
    title: 'Design Review & Approval',
    titleTe: 'డిజైన్ సమీక్ష & క్లయింట్ ఆమోదం',
    subtitle: 'Feedback, Refinements & Formal Sign-Off',
    subtitleTe: 'అభిప్రాయాలు, మార్పులు మరియు అధికారిక సంతకం',
    desc: 'Review the proposed design, share your feedback, discuss necessary changes, and finalize the design together after your approval.',
    descTe: 'ప్రతిపాదిత డిజైన్‌ను సమీక్షించండి, మీ మార్పులను చర్చించండి మరియు మీ అధికారిక ఆమోదం తర్వాత మాత్రమే పనులు ప్రారంభమవుతాయి.',
    image: '/images/projects/bedrooms/luxury-arch-headboard-suite.jpg',
    keyNote: 'Execution proceeds strictly after sign-off',
    keyNoteTe: 'క్లయింట్ ఆమోదం తర్వాతే ఎగ్జిక్యూషన్ మొదలవుతుంది',
    visualAlt: 'Client design review, 3D presentation and approval process',
  },
  {
    id: 'stage-06',
    number: '06',
    title: 'Material Planning, Execution & Handover',
    titleTe: 'మెటీరియల్ ప్లానింగ్, ఎగ్జిక్యూషన్ & హ్యాండోవర్',
    subtitle: '1. Materials Planned → 2. Turnkey Execution → 3. Quality Handover',
    subtitleTe: '1. మెటీరియల్స్ ఎంపిక → 2. నైపుణ్యంతో పని → 3. సకాలంలో అప్పగింత',
    desc: 'After design approval, we plan the materials and finishes, execute the approved interior work with care, complete quality checks, and hand over your finished space.',
    descTe: 'డిజైన్ ఆమోదం తర్వాత, మేము గ్రానైట్, లామినేట్స్ మరియు లైటింగ్ మెటీరియల్స్‌ను ప్లాన్ చేసి, నాణ్యతతో కూడిన పనిని పూర్తి చేసి సకాలంలో అప్పగిస్తాము.',
    image: '/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg',
    keyNote: 'Sequence: Material Plan → Execution → Quality Handover',
    keyNoteTe: 'ఖచ్చితమైన క్రమం: మెటీరియల్ ప్లానింగ్ → పని పూర్తి → హ్యాండోవర్',
    visualAlt: 'Completed luxury interior craftsmanship and final space handover',
  },
];

export default function DesignJourneySection() {
  const { language } = useApp();
  const isTe = language === 'te';

  const [activeStageIndex, setActiveStageIndex] = useState(0);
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
      {/* Background Architectural Blueprint Sketch Texture */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none bg-repeat"
        style={{
          backgroundImage: 'radial-gradient(#252B35 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="container-luxury relative z-10">

        {/* ── HEADER BANNER ── */}
        <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16">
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
            {isTe ? 'శ్రీ సానా ప్రాజెక్ట్ జర్నీ' : 'The SRI SANA Design Journey'}
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-[#5C5549] max-w-2xl mx-auto leading-relaxed">
            {isTe
              ? 'మీ ఆలోచనలను అందమైన, ఉపయోగకరమైన ఇంటీరియర్స్‌గా మార్చే స్పష్టమైన మరియు సమగ్రమైన ప్రక్రియను అనుభవించండి.'
              : 'A clear and collaborative process that turns your ideas into beautiful, functional interiors.'}
          </p>
        </div>

        {/* ── INTERACTIVE WINDING ROADMAP (DESKTOP / TABLET VISUALIZATION) ── */}
        <div className="hidden lg:block relative mb-12 bg-[#FAF7F2] p-8 xl:p-12 rounded-xs border border-[#D8CFBF] shadow-lg">

          {/* SVG Winding Road Pathway with Dual Gold Borders */}
          <div className="relative w-full h-[180px] mb-8 select-none">
            <svg
              className="w-full h-full overflow-visible"
              viewBox="0 0 1000 180"
              fill="none"
              preserveAspectRatio="none"
            >
              {/* Outer Golden Glow Border */}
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

            {/* 6 Connected Milestone Nodes Placed Along the Winding Curve */}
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
                      className={`group relative flex flex-col items-center cursor-pointer transition-all duration-300 focus:outline-none`}
                    >
                      {/* Milestone Gold Teardrop Badge */}
                      <div
                        className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 shadow-md ${
                          isActive
                            ? 'bg-[#C7A45D] text-[#252B35] scale-125 ring-4 ring-[#263C36] ring-offset-2 shadow-[0_0_20px_rgba(199,164,93,0.7)]'
                            : 'bg-[#252B35] text-[#EDE3D3] border-2 border-[#C7A45D] group-hover:scale-110 group-hover:bg-[#C7A45D] group-hover:text-[#252B35]'
                        }`}
                      >
                        {stage.number}
                      </div>

                      {/* Floating Micro Label */}
                      <span
                        className={`mt-2 text-[0.62rem] uppercase tracking-wider font-bold whitespace-nowrap px-2 py-0.5 rounded-2xs transition-colors duration-200 ${
                          isActive
                            ? 'bg-[#263C36] text-[#EDE3D3] shadow-xs'
                            : 'bg-white/80 text-[#252B35] border border-[#D8CFBF] group-hover:bg-[#252B35] group-hover:text-white'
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
                {/* Left 6 Cols: Stage Photograph & Micro-Badge */}
                <div className="lg:col-span-6 relative">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xs border border-[#D8CFBF] bg-[#252B35]">
                    <img
                      src={activeStage.image}
                      alt={activeStage.visualAlt}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-103"
                    />
                    <div className="absolute top-3 left-3 bg-[#C7A45D] text-[#252B35] text-[0.62rem] font-bold tracking-widest uppercase px-3 py-1 shadow-sm">
                      Stage {activeStage.number} of 06
                    </div>
                    <div className="absolute bottom-3 left-3 bg-[#252B35]/90 text-white text-[0.6rem] font-medium tracking-wider uppercase px-2.5 py-1 border border-white/20 backdrop-blur-xs">
                      {isTe ? activeStage.keyNoteTe : activeStage.keyNote}
                    </div>
                  </div>
                </div>

                {/* Right 6 Cols: Stage Headline, Narrative, and Business Rule */}
                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 rounded-full bg-[#C7A45D]" />
                      <span className="text-[0.68rem] tracking-[0.2em] uppercase font-bold text-[#A98260]">
                        Milestone {activeStage.number}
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

                    <p className="text-sm text-[#5C5549] leading-relaxed mb-6 font-normal">
                      {isTe ? activeStage.descTe : activeStage.desc}
                    </p>

                    {/* Verifiable Stage Standard Pill */}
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
                      className="px-3 py-1.5 border border-[#D8CFBF] rounded-2xs uppercase tracking-wider text-[#252B35] hover:bg-[#252B35] hover:text-white disabled:opacity-30 cursor-pointer transition-colors"
                    >
                      ← Previous Stage
                    </button>
                    <span className="text-[0.7rem] text-[#A98260] tracking-widest uppercase">
                      {activeStageIndex + 1} / 06
                    </span>
                    <button
                      disabled={activeStageIndex === DESIGN_JOURNEY_STAGES.length - 1}
                      onClick={() => setActiveStageIndex((p) => Math.min(DESIGN_JOURNEY_STAGES.length - 1, p + 1))}
                      className="px-3 py-1.5 bg-[#263C36] text-white rounded-2xs uppercase tracking-wider hover:bg-[#324f47] disabled:opacity-30 cursor-pointer transition-colors"
                    >
                      Next Stage →
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ── MOBILE & TABLET RESPONSIVE JOURNEY STEPPER ── */}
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
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xs bg-[#252B35] mb-4">
              <img
                src={activeStage.image}
                alt={activeStage.visualAlt}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2.5 left-2.5 bg-[#C7A45D] text-[#252B35] text-[0.6rem] font-bold uppercase tracking-wider px-2.5 py-0.5">
                Stage {activeStage.number} of 06
              </div>
            </div>

            <h3
              className="font-serif text-xl font-medium text-[#252B35] mb-1"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTe ? activeStage.titleTe : activeStage.title}
            </h3>

            <p className="text-[0.7rem] font-semibold text-[#A98260] uppercase tracking-wider mb-3">
              {isTe ? activeStage.subtitleTe : activeStage.subtitle}
            </p>

            <p className="text-xs text-[#5C5549] leading-relaxed mb-4">
              {isTe ? activeStage.descTe : activeStage.desc}
            </p>

            <div className="p-3 bg-[#FAF7F2] border-l-3 border-[#263C36] rounded-2xs text-[0.72rem] text-[#252B35]">
              <span className="font-bold">Standard: </span>
              <span>{isTe ? activeStage.keyNoteTe : activeStage.keyNote}</span>
            </div>
          </div>
        </div>

        {/* ── PROMINENT CTA BUTTON (Discuss Your Project →) ── */}
        <div className="text-center pt-2">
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
          <p className="text-[0.72rem] text-[#5C5549] mt-3">
            {isTe
              ? 'ప్రారంభ సంప్రదింపు ఉచితం. ముందుకు సాగడానికి ఆసక్తి ఉన్నప్పుడు మాత్రమే సైట్ సందర్శన.'
              : 'Initial requirement discussion. Site visits arranged upon mutual interest to proceed.'}
          </p>
        </div>

      </div>
    </section>
  );
}
