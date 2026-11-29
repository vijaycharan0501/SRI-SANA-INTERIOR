import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionHeading from '@components/ui/SectionHeading';
import { PROCESS_STEPS_DETAILED, PLACEHOLDER_IMAGES } from '@constants/brand';
import { useApp } from '@context/AppContext';

export default function Process() {
  const { language } = useApp();
  const isTe = language === 'te';

  const [activeStep, setActiveStep] = useState(0);

  const current = PROCESS_STEPS_DETAILED[activeStep];

  return (
    <div className="page-enter pt-20">
      {/* ── HERO BANNER ── */}
      <section className="relative h-[320px] sm:h-[380px] lg:h-[440px] overflow-hidden flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg)` }}
        />
        <div className="absolute inset-0 bg-[#06102B]/85 backdrop-blur-[2px]" />
        <div className="relative z-10 container-luxury pb-10 sm:pb-14">
          <p className="eyebrow mb-1 text-[#C2A477]">{isTe ? 'పారదర్శక పని విధానం' : 'Structured Execution Methodology'}</p>
          <span className="w-12 h-0.5 bg-[#C2A477] block mb-3" />
          <h1
            className="font-serif text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-semibold text-white mt-2 leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {isTe ? 'మా డిజైన్ & అమలు ప్రక్రియ' : 'The Six-Stage Architectural Journey'}
          </h1>
          <p className="text-white/70 text-xs sm:text-sm md:text-base max-w-2xl mt-3 sm:mt-4 leading-relaxed">
            {isTe
              ? 'మొదటి సంప్రదింపు నుండి కీలను అప్పగించే వరకు — ఖచ్చితమైన సమయపాలన మరియు పారదర్శక పర్యవేక్షణ.'
              : 'A transparent, milestone-based methodology engineered to deliver uncompromising quality on schedule.'}
          </p>
        </div>
      </section>

      {/* ── INTERACTIVE TIMELINE SELECTOR ── */}
      <section className="bg-white border-b border-[#E8E0D6] sticky top-[64px] sm:top-16 z-30 shadow-xs">
        <div className="container-luxury py-3 sm:py-4 overflow-x-auto">
          <div className="flex items-center gap-2 sm:gap-3 min-w-max">
            {PROCESS_STEPS_DETAILED.map((step, idx) => (
              <button
                key={step.step}
                onClick={() => setActiveStep(idx)}
                className={`flex items-center gap-2.5 px-4 py-2 text-xs uppercase tracking-wider transition-all duration-200 border ${
                  activeStep === idx
                    ? 'bg-[#242424] text-white border-[#242424]'
                    : 'bg-[#FAF7F2] text-[#6B6B6B] border-[#E8E0D6] hover:border-[#C5A46D] hover:text-[#242424]'
                }`}
              >
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[0.65rem] font-bold ${
                  activeStep === idx ? 'bg-[#C5A46D] text-white' : 'bg-[#E8E0D6] text-[#242424]'
                }`}>
                  {step.step}
                </span>
                <span>{step.phase}</span>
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
              className="bg-white border border-[#E8E0D6] p-8 sm:p-12 shadow-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

                {/* Left: Phase Title & Narrative */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-4xl font-bold text-[#C5A46D]" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Stage {current.step}
                    </span>
                    <span className="text-xs uppercase tracking-widest text-[#8A7A6A] bg-[#FAF7F2] px-3 py-1 border border-[#E8E0D6]">
                      Estimated: {current.duration}
                    </span>
                  </div>

                  <h2 className="font-serif text-3xl font-semibold text-[#242424]" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {isTe ? current.titleTe : current.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed">
                    {current.desc}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="pt-4 border-t border-[#E8E0D6]">
                    <h4 className="text-xs uppercase tracking-widest text-[#242424] font-semibold mb-4">
                      Documented Deliverables & Milestones
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {current.deliverables.map((del, dIdx) => (
                        <div key={dIdx} className="flex items-start gap-2.5 text-xs text-[#444444] p-3 bg-[#FAF7F2] border border-[#E8E0D6]">
                          <span className="text-[#C5A46D] font-bold">✓</span>
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Quality Guarantee & Navigation */}
                <div className="lg:col-span-5 bg-[#FAF7F2] p-8 border border-[#E8E0D6] space-y-6">
                  <h3 className="font-serif text-lg font-semibold text-[#242424]" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Our Quality Commitment
                  </h3>
                  <p className="text-xs text-[#6B6B6B] leading-relaxed">
                    No stage advances to the next without your explicit written sign-off and our principal architect’s inspection audit.
                  </p>

                  <div className="space-y-2 text-xs text-[#242424]">
                    <div className="flex items-center gap-2">
                      <span className="text-[#C5A46D]">◈</span>
                      <span>Daily photo updates on WhatsApp</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#C5A46D]">◈</span>
                      <span>Fixed milestone-based payment schedules</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#C5A46D]">◈</span>
                      <span>Zero unexpected variations without authorization</span>
                    </div>
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <button
                      disabled={activeStep === 0}
                      onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
                      className="text-xs uppercase tracking-wider text-[#6B6B6B] disabled:opacity-30 hover:text-[#242424]"
                    >
                      ← Previous Stage
                    </button>
                    <button
                      disabled={activeStep === PROCESS_STEPS_DETAILED.length - 1}
                      onClick={() => setActiveStep(prev => Math.min(PROCESS_STEPS_DETAILED.length - 1, prev + 1))}
                      className="text-xs uppercase tracking-wider text-[#C5A46D] disabled:opacity-30 font-medium hover:text-[#A8894F]"
                    >
                      Next Stage →
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── ALL 6 STEPS SUMMARY GRID ── */}
      <section className="section-padding bg-white">
        <div className="container-luxury">
          <SectionHeading
            eyebrow={isTe ? 'సంక్షిప్త సారాంశం' : 'Complete Workflow'}
            title={isTe ? 'అన్ని దశల వివరణ' : 'Six Steps at a Glance'}
            align="center"
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROCESS_STEPS_DETAILED.map((step, idx) => (
              <div
                key={step.step}
                onClick={() => {
                  setActiveStep(idx);
                  window.scrollTo({ top: 400, behavior: 'smooth' });
                }}
                className={`p-6 border cursor-pointer transition-all duration-200 ${
                  activeStep === idx
                    ? 'border-[#C5A46D] bg-[#FAF7F2] shadow-sm'
                    : 'border-[#E8E0D6] bg-white hover:border-[#C5A46D]/60'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-serif text-2xl font-bold text-[#C5A46D]" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {step.step}
                  </span>
                  <span className="text-[0.65rem] text-[#8A7A6A] uppercase tracking-wider">
                    {step.duration}
                  </span>
                </div>
                <h3 className="font-serif text-base font-semibold text-[#242424] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {step.title}
                </h3>
                <p className="text-xs text-[#6B6B6B] leading-relaxed line-clamp-2">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/contact" className="btn-primary text-xs">
              {isTe ? 'ప్రాజెక్ట్ ప్రారంభించండి' : 'Start Your Six-Stage Journey'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
