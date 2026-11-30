import React from 'react';
import { motion } from 'framer-motion';
import { GOOGLE_REVIEWS, BRAND } from '@constants/brand';
import { useApp } from '@context/AppContext';

export default function WhyChooseUs() {
  const { language } = useApp();
  const isTe = language === 'te';

  // Display top 3 genuine, verified reviews
  const displayedReviews = GOOGLE_REVIEWS.slice(0, 3);

  return (
    <section
      id="reviews"
      className="bg-white section-padding border-b border-[#D8CFBF]"
      aria-labelledby="reviews-heading"
    >
      <div className="container-luxury">

        {/* ── SECTION HEADER & GOOGLE RATING BADGE ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-[#C7A45D]" />
              <span className="text-[0.68rem] tracking-[0.2em] uppercase font-bold text-[#A98260]">
                {isTe ? 'నిజమైన కస్టమర్ అభిప్రాయాలు' : 'AUTHENTIC CLIENT FEEDBACK · HYDERABAD'}
              </span>
            </div>

            <h2
              id="reviews-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#252B35] leading-tight"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTe ? 'కస్టమర్ సమీక్షలు' : 'Customer Reviews'}
            </h2>

            <p className="text-sm sm:text-base text-[#5C5549] mt-3 leading-relaxed font-normal">
              {isTe
                ? 'శ్రీ సానా మోడ్యులర్ ఇంటీరియర్స్‌ను నమ్మి తమ ఇళ్ల కోసం నాణ్యమైన పనులను పూర్తి చేసుకున్న హైదరాబాద్ క్లయింట్ల వాస్తవ అనుభవాలు.'
                : 'Genuine experiences from homeowners and business clients in Hyderabad who partnered with SRI SANA Interiors for custom 3D design and turnkey execution.'}
            </p>
          </div>

          {/* ── VERIFIED GOOGLE RATING BADGE ── */}
          <div className="bg-[#FAF7F2] border border-[#D8CFBF] p-5 sm:p-6 shrink-0 flex items-center gap-5 shadow-xs rounded-xs">
            <div className="w-12 h-12 rounded-full bg-white border border-[#D8CFBF] flex items-center justify-center shadow-xs shrink-0">
              <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.15z"/>
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.27 21.36 7.35 24 12 24z"/>
                <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.27 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
              </svg>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-serif text-2xl font-bold text-[#252B35] leading-none">4.8</span>
                <span className="text-[#C7A45D] text-sm">★★★★★</span>
              </div>
              <p className="text-[0.72rem] uppercase tracking-wider text-[#5C5549] font-medium">
                Verified on Google Maps
              </p>
              <a
                href={BRAND.googleMapsUrl || 'https://maps.app.goo.gl/ce7r3TPCAcC73XvQ8'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#252B35] hover:text-[#A98260] font-bold underline underline-offset-4 flex items-center gap-1 mt-1 transition-colors"
              >
                <span>View All 102 Google Reviews</span>
                <span className="text-[0.65rem]">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* ── SIMPLIFIED HIGH-QUALITY REVIEW CARDS ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-10">
          {displayedReviews.map((rev, idx) => (
            <motion.div
              key={rev.id || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#FAF7F2] p-6 sm:p-8 rounded-xs border border-[#D8CFBF] flex flex-col justify-between hover:border-[#A98260] transition-colors"
            >
              <div>
                {/* Star Rating & Category Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="text-[#C7A45D] text-sm tracking-wider">
                    {'★'.repeat(rev.rating || 5)}
                  </div>
                  <span className="text-[0.6rem] font-bold uppercase tracking-wider px-2 py-0.5 bg-white border border-[#D8CFBF] text-[#A98260] rounded-2xs">
                    {rev.projectType}
                  </span>
                </div>

                {/* Highlight */}
                {rev.highlight && (
                  <h4 className="font-serif text-base font-semibold text-[#252B35] mb-3 leading-snug">
                    "{rev.highlight}"
                  </h4>
                )}

                {/* Review Quote */}
                <p className="text-xs text-[#5C5549] leading-relaxed font-normal mb-6 italic">
                  "{rev.text}"
                </p>
              </div>

              {/* Author & Verification Footer */}
              <div className="pt-4 border-t border-[#D8CFBF]/60 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-[#252B35] capitalize">{rev.author}</p>
                  <p className="text-[0.68rem] text-[#A98260]">{rev.date || 'Verified Review'}</p>
                </div>
                <span className="text-[0.65rem] text-[#263C36] font-semibold bg-[#263C36]/10 px-2 py-0.5 rounded-2xs">
                  ✓ Verified Google Review
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── VIEW ALL LINK ── */}
        <div className="text-center pt-2">
          <a
            href={BRAND.googleMapsUrl || 'https://maps.app.goo.gl/ce7r3TPCAcC73XvQ8'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-[#252B35] hover:text-[#A98260] transition-colors pb-1 border-b-2 border-[#C7A45D]"
          >
            <span>Read All Verified Customer Feedback on Google Maps</span>
            <span className="text-xs">↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}
