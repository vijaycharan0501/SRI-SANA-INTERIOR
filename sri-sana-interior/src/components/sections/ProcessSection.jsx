import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PROCESS_STEPS_DETAILED } from '@constants/brand';
import { useApp } from '@context/AppContext';

export default function ProcessSection() {
  const { language } = useApp();
  const isTe = language === 'te';

  // Fallback if not available
  const steps = PROCESS_STEPS_DETAILED || [];

  return (
    <section className="bg-[#F5F1E9] section-padding border-b border-[#E8E2D7]" aria-labelledby="process-heading">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#C2A477]" />
              <span className="eyebrow">
                {isTe ? 'పని విధానం' : 'Architectural Methodology'}
              </span>
            </div>
            <h2
              id="process-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#292724] leading-tight"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTe ? 'ఆరు దశల డిజైన్ ప్రక్రియ' : 'A Meticulous Six-Stage Journey from Blueprint to Handover'}
            </h2>
          </div>

          <Link
            to="/process"
            className="btn-outline self-start md:self-auto shrink-0"
          >
            <span>{isTe ? 'పూర్తి విధాన వివరాలు' : 'Comprehensive Process'}</span>
            <span className="text-xs">→</span>
          </Link>
        </div>

        {/* ── ARCHITECTURAL SEQUENTIAL MATRIX (Clean 6-step layout) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 border-t border-[#E8E2D7] pt-12">
          {steps.map((step, idx) => (
            <motion.div
              key={step.step}
              className="flex flex-col justify-start relative group"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              {/* Step Index & Phase Duration */}
              <div className="flex items-center justify-between border-b border-[#E8E2D7] pb-3 mb-4">
                <span
                  className="font-serif text-3xl font-light text-[#C2A477]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {step.step}
                </span>
                <span className="text-[0.65rem] tracking-[0.16em] uppercase text-[#786957] font-medium">
                  {step.duration}
                </span>
              </div>

              {/* Title */}
              <h3
                className="font-serif text-xl font-medium text-[#292724] mb-3 group-hover:text-[#C2A477] transition-colors"
                style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
              >
                {isTe && step.titleTe ? step.titleTe : step.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#786957] leading-relaxed mb-5 font-normal">
                {step.desc}
              </p>

              {/* Deliverables pill summary */}
              {step.deliverables && (
                <div className="mt-auto pt-3 border-t border-[#E8E2D7]/60 flex flex-wrap gap-1.5">
                  {step.deliverables.slice(0, 2).map((del, dIdx) => (
                    <span key={dIdx} className="text-[0.62rem] tracking-wider uppercase text-[#786957]/80 bg-white/70 px-2 py-0.5 border border-[#E8E2D7]">
                      {del}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
