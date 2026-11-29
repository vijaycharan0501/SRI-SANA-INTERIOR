import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useApp } from '@context/AppContext';
import { DESIGN_TO_REALITY_PROJECTS } from '@constants/brand';
import ComparisonSlider from '@components/ui/ComparisonSlider';
import Lightbox from '@components/ui/Lightbox';

// Clean inline SVG icons
const IconRuler = ({ className = 'w-5 h-5' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 21h18M3 7h18M6 7v4m4-4v2m4-2v4m4-4v2" />
  </svg>
);
const IconSparkles = ({ className = 'w-5 h-5' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);
const IconCheckCircle = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const IconShieldCheck = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);
const IconLayers = ({ className = 'w-5 h-5' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
  </svg>
);
const IconArrowRight = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

export default function DesignToReality() {
  const { language } = useApp();
  const isTe = language === 'te';

  const [activeProjectId, setActiveProjectId] = useState(DESIGN_TO_REALITY_PROJECTS[0].id);
  const [selectedStageTab, setSelectedStageTab] = useState('slider'); // 'slider' | 'threeStages'
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const activeProject =
    DESIGN_TO_REALITY_PROJECTS.find((p) => p.id === activeProjectId) || DESIGN_TO_REALITY_PROJECTS[0];

  const projectImages = [
    activeProject.stages.originalSite.image,
    activeProject.stages.threeDDesign.image,
    activeProject.stages.completedInterior.image,
  ];

  const handleOpenLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="page-enter pt-20 bg-[#EDE3D3] min-h-screen">
      {/* ── HEADER BANNER ── */}
      <section className="bg-[#252B35] text-white py-14 sm:py-20 border-b border-[#D8CFBF]/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#263C36]/40 via-transparent to-transparent pointer-events-none" />
        <div className="container-luxury text-center max-w-4xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#C7A45D]/15 border border-[#C7A45D]/30 rounded-full mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C7A45D]" />
            <span className="text-[0.68rem] tracking-[0.2em] uppercase font-semibold text-[#C7A45D]">
              {isTe ? 'వాస్తవ దృశ్యం నుండి ప్రత్యక్ష రూపం' : 'Transparent 3-Stage Design Workflow'}
            </span>
          </div>

          <h1
            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-white mb-4 leading-tight"
            style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
          >
            {isTe ? 'డిజైన్ నుండి వాస్తవికత వరకు' : 'From 3D Vision to Built Reality'}
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-[#EDE3D3]/85 max-w-2xl mx-auto leading-relaxed">
            {isTe
              ? 'శ్రీ సానా ఇంటీరియర్స్‌లో, మేము ప్రతి అడుగును పారదర్శకంగా ఉంచుతాము. సైట్ కొలతల నుండి ఖచ్చితమైన 3D మోడలింగ్, మీ ఆమోదం మరియు నైపుణ్యంతో కూడిన తుది ఇంటీరియర్ వరకు ప్రతి దశను ఇక్కడ చూడండి.'
              : 'At SRI SANA Interiors, every space follows a disciplined architectural sequence. Experience how initial site laser measurements transform into approved 3D models and turnkey executions.'}
          </p>

          {/* Quick Pillar Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/10 max-w-3xl mx-auto text-left">
            <div className="flex items-start gap-3 bg-[#1D222A]/60 p-3.5 rounded-xs border border-white/5">
              <IconRuler className="w-5 h-5 text-[#C7A45D] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-white uppercase tracking-wider">Stage 01: Site Survey</p>
                <p className="text-[0.72rem] text-[#EDE3D3]/70 mt-0.5">Laser precision room & MEP documentation</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-[#1D222A]/60 p-3.5 rounded-xs border border-[#C7A45D]/30">
              <IconSparkles className="w-5 h-5 text-[#C7A45D] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-white uppercase tracking-wider">Stage 02: 3D Approval</p>
                <p className="text-[0.72rem] text-[#EDE3D3]/70 mt-0.5">Customer reviews & signs off before execution</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-[#1D222A]/60 p-3.5 rounded-xs border border-white/5">
              <IconCheckCircle className="w-5 h-5 text-[#C7A45D] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-white uppercase tracking-wider">Stage 03: Execution</p>
                <p className="text-[0.72rem] text-[#EDE3D3]/70 mt-0.5">Factory modular joinery & on-site craftsmanship</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROJECT SELECTOR TABS ── */}
      <section className="py-8 bg-[#EDE3D3] border-b border-[#D8CFBF]">
        <div className="container-luxury">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {DESIGN_TO_REALITY_PROJECTS.map((proj) => {
              const isSelected = proj.id === activeProject.id;
              return (
                <button
                  key={proj.id}
                  onClick={() => setActiveProjectId(proj.id)}
                  className={`px-5 py-3 rounded-xs text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-[#252B35] text-white border-[#252B35] shadow-md scale-102'
                      : 'bg-[#F5EFE6] text-[#252B35] border-[#D8CFBF] hover:border-[#A98260] hover:bg-white'
                  }`}
                >
                  <span className="block text-[0.62rem] uppercase tracking-widest text-[#A98260]">
                    {proj.category}
                  </span>
                  <span>{isTe ? proj.titleTe : proj.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── MAIN INTERACTIVE SHOWCASE ── */}
      <section className="section-padding bg-[#EDE3D3]">
        <div className="container-luxury max-w-6xl">

          {/* Project Title and Metadata Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#D8CFBF] mb-8">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#A98260] font-semibold mb-1">
                <span>{activeProject.location}</span>
                <span>•</span>
                <span>{activeProject.area}</span>
              </div>
              <h2
                className="font-serif text-2xl sm:text-4xl text-[#252B35] font-semibold"
                style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
              >
                {isTe ? activeProject.titleTe : activeProject.title}
              </h2>
            </div>

            {/* View Mode Switcher */}
            <div className="flex items-center gap-2 bg-[#F5EFE6] p-1 border border-[#D8CFBF] rounded-xs self-start md:self-auto">
              <button
                onClick={() => setSelectedStageTab('slider')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-2xs transition-all cursor-pointer ${
                  selectedStageTab === 'slider'
                    ? 'bg-[#252B35] text-white shadow-xs'
                    : 'text-[#252B35]/70 hover:text-[#252B35]'
                }`}
              >
                Interactive Comparison Slider
              </button>
              <button
                onClick={() => setSelectedStageTab('threeStages')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-2xs transition-all cursor-pointer ${
                  selectedStageTab === 'threeStages'
                    ? 'bg-[#252B35] text-white shadow-xs'
                    : 'text-[#252B35]/70 hover:text-[#252B35]'
                }`}
              >
                All 3 Stages Side-by-Side
              </button>
            </div>
          </div>

          {/* ── VIEW A: INTERACTIVE COMPARISON SLIDER ── */}
          {selectedStageTab === 'slider' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white p-4 sm:p-8 rounded-xs border border-[#D8CFBF] shadow-lg mb-10"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b border-[#D8CFBF]/40 gap-2">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-medium text-[#252B35]">
                    Interactive Drag: 3D Design Proposal vs Completed Execution
                  </h3>
                  <p className="text-xs text-[#252B35]/75 mt-0.5">
                    Drag the divider left or right to inspect the exact fidelity between the approved 3D model and the finished interior.
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs text-[#252B35]/80 font-medium">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#C7A45D]" />
                    Left: 3D Proposal
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#263C36]" />
                    Right: Completed
                  </span>
                </div>
              </div>

              {/* Slider Instance */}
              <div className="relative">
                <ComparisonSlider
                  beforeImage={activeProject.stages.threeDDesign.image}
                  afterImage={activeProject.stages.completedInterior.image}
                  beforeLabel="3D Design Proposal"
                  afterLabel="Completed Interior"
                  aspectRatio="aspect-[16/10] sm:aspect-[16/9]"
                />
              </div>

              {/* Stage Note */}
              <div className="mt-4 p-4 bg-[#EDE3D3]/60 border border-[#D8CFBF] rounded-xs text-xs text-[#252B35] flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <IconShieldCheck className="w-4 h-4 text-[#263C36] shrink-0" />
                  <span className="font-semibold">Customer Review & Sign-Off:</span>
                  <span className="text-[#252B35]/80">{activeProject.approvalNotes}</span>
                </div>
                <span className="text-[0.7rem] uppercase tracking-wider text-[#A98260] font-semibold">
                  Duration: {activeProject.executionDuration}
                </span>
              </div>
            </motion.div>
          )}

          {/* ── VIEW B: THREE STAGES DETAILED PROGRESSION CARDS ── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">

            {/* STAGE 1: ORIGINAL SITE */}
            <div className="bg-white border border-[#D8CFBF] rounded-xs overflow-hidden shadow-md flex flex-col justify-between group hover:border-[#A98260] transition-all">
              <div>
                <div
                  className="relative aspect-[16/11] overflow-hidden bg-[#252B35] cursor-pointer"
                  onClick={() => handleOpenLightbox(0)}
                >
                  <img
                    src={activeProject.stages.originalSite.image}
                    alt={activeProject.stages.originalSite.title}
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-[#252B35]/90 text-white text-[0.62rem] font-bold tracking-wider uppercase px-2.5 py-1 border border-white/20">
                    Stage 1: Original Site
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/60 text-white text-[0.6rem] px-2 py-0.5 rounded-2xs opacity-0 group-hover:opacity-100 transition-opacity">
                    Click to Zoom
                  </div>
                </div>

                <div className="p-5">
                  <div className="text-[0.65rem] uppercase tracking-widest text-[#A98260] font-bold mb-1">
                    {activeProject.stages.originalSite.date}
                  </div>
                  <h4 className="font-serif text-lg font-medium text-[#252B35] mb-2">
                    {activeProject.stages.originalSite.title}
                  </h4>
                  <p className="text-xs text-[#252B35]/75 leading-relaxed">
                    {activeProject.stages.originalSite.desc}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <div className="pt-3 border-t border-[#D8CFBF]/50 flex items-center justify-between text-[0.7rem]">
                  <span className="text-[#263C36] font-semibold flex items-center gap-1">
                    <IconCheckCircle className="w-3.5 h-3.5 text-[#263C36]" /> Laser Measured
                  </span>
                  <span className="text-[#A98260]">Baseline Survey</span>
                </div>
              </div>
            </div>

            {/* STAGE 2: 3D DESIGN PROPOSAL */}
            <div className="bg-[#252B35] text-white border-2 border-[#C7A45D] rounded-xs overflow-hidden shadow-xl flex flex-col justify-between relative group">
              <div className="absolute top-0 right-0 bg-[#C7A45D] text-[#252B35] text-[0.58rem] font-bold uppercase tracking-wider px-3 py-1 shadow-md z-10">
                Approval Gate
              </div>

              <div>
                <div
                  className="relative aspect-[16/11] overflow-hidden bg-black cursor-pointer"
                  onClick={() => handleOpenLightbox(1)}
                >
                  <img
                    src={activeProject.stages.threeDDesign.image}
                    alt={activeProject.stages.threeDDesign.title}
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-[#C7A45D] text-[#252B35] text-[0.62rem] font-bold tracking-wider uppercase px-2.5 py-1">
                    Stage 2: 3D Proposal
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/60 text-white text-[0.6rem] px-2 py-0.5 rounded-2xs opacity-0 group-hover:opacity-100 transition-opacity">
                    Click to Zoom
                  </div>
                </div>

                <div className="p-5">
                  <div className="text-[0.65rem] uppercase tracking-widest text-[#C7A45D] font-bold mb-1">
                    {activeProject.stages.threeDDesign.date}
                  </div>
                  <h4 className="font-serif text-lg font-medium text-white mb-2">
                    {activeProject.stages.threeDDesign.title}
                  </h4>
                  <p className="text-xs text-[#EDE3D3]/85 leading-relaxed">
                    {activeProject.stages.threeDDesign.desc}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[0.7rem]">
                  <span className="text-[#C7A45D] font-bold flex items-center gap-1">
                    <IconCheckCircle className="w-3.5 h-3.5 text-[#C7A45D]" /> Sign-Off Required
                  </span>
                  <span className="text-[#EDE3D3]/70">Zero Surprises</span>
                </div>
              </div>
            </div>

            {/* STAGE 3: COMPLETED INTERIOR */}
            <div className="bg-white border border-[#D8CFBF] rounded-xs overflow-hidden shadow-md flex flex-col justify-between group hover:border-[#263C36] transition-all">
              <div>
                <div
                  className="relative aspect-[16/11] overflow-hidden bg-[#252B35] cursor-pointer"
                  onClick={() => handleOpenLightbox(2)}
                >
                  <img
                    src={activeProject.stages.completedInterior.image}
                    alt={activeProject.stages.completedInterior.title}
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-[#263C36] text-white text-[0.62rem] font-bold tracking-wider uppercase px-2.5 py-1 border border-white/20">
                    Stage 3: Completed
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/60 text-white text-[0.6rem] px-2 py-0.5 rounded-2xs opacity-0 group-hover:opacity-100 transition-opacity">
                    Click to Zoom
                  </div>
                </div>

                <div className="p-5">
                  <div className="text-[0.65rem] uppercase tracking-widest text-[#A98260] font-bold mb-1">
                    {activeProject.stages.completedInterior.date}
                  </div>
                  <h4 className="font-serif text-lg font-medium text-[#252B35] mb-2">
                    {activeProject.stages.completedInterior.title}
                  </h4>
                  <p className="text-xs text-[#252B35]/75 leading-relaxed">
                    {activeProject.stages.completedInterior.desc}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <div className="pt-3 border-t border-[#D8CFBF]/50 flex items-center justify-between text-[0.7rem]">
                  <span className="text-[#263C36] font-semibold flex items-center gap-1">
                    <IconCheckCircle className="w-3.5 h-3.5 text-[#263C36]" /> 100% Faithful
                  </span>
                  <span className="text-[#A98260]">Handover Complete</span>
                </div>
              </div>
            </div>

          </div>

          {/* ── PROJECT SPECIFICATIONS & MATERIALS PANEL ── */}
          <div className="bg-[#F5EFE6] border border-[#D8CFBF] p-6 sm:p-8 rounded-xs mb-14">
            <h3 className="font-serif text-xl font-medium text-[#252B35] mb-4 flex items-center gap-2">
              <IconLayers className="w-5 h-5 text-[#A98260]" />
              Material Specifications & Craftsmanship Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {activeProject.materialsUsed.map((mat, idx) => (
                <div
                  key={idx}
                  className="bg-white p-3.5 rounded-xs border border-[#D8CFBF]/80 text-xs text-[#252B35] flex items-center gap-2.5 shadow-2xs"
                >
                  <span className="w-2 h-2 rounded-full bg-[#A98260] shrink-0" />
                  <span className="font-medium">{mat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── BOTTOM CALL TO ACTION ── */}
          <div className="bg-[#263C36] text-white p-8 sm:p-12 rounded-xs border border-[#1E302B] text-center max-w-3xl mx-auto shadow-xl">
            <h3 className="font-serif text-2xl sm:text-3xl font-medium mb-3">
              Ready to Visualize Your Space in 3D?
            </h3>
            <p className="text-xs sm:text-sm text-[#EDE3D3]/85 max-w-xl mx-auto mb-6 leading-relaxed">
              Connect with our design team in Pragathi Nagar, Hyderabad. We discuss your layout, arrange a site survey when you are interested to proceed, and craft a bespoke 3D interior design proposal.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C7A45D] text-[#252B35] font-bold text-xs uppercase tracking-widest hover:bg-[#d8b874] transition-all shadow-md"
              >
                Discuss Your Project <IconArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-transparent border border-[#EDE3D3]/40 text-[#EDE3D3] font-semibold text-xs uppercase tracking-widest hover:border-white hover:text-white transition-all"
              >
                Explore Full Portfolio
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Lightbox Modal */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={projectImages}
        currentIndex={lightboxIndex}
        onIndexChange={setLightboxIndex}
      />
    </div>
  );
}
