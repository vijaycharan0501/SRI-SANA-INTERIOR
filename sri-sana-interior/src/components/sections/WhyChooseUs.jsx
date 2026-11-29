import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GOOGLE_REVIEWS, BRAND } from '@constants/brand';
import { useApp } from '@context/AppContext';

export default function WhyChooseUs() {
  const { language } = useApp();
  const isTe = language === 'te';

  const [activeTab, setActiveTab] = useState('All');
  const [currentPage, setCurrentPage] = useState(0);

  const reviewsPerPage = 3;
  const filteredReviews = activeTab === 'All'
    ? GOOGLE_REVIEWS
    : GOOGLE_REVIEWS.filter(r => r.projectType.toLowerCase().includes(activeTab.toLowerCase()));

  const totalPages = Math.ceil(filteredReviews.length / reviewsPerPage);
  const currentReviews = filteredReviews.slice(currentPage * reviewsPerPage, (currentPage + 1) * reviewsPerPage);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentPage(0);
  };

  return (
    <section className="bg-white section-padding border-b border-[#E8E2D7]" aria-labelledby="client-perspectives-heading">
      <div className="container-luxury">
        
        {/* ── SECTION HEADER ── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#C7A45D]" />
              <span className="eyebrow text-[#A98260]">
                CLIENT PERSPECTIVES · HYDERABAD
              </span>
            </div>
            
            <h2
              id="client-perspectives-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#252B35] leading-tight mb-4"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTe ? 'మా క్లయింట్ల వాస్తవ అనుభవాలు' : 'What Our Clients Say'}
            </h2>

            <p className="text-sm sm:text-base text-[#5C5549] leading-relaxed font-normal max-w-2xl">
              {isTe
                ? 'ప్రతి స్థలానికీ ఒక కథ ఉంటుంది. శ్రీ సానా ఇంటీరియర్స్‌ను నమ్మి తమ కలల గృహాలను సాకారం చేసుకున్న గృహ యజమానుల వాస్తవ అనుభవాలను తెలుసుకోండి.'
                : 'Every space tells a story. Discover the experiences of homeowners who trusted SRI SANA Interiors to shape their dream spaces.'
              }
            </p>
          </div>

          {/* ── VERIFIED GOOGLE RATING BADGE ── */}
          <div className="bg-[#FAF7F2] border border-[#E8E2D7] p-5 sm:p-6 shrink-0 flex items-center gap-5 shadow-xs rounded-xs">
            {/* Google G Symbol */}
            <div className="w-12 h-12 rounded-full bg-white border border-[#E8E2D7] flex items-center justify-center shadow-xs shrink-0">
              <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.15z"/>
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.27 21.36 7.35 24 12 24z"/>
                <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.27 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
              </svg>
            </div>

            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <span className="font-serif text-2xl font-bold text-[#252B35] leading-none">4.8</span>
                <div className="flex text-[#C7A45D] text-sm">
                  {'★★★★★'}
                </div>
              </div>
              <p className="text-[0.72rem] uppercase tracking-wider text-[#5C5549] font-medium">
                Verified on Google Maps
              </p>
              <a
                href={BRAND.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#252B35] hover:text-[#A98260] font-semibold underline underline-offset-2 flex items-center gap-1 mt-0.5"
              >
                <span>Read 102 Reviews</span>
                <span className="text-[0.65rem]">↗</span>
              </a>
            </div>
          </div>

        </div>

        {/* ── FILTER TABS ── */}
        <div className="flex items-center justify-between border-b border-[#E8E2D7] pb-4 mb-10 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            {['All', 'Home Interior', 'Woodwork', 'Commercial'].map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`text-xs uppercase tracking-widest px-4 py-2 transition-all duration-200 border rounded-xs ${
                  activeTab === tab
                    ? 'bg-[#252B35] text-[#C7A45D] border-[#252B35] font-semibold'
                    : 'bg-transparent text-[#786957] border-[#E8E2D7] hover:border-[#C7A45D] hover:text-[#252B35]'
                }`}
              >
                {tab === 'All' ? 'All Verified Reviews' : tab}
              </button>
            ))}
          </div>

          <a
            href={BRAND.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold uppercase tracking-wider text-[#A98260] hover:text-[#252B35] transition-colors hidden md:inline-flex items-center gap-1.5"
          >
            <span>View Google Profile</span>
            <span>↗</span>
          </a>
        </div>

        {/* ── GENUINE GOOGLE REVIEWS GRID ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <AnimatePresence>
            {currentReviews.map((rev, idx) => (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-[#FAF7F2] border border-[#E8E2D7] p-7 sm:p-8 flex flex-col justify-between hover:border-[#C7A45D] hover:shadow-lg transition-all duration-300 relative group rounded-xs"
              >
                <div>
                  {/* Top Bar: Stars + Google Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      <div className="flex text-[#C7A45D] text-sm tracking-widest">
                        {'★'.repeat(rev.rating)}
                      </div>
                      <span className="text-xs font-semibold text-[#252B35] ml-1">5.0</span>
                    </div>

                    <span className="text-[0.65rem] tracking-wider uppercase text-[#786957] font-medium bg-white px-2.5 py-1 border border-[#E8E2D7]">
                      {rev.date}
                    </span>
                  </div>

                  {/* Highlight pill */}
                  <div className="mb-4">
                    <span className="text-[0.68rem] tracking-[0.14em] uppercase font-semibold text-[#252B35] bg-[#C7A45D]/15 border border-[#C7A45D]/30 px-2.5 py-1 inline-block">
                      {rev.highlight}
                    </span>
                  </div>

                  {/* Customer Quote text (Word-for-word from Google Maps) */}
                  <blockquote className="text-sm text-[#5C5549] leading-relaxed mb-6 font-normal">
                    "{rev.text}"
                  </blockquote>
                </div>

                {/* Reviewer Attribution Signature */}
                <div className="pt-5 border-t border-[#E8E2D7] flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#252B35] text-white flex items-center justify-center font-serif text-sm font-semibold uppercase">
                      {rev.author.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-[#252B35]">
                        {rev.author}
                      </h4>
                      <p className="text-[0.68rem] uppercase tracking-wider text-[#A98260] font-medium">
                        {rev.projectType}
                      </p>
                    </div>
                  </div>

                  {/* Google Maps link tag */}
                  <a
                    href={BRAND.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#786957] group-hover:text-[#A98260] transition-colors"
                    title="View review on Google Maps"
                    aria-label="View on Google Maps"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                  </a>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* ── PAGINATION & FOOTER ATTRIBUTION ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-[#E8E2D7]">
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`h-2 transition-all duration-300 rounded-full ${
                  currentPage === i ? 'w-8 bg-[#C7A45D]' : 'w-2 bg-[#E8E2D7] hover:bg-[#C7A45D]/50'
                }`}
                aria-label={`Go to review page ${i + 1}`}
              />
            ))}
            <span className="text-xs text-[#786957] ml-2">
              Showing {filteredReviews.length} of 102 verified reviews
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={BRAND.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-xs"
            >
              <span>{isTe ? 'అన్ని గూగుల్ సమీక్షలను చూడండి' : 'Read All 102 Google Reviews'}</span>
              <span className="text-xs">↗</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
