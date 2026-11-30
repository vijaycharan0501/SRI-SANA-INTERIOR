import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BRAND } from '@constants/brand';
import { useApp } from '@context/AppContext';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0 },
};

export default function AboutSection() {
  const { language } = useApp();
  const isTe = language === 'te';

  return (
    <section
      id="about"
      className="bg-[#EDE3D3] section-padding relative border-b border-[#D8CFBF]"
      aria-labelledby="about-heading"
    >
      <div className="container-luxury">
        {/* Subtle Section Tag with Official Monogram Emblem */}
        <div className="flex items-center gap-3 mb-10">
          <div className="h-7 w-auto aspect-[1024/659] rounded overflow-hidden border border-[#C7A45D]/50 shadow-xs bg-[#252B35] shrink-0">
            <img
              src="/images/logo/sri-sana-logo.jpg"
              alt="SRI SANA Interiors Monogram"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="w-8 h-px bg-[#C7A45D]" />
          <span className="text-[0.68rem] tracking-[0.2em] uppercase font-bold text-[#A98260]">
            {isTe ? 'కంపెనీ పరిచయం · శ్రీ సానా మోడ్యులర్ ఇంటీరియర్' : 'ABOUT SRI SANA MODULAR INTERIOR · HYDERABAD'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-20 items-center">

          {/* ── LEFT: PREMIUM INTERIOR PHOTOGRAPHY SPLIT ── */}
          <div className="lg:col-span-6 relative">
            <div className="relative">
              {/* Primary High-Resolution Living Interior Photograph */}
              <motion.div
                className="overflow-hidden bg-[#DED4C5] relative shadow-xl rounded-xs border border-[#D8CFBF]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <img
                  src="/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg"
                  alt="SRI SANA Completed Living Room & Media Lounge Interior"
                  className="w-full h-[460px] sm:h-[520px] object-cover transition-transform duration-700 hover:scale-103"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-[#252B35]/90 text-white text-[0.62rem] tracking-[0.18em] uppercase px-3 py-1 border border-[#C7A45D]/50 font-medium">
                  Completed Interior Execution
                </div>
              </motion.div>

              {/* Offset Studio Experience Photograph */}
              <motion.div
                className="hidden sm:block absolute -bottom-8 -right-6 w-56 lg:w-64 overflow-hidden border-4 border-[#EDE3D3] shadow-2xl bg-[#DED4C5] rounded-xs"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <img
                  src="/images/projects/commercial/sri-sana-design-studio-consultation.jpg"
                  alt="SRI SANA Studio Atelier & Experience Center in Pragathi Nagar"
                  className="w-full h-40 object-cover"
                  loading="lazy"
                />
                <div className="absolute bottom-2 left-2 bg-[#252B35]/90 text-white text-[0.55rem] tracking-wider uppercase px-2 py-0.5 border border-[#C7A45D]/50 font-medium">
                  Studio Atelier · Pragathi Nagar
                </div>
              </motion.div>

              {/* Architectural Gold Accent Line */}
              <div className="absolute -top-3 -left-3 w-14 h-14 border-t-2 border-l-2 border-[#C7A45D] pointer-events-none" />
            </div>

            {/* Studio Location & Credibility Caption */}
            <div className="mt-6 flex items-center gap-3 text-[0.68rem] tracking-[0.2em] uppercase text-[#A98260] font-semibold">
              <span>Studio: Pragathi Nagar, Bachupally</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7A45D]" />
              <span>Hyderabad 500090</span>
            </div>
          </div>

          {/* ── RIGHT: CLEAR, TRUSTWORTHY COMPANY STORY ── */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.h2
              id="about-heading"
              className="font-serif text-2xl sm:text-4xl xl:text-[2.65rem] font-medium text-[#252B35] leading-[1.2] tracking-tight mb-6"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
              initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp} transition={{ duration: 0.6 }}
            >
              {isTe
                ? 'మీ జీవనశైలికి అనుకూలంగా స్పేస్‌లను రూపొందించే ప్రొఫెషనల్ ఇంటీరియర్ డిజైన్ & ఎగ్జిక్యూషన్.'
                : 'Transforming Spatial Ideas into Functional, Beautiful Living Realities.'}
            </motion.h2>

            <motion.p
              className={`text-[#5C5549] text-[0.95rem] leading-[1.8] mb-5 font-normal ${isTe ? 'font-telugu' : ''}`}
              initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp} transition={{ duration: 0.6, delay: 0.1 }}
            >
              {isTe
                ? 'SRI SANA MODULAR INTERIOR అనేది హైదరాబాద్‌లోని ప్రగతి నగర్ కేంద్రంగా పనిచేసే ఒక ప్రొఫెషనల్ ఇంటీరియర్ డిజైన్ మరియు ఎగ్జిక్యూషన్ సంస్థ. మేము మీ గృహ అవసరాలు, ప్రాధాన్యతలు మరియు జీవనశైలిని క్షుణ్ణంగా అర్థం చేసుకుని, ఖచ్చితమైన 3D మోడలింగ్ ద్వారా ప్రతి ఆలోచనను సాకారం చేస్తాము.'
                : 'SRI SANA MODULAR INTERIOR is a professional interior design and execution company based in Pragathi Nagar, Bachupally, Hyderabad. We focus on listening closely to each client’s lifestyle, functional priorities, and aesthetic vision — translating ideas into considered spatial plans before beginning on-site execution.'}
            </motion.p>

            <motion.p
              className={`text-[#5C5549] text-[0.95rem] leading-[1.8] mb-8 font-normal ${isTe ? 'font-telugu' : ''}`}
              initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp} transition={{ duration: 0.6, delay: 0.15 }}
            >
              {isTe
                ? 'డిజైన్ ఆమోదం పొందిన తర్వాత మాత్రమే, మా బృందం నాణ్యమైన మెటీరియల్స్ మరియు నైపుణ్యం కలిగిన కార్పెంట్రీ, లైటింగ్ మరియు గ్రానైట్ వర్క్‌తో పూర్తి ఇంటీరియర్ ఎగ్జిక్యూషన్‌ను ఒకే బాధ్యతతో సకాలంలో పూర్తి చేస్తుంది.'
                : 'Execution proceeds strictly after your formal approval of the proposed 3D design. From factory-pressed modular joinery and calibrated granite surfaces to warm cove lighting and refined wall finishes, our skilled craftsmen deliver end-to-end turnkey completion with transparency and care.'}
            </motion.p>

            {/* ── VERIFIED GOOGLE RATING & REVIEW CARD (100% Genuine Data) ── */}
            <motion.div
              className="bg-white p-5 rounded-xs border border-[#D8CFBF] shadow-xs mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp} transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-[#FAF7F2] border border-[#D8CFBF] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.15z"/>
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.27 21.36 7.35 24 12 24z"/>
                    <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.27 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                  </svg>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-serif text-xl font-bold text-[#252B35]">4.8 / 5.0</span>
                    <span className="text-[#C7A45D] text-sm">★★★★★</span>
                  </div>
                  <p className="text-[0.72rem] text-[#5C5549] font-medium">
                    Verified Google Business Rating · 102 Genuine Customer Reviews
                  </p>
                </div>
              </div>

              <a
                href={BRAND.googleMapsUrl || 'https://maps.app.goo.gl/ce7r3TPCAcC73XvQ8'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[0.75rem] font-bold text-[#252B35] hover:text-[#A98260] underline underline-offset-4 shrink-0 transition-colors inline-flex items-center gap-1.5"
              >
                <span>Read Verified Google Reviews</span>
                <span className="text-xs">↗</span>
              </a>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp} transition={{ duration: 0.6, delay: 0.25 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#book-consultation"
                className="px-6 py-3 bg-[#252B35] text-white hover:bg-[#333a46] transition-all text-xs uppercase tracking-widest font-semibold rounded-xs shadow-md"
              >
                {isTe ? 'సంప్రదింపు బుక్ చేయండి' : 'Discuss Your Project'}
              </a>

              <Link
                to="/projects"
                className="px-6 py-3 border border-[#A98260] text-[#252B35] hover:bg-[#A98260] hover:text-white transition-all text-xs uppercase tracking-widest font-semibold rounded-xs"
              >
                {isTe ? 'ప్రాజెక్టులు చూడండి' : 'Explore Our Work'}
              </Link>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
