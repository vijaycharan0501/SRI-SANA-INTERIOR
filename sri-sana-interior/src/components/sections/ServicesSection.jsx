import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SERVICES } from '@constants/brand';
import { useApp } from '@context/AppContext';

export default function ServicesSection() {
  const { language } = useApp();
  const isTe = language === 'te';
  const [activeTab, setActiveTab] = useState(0);

  // Curated prominent services for homepage editorial feature
  const activeService = SERVICES[activeTab] || SERVICES[0];

  return (
    <section className="bg-white section-padding border-b border-[#E8E2D7]" aria-labelledby="services-heading">
      <div className="container-luxury">
        {/* Section Eyebrow & Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#C7A45D]" />
              <span className="eyebrow text-[#A98260]">
                {isTe ? 'మా డిజైన్ సేవలు' : 'Comprehensive Design Disciplines'}
              </span>
            </div>
            <h2
              id="services-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#252B35] leading-tight"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTe ? 'ఏడు సిగ్నేచర్ డిజైన్ నైపుణ్యాలు' : 'Seven Architectural Disciplines'}
            </h2>
          </div>

          <Link
            to="/services"
            className="btn-outline self-start md:self-auto shrink-0"
          >
            <span>{isTe ? 'అన్ని సేవలు చూడండి' : 'Explore All Services'}</span>
            <span className="text-xs">→</span>
          </Link>
        </div>

        {/* ── EDITORIAL ARCHITECTURAL SHOWCASE: SPLIT LAYOUT ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start mb-20">
          
          {/* Left Column: Interactive Architectural Service Index (All 7 Disciplines) */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-[#E8E2D7] border-t border-b border-[#E8E2D7]">
            {SERVICES.map((service, index) => {
              const isActive = activeTab === index;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveTab(index)}
                  onClick={() => setActiveTab(index)}
                  className={`py-4 sm:py-4.5 px-3 transition-all duration-300 cursor-pointer group flex items-start justify-between gap-4 ${
                    isActive ? 'bg-white border-l-2 border-[#A98260] shadow-xs' : 'hover:bg-white/50'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span className={`font-serif text-xs font-semibold tracking-wider pt-0.5 transition-colors ${
                      isActive ? 'text-[#A98260]' : 'text-[#786957]'
                    }`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3
                        className={`font-serif text-base sm:text-lg font-medium transition-colors ${
                          isActive ? 'text-[#252B35]' : 'text-[#252B35]/80 group-hover:text-[#252B35]'
                        }`}
                        style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
                      >
                        {isTe ? service.titleTelugu : service.title}
                      </h3>
                      <p className="text-xs text-[#5C5549] line-clamp-1 mt-0.5 font-normal">
                        {isTe ? service.shortDescTelugu : service.shortDesc}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={service.path}
                    className={`shrink-0 p-1.5 text-xs transition-transform duration-300 ${
                      isActive ? 'text-[#A98260] translate-x-1' : 'text-[#786957] opacity-0 group-hover:opacity-100'
                    }`}
                    aria-label={`View ${service.title}`}
                  >
                    →
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Right Column: Heroic Architectural Photography for Selected Service */}
          <div className="lg:col-span-7 relative">
            <div className="relative overflow-hidden bg-[#DED4C5] h-[480px] lg:h-[580px] rounded-xs shadow-md border border-[#E8E2D7]">
              <motion.img
                key={activeService.id}
                src={activeService.image}
                alt={activeService.title}
                className="w-full h-full object-cover"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
              />

              {/* Floating Architectural Material Tag */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#252B35]/95 via-[#252B35]/50 to-transparent p-8 text-white">
                <div className="max-w-xl">
                  <p className="text-[0.68rem] tracking-[0.2em] uppercase text-[#C7A45D] font-semibold mb-2">
                    {activeService.tagline || 'Specialized Craftsmanship & Spatial Mastery'}
                  </p>
                  <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-light mb-4">
                    {isTe ? activeService.shortDescTelugu : activeService.shortDesc}
                  </p>
                  
                  {activeService.materials && (
                    <div className="flex flex-wrap items-center gap-2 text-[0.65rem] tracking-wider uppercase text-white/80">
                      <span className="text-[#C7A45D]">Materials:</span>
                      {activeService.materials.slice(0, 3).map((mat, i) => (
                        <span key={i} className="bg-white/10 px-2 py-0.5 backdrop-blur-sm border border-white/10">
                          {mat}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* ── SECONDARY EDITORIAL TRIO: ARCHITECTURAL GALLERY GRID ── */}
        <div className="border-t border-[#E8E2D7] pt-14">
          <p className="text-[0.68rem] tracking-[0.24em] uppercase text-[#A98260] font-semibold mb-8">
            Specialized Interior Sectors
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 xl:gap-12">
            {SERVICES.slice(0, 3).map((svc, idx) => (
              <Link
                key={svc.id}
                to={svc.path}
                className="group block"
              >
                <div className="overflow-hidden bg-[#DED4C5] mb-5 aspect-[4/3] relative rounded-2xs border border-[#E8E2D7]">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 bg-[#252B35]/90 text-white text-[0.65rem] tracking-[0.16em] uppercase px-3 py-1 font-medium border border-[#C7A45D]/40">
                    Sector {String(idx + 1).padStart(2, '0')}
                  </div>
                </div>

                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <h4
                    className="font-serif text-lg font-medium text-[#252B35] group-hover:text-[#A98260] transition-colors"
                    style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
                  >
                    {isTe ? svc.titleTelugu : svc.title}
                  </h4>
                  <span className="text-xs text-[#786957] group-hover:text-[#A98260] transition-colors">↗</span>
                </div>

                <p className="text-xs text-[#5C5549] leading-relaxed line-clamp-2">
                  {isTe ? svc.shortDescTelugu : svc.shortDesc}
                </p>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
