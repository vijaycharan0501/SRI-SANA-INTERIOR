import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { THREE_D_JOURNEY_STAGES } from '@constants/brand';
import { useApp } from '@context/AppContext';
import Lightbox from '@components/ui/Lightbox';

export default function ThreeDToRealitySection() {
  const { language } = useApp();
  const isTe = language === 'te';

  const [activeStage, setActiveStage] = useState(1); // Default to 3D Design Proposal (index 1)
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const images = THREE_D_JOURNEY_STAGES.map((s) => s.image);
  const current = THREE_D_JOURNEY_STAGES[activeStage];

  const openLightboxAt = (idx, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

  return (
    <section
      id="3d-design-reality"
      className="bg-[#263C36] text-white section-padding border-b border-[#1E302B] relative overflow-hidden"
      aria-labelledby="threed-reality-heading"
    >
      <div className="container-luxury">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-[#C7A45D]" />
            <span className="text-[0.68rem] tracking-[0.2em] uppercase font-semibold text-[#C7A45D]">
              {isTe ? 'వాస్తవ దృశ్యం నుండి ప్రత్యక్ష రూపం' : '3D Visualization & Approval Standard'}
            </span>
          </div>

          <h2
            id="threed-reality-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-medium text-white leading-tight"
            style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
          >
            {isTe
              ? 'నిజం కావడానికి ముందే మీ స్థలాన్ని అనుభవించండి'
              : 'See Your Space Before It Becomes Reality'}
          </h2>

          <p className="text-sm sm:text-base text-[#EDE3D3]/85 mt-4 leading-relaxed font-normal">
            {isTe
              ? '3D డిజైన్ ప్రెజెంటేషన్ ద్వారా మీ ప్రతిపాదిత ఇంటీరియర్‌ను అన్వేషించండి. కాన్సెప్ట్‌ను సమీక్షించండి, మార్పులను చర్చించండి మరియు ఆమోదం పొందిన తర్వాత మాత్రమే ఎగ్జిక్యూషన్‌తో ముందుకు సాగండి.'
              : 'Explore your proposed interior through a 3D design presentation. Review the concept, discuss changes and move forward with execution after approval.'}
          </p>
        </div>

        {/* ── 5-PHASE JOURNEY PROGRESSION INDICATORS ── */}
        <div className="mb-10 sm:mb-12 overflow-x-auto no-scrollbar pb-2">
          <div className="flex items-center justify-between gap-2 min-w-[700px] border-b border-[#365049] pb-4">
            {THREE_D_JOURNEY_STAGES.map((item, idx) => {
              const isActive = activeStage === idx;
              return (
                <button
                  key={item.stage}
                  onClick={() => setActiveStage(idx)}
                  className={`flex items-center gap-3 py-2 px-3 sm:px-4 rounded-xs transition-all duration-300 text-left cursor-pointer border ${
                    isActive
                      ? 'bg-[#C7A45D] text-[#252B35] border-[#C7A45D] font-bold shadow-md'
                      : 'bg-[#1D2F2A] text-[#EDE3D3]/75 border-[#365049] hover:border-[#C7A45D] hover:text-white'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[0.65rem] font-bold shrink-0 ${
                      isActive ? 'bg-[#252B35] text-[#C7A45D]' : 'bg-[#365049] text-[#EDE3D3]'
                    }`}
                  >
                    {item.stage}
                  </span>
                  <div>
                    <span className="text-[0.62rem] uppercase tracking-wider block opacity-80 font-semibold">
                      Phase {idx + 1}
                    </span>
                    <span className="text-xs font-semibold whitespace-nowrap">
                      {isTe ? item.labelTe : item.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── INTERACTIVE SPOTLIGHT STAGE SHOWCASE ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#1D2F2A] border border-[#365049] p-6 sm:p-10 lg:p-12 rounded-xs shadow-xl mb-14">

          {/* Left 7 Cols: Image Presentation with Verifiable Badge */}
          <div className="lg:col-span-7">
            <div
              className="relative aspect-[16/10] overflow-hidden rounded-xs bg-black/40 border border-[#365049] group cursor-pointer shadow-md hover:shadow-2xl transition-all"
              onClick={(e) => openLightboxAt(activeStage, e)}
            >
              <picture>
                <source srcSet={current.image.replace('.jpg', '.webp')} type="image/webp" />
                <img
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </picture>

              {/* Exact Image Category Label */}
              <div className="absolute top-4 left-4 bg-[#252B35]/95 text-white text-[0.62rem] tracking-[0.18em] uppercase px-3 py-1 border border-[#C7A45D]/50 backdrop-blur-xs font-semibold">
                {current.typeBadge}
              </div>

              {/* Lightbox Trigger */}
              <div className="absolute bottom-3 right-3 bg-black/75 hover:bg-[#252B35] text-white p-2.5 rounded-full backdrop-blur-xs transition-colors">
                <svg className="w-3.5 h-3.5 text-[#C7A45D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Narrative Details & Customer Approval Note */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[0.65rem] tracking-[0.2em] uppercase font-bold text-[#C7A45D]">
                  Stage {current.stage} of 05
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#C7A45D]" />
                <span className="text-[0.65rem] tracking-[0.15em] uppercase text-[#EDE3D3]/75 font-semibold">
                  {current.label}
                </span>
              </div>

              <h3
                className="font-serif text-2xl sm:text-3xl font-medium text-white mb-4"
                style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
              >
                {current.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#EDE3D3]/80 leading-relaxed mb-6 font-normal">
                {current.desc}
              </p>

              {/* Stage-Specific Key Highlights */}
              <div className="bg-[#263C36] p-4 border border-[#365049] rounded-xs space-y-2.5 text-xs text-[#EDE3D3]">
                <div className="flex items-center gap-2">
                  <span className="text-[#C7A45D] font-bold">✓</span>
                  <span>Review concept details before a single material is purchased</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#C7A45D] font-bold">✓</span>
                  <span>Modifications integrated and re-presented upon request</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#C7A45D] font-bold">✓</span>
                  <span>Execution proceeds only after your formal design sign-off</span>
                </div>
              </div>
            </div>

            {/* Stage Navigation Arrows */}
            <div className="pt-4 border-t border-[#365049] flex items-center justify-between">
              <button
                disabled={activeStage === 0}
                onClick={() => setActiveStage((prev) => Math.max(0, prev - 1))}
                className="text-xs uppercase tracking-wider text-[#EDE3D3]/70 disabled:opacity-30 hover:text-white cursor-pointer font-semibold flex items-center gap-1.5"
              >
                <span>←</span>
                <span>Previous Phase</span>
              </button>

              <button
                disabled={activeStage === THREE_D_JOURNEY_STAGES.length - 1}
                onClick={() => setActiveStage((prev) => Math.min(THREE_D_JOURNEY_STAGES.length - 1, prev + 1))}
                className="text-xs uppercase tracking-wider text-[#C7A45D] disabled:opacity-30 hover:text-white cursor-pointer font-bold flex items-center gap-1.5"
              >
                <span>Next Phase</span>
                <span>→</span>
              </button>
            </div>
          </div>

        </div>

        {/* ── 3-CARD SIDE-BY-SIDE VISUAL COMPARISON ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">

          {/* Actual Site Survey */}
          <div className="bg-[#1D2F2A] border border-[#365049] p-5 rounded-xs flex flex-col justify-between group hover:border-[#C7A45D] transition-all">
            <div>
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xs bg-black/30 mb-4">
                <picture>
                  <source srcSet="/images/projects/wooden-interiors/custom-wooden-partition-screen.webp" type="image/webp" />
                  <img
                    src="/images/projects/wooden-interiors/custom-wooden-partition-screen.jpg"
                    alt="Actual Site Survey"
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                    loading="lazy"
                  />
                </picture>
                <div className="absolute top-2.5 left-2.5 bg-[#252B35] text-white text-[0.58rem] tracking-wider uppercase px-2.5 py-0.5 font-semibold">
                  Actual Site Survey
                </div>
              </div>
              <h4 className="font-serif text-lg font-medium text-white mb-1.5">
                1. Spatial Measurements
              </h4>
              <p className="text-xs text-[#EDE3D3]/75 leading-relaxed">
                Property site visit, room survey, structural review, and lifestyle analysis once mutual interest is established.
              </p>
            </div>
            <div className="pt-3 mt-4 border-t border-[#365049] text-[0.65rem] text-[#C7A45D] font-semibold flex items-center gap-1">
              <span>✓</span> Precision Laser Survey
            </div>
          </div>

          {/* 3D Design Proposal */}
          <div className="bg-[#252B35] text-white border-2 border-[#C7A45D] p-5 rounded-xs flex flex-col justify-between shadow-xl relative group">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#C7A45D] text-[#252B35] text-[0.58rem] font-bold uppercase tracking-widest px-3 py-0.5 rounded-full shadow-md">
              Customer Approval Gate
            </div>
            <div>
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xs bg-black/40 mb-4 mt-1">
                <picture>
                  <source srcSet="/images/projects/bedrooms/master-bedroom-arched-fluted-cove.webp" type="image/webp" />
                  <img
                    src="/images/projects/bedrooms/master-bedroom-arched-fluted-cove.jpg"
                    alt="3D Design Visualization"
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                    loading="lazy"
                  />
                </picture>
                <div className="absolute top-2.5 left-2.5 bg-[#C7A45D] text-[#252B35] text-[0.58rem] tracking-wider uppercase px-2.5 py-0.5 font-bold">
                  3D Design Visualization
                </div>
              </div>
              <h4 className="font-serif text-lg font-medium text-white mb-1.5">
                2. 3D Model & Review
              </h4>
              <p className="text-xs text-[#EDE3D3]/85 leading-relaxed">
                Review room layouts and finish schemes in 3D. If changes are requested, the team revises and re-presents the proposal before execution.
              </p>
            </div>
            <div className="pt-3 mt-4 border-t border-white/10 text-[0.65rem] text-[#C7A45D] font-bold flex items-center gap-1">
              <span>✓</span> Customer Sign-Off Required
            </div>
          </div>

          {/* Completed Interior Project */}
          <div className="bg-[#1D2F2A] border border-[#365049] p-5 rounded-xs flex flex-col justify-between group hover:border-[#C7A45D] transition-all">
            <div>
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xs bg-black/30 mb-4">
                <picture>
                  <source srcSet="/images/projects/living-rooms/luxury-living-room-tv-unit-arch.webp" type="image/webp" />
                  <img
                    src="/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg"
                    alt="Completed Interior Project"
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                    loading="lazy"
                  />
                </picture>
                <div className="absolute top-2.5 left-2.5 bg-[#252B35] text-white text-[0.58rem] tracking-wider uppercase px-2.5 py-0.5 font-semibold">
                  Completed Interior Project
                </div>
              </div>
              <h4 className="font-serif text-lg font-medium text-white mb-1.5">
                3. Turnkey Handover
              </h4>
              <p className="text-xs text-[#EDE3D3]/75 leading-relaxed">
                Modular carpentry, granite, lighting, and finishes executed on-site, delivering the exact reality envisioned and approved in 3D.
              </p>
            </div>
            <div className="pt-3 mt-4 border-t border-[#365049] text-[0.65rem] text-[#C7A45D] font-semibold flex items-center gap-1">
              <span>✓</span> 100% Faithful Execution
            </div>
          </div>

        </div>

        {/* ── DESIGN TO REALITY INTERACTIVE SHOWCASE LINK ── */}
        <div className="mt-12 text-center">
          <Link
            to="/design-to-reality"
            className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#C7A45D] text-[#252B35] font-bold text-xs sm:text-sm uppercase tracking-widest hover:bg-[#d8b874] transition-all shadow-lg rounded-xs"
          >
            <svg className="w-4 h-4 text-[#252B35]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            <span>{isTe ? 'ఇంటరాక్టివ్ డిజైన్ టు రియాలిటీ గ్యాలరీని అన్వేషించండి' : 'Explore Full Design to Reality Gallery with Before & After Slider'}</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>

      </div>

      {/* Lightbox Modal */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={images}
        currentIndex={lightboxIndex}
        onIndexChange={setLightboxIndex}
      />
    </section>
  );
}
