import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PLACEHOLDER_IMAGES, STATS } from '@constants/brand';
import { useApp } from '@context/AppContext';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0 },
};

export default function AboutSection() {
  const { language } = useApp();
  const isTe = language === 'te';

  return (
    <section className="bg-[#EDE3D3] section-padding relative border-b border-[#D8CFBF]" aria-labelledby="about-heading">
      <div className="container-luxury">
        {/* Subtle Section Tag with Official Monogram Emblem */}
        <div className="flex items-center gap-3 mb-10">
          <div className="h-7 w-auto aspect-[1024/659] rounded overflow-hidden border border-[#C7A45D]/40 shadow-xs bg-[#252B35] shrink-0">
            <img
              src="/images/logo/sri-sana-logo.jpg"
              alt="SRI SANA Interiors"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="w-8 h-px bg-[#C7A45D]" />
          <span className="eyebrow text-[#A98260]">
            {isTe ? 'శ్రీ సానా మోడ్యులర్ ఇంటీరియర్స్' : 'SRI SANA MODULAR INTERIOR · HYDERABAD'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-20 items-center">
          
          {/* ── LEFT: ASYMMETRIC EDITORIAL IMAGE COMPOSITION ── */}
          <div className="lg:col-span-6 relative">
            <div className="relative">
              {/* Primary Architectural Image */}
              <motion.div
                className="overflow-hidden bg-[#DED4C5] relative shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <img
                  src="/images/projects/commercial/sri-sana-studio-atelier-showcase.jpg"
                  alt="SRI SANA Modular Interior Designers Studio & Showroom"
                  className="w-full h-[520px] object-cover transition-transform duration-700 hover:scale-103"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-[#252B35]/90 text-white text-[0.6rem] tracking-[0.18em] uppercase px-3 py-1 border border-[#C7A45D]/50 font-medium">
                  Studio Atelier & Experience Centre
                </div>
              </motion.div>

              {/* Offset Detail Image (Architectural Fragment) */}
              <motion.div
                className="hidden sm:block absolute -bottom-10 -right-8 w-56 lg:w-64 overflow-hidden border-8 border-[#EDE3D3] shadow-2xl bg-[#DED4C5] relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <img
                  src="/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg"
                  alt="Completed residential interior TV unit detail"
                  className="w-full h-44 object-cover"
                  loading="lazy"
                />
                <div className="absolute bottom-2 left-2 bg-[#252B35]/90 text-white text-[0.55rem] tracking-wider uppercase px-2 py-0.5 border border-[#C7A45D]/50 font-medium">
                  Completed Interior Project
                </div>
              </motion.div>

              {/* Subtle Architectural Corner Accent */}
              <div className="absolute -top-4 -left-4 w-16 h-16 border-t border-l border-[#C7A45D]/80 pointer-events-none" />
            </div>

            {/* Studio Provenance Tag */}
            <div className="mt-6 flex items-center gap-3 text-[0.68rem] tracking-[0.2em] uppercase text-[#A98260] font-medium">
              <span>Bespoke Living Spaces</span>
              <span className="w-1 h-1 rounded-full bg-[#C7A45D]" />
              <span>Pragathi Nagar, Hyderabad</span>
            </div>
          </div>

          {/* ── RIGHT: EDITORIAL TYPOGRAPHY & NARRATIVE ── */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.h2
              id="about-heading"
              className="font-serif text-3xl sm:text-4xl xl:text-[2.85rem] font-medium text-[#252B35] leading-[1.18] tracking-tight mb-7"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
              initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp} transition={{ duration: 0.6 }}
            >
              {isTe
                ? 'వాస్తుశిల్పం, లగ్జరీ మరియు శాశ్వత సౌందర్యం కలిసిన చోటు.'
                : 'Sculpting Timeless Residences Through Precision, Art & Material Mastery.'
              }
            </motion.h2>

            <motion.p
              className={`text-[#5C5549] text-[0.98rem] leading-[1.8] mb-6 font-normal ${isTe ? 'font-telugu' : ''}`}
              initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp} transition={{ duration: 0.6, delay: 0.1 }}
            >
              {isTe
                ? 'Sri Sana Modular Interior హైదరాబాద్‌లోని Pragathi Nagar నుండి నడిచే పూర్తి-సేవా ఇంటీరియర్ ఆర్కిటెక్చర్ స్టూడియో. మేము ప్రీమియం విల్లాలు, లగ్జరీ పెంట్‌హౌస్‌లు మరియు వాణిజ్య ప్రధాన కార్యాలయాల కోసం అసమానమైన సౌందర్యంతో కూడిన డిజైన్‌ను అందిస్తున్నాం.'
                : 'Sri Sana Modular Interior is an architectural interior practice operating from Pragathi Nagar, Hyderabad. We design private residential sanctuaries, high-altitude penthouses, and bespoke commercial environments — rooted in the belief that luxury is an intimate dialogue between refined scale, natural light, and authentic materials.'
              }
            </motion.p>

            <motion.p
              className={`text-[#5C5549] text-[0.98rem] leading-[1.8] mb-10 font-normal ${isTe ? 'font-telugu' : ''}`}
              initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp} transition={{ duration: 0.6, delay: 0.15 }}
            >
              {isTe
                ? 'ఆర్కిటెక్ట్‌లు, లైటింగ్ ఇంజనీర్లు మరియు నిపుణులైన కళాకారులతో కూడిన మా బృందం ప్రతి ప్రాజెక్ట్‌ను అత్యంత ఖచ్చితత్వంతో పూర్తి చేస్తుంది — మీ జీవనశైలికి తగిన శాశ్వత విలువను సృష్టిస్తుంది.'
                : 'From custom bookmatched Italian marbles to architectural lighting sequences and acoustic wall panels, our multidisciplinary design team orchestrates every dimension with rigorous craftsmanship and uncompromising attention to detail.'
              }
            </motion.p>

            {/* Minimal Architectural Metrics */}
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-[#D8CFBF] mb-10"
              initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp} transition={{ duration: 0.6, delay: 0.2 }}
            >
              {STATS.map((s, idx) => (
                <div key={s.label} className="flex flex-col">
                  <span
                    className="font-serif text-3xl font-normal text-[#252B35] mb-1.5"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {s.value}
                  </span>
                  <span className="text-[0.68rem] text-[#A98260] tracking-[0.12em] uppercase font-semibold">
                    {s.label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Editorial Action */}
            <motion.div
              initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp} transition={{ duration: 0.6, delay: 0.25 }}
              className="flex items-center gap-6"
            >
              <Link to="/about" className="btn-charcoal">
                <span>{isTe ? 'స్టూడియో వివరాలు' : 'Discover Our Studio'}</span>
                <span className="text-xs">→</span>
              </Link>

              <Link
                to="/projects"
                className="text-[0.78rem] tracking-[0.14em] uppercase font-medium text-[#252B35] hover:text-[#A98260] transition-colors inline-flex items-center gap-2 group"
              >
                <span>{isTe ? 'ప్రాజెక్టులు చూడండి' : 'View Portfolio'}</span>
                <span className="transform group-hover:translate-x-1 transition-transform">↗</span>
              </Link>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
