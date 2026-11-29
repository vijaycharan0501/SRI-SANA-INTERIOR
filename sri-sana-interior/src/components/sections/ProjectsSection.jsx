import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ALL_PROJECTS } from '@constants/brand';
import { useApp } from '@context/AppContext';
import Lightbox from '@components/ui/Lightbox';

const SHOWROOM_CATEGORIES = [
  { id: 'All', labelEn: 'All Showcases', labelTe: 'అన్ని ప్రాజెక్టులు' },
  { id: 'Living Rooms', labelEn: 'Living & TV Units', labelTe: 'లివింగ్ & టీవీ యూనిట్స్' },
  { id: 'Modular Kitchens', labelEn: 'Modular Kitchens', labelTe: 'మాడ్యులర్ కిచెన్స్' },
  { id: 'Bedrooms', labelEn: 'Bedrooms', labelTe: 'బెడ్‌రూమ్‌లు' },
  { id: 'Wardrobes', labelEn: 'Wardrobes', labelTe: 'వార్డ్‌రోబ్స్' },
  { id: 'Pooja Units', labelEn: 'Pooja Mandirs', labelTe: 'పూజా మందిరాలు' },
];

export default function ProjectsSection() {
  const { language } = useApp();
  const isTe = language === 'te';

  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Filter projects based on active category
  const filteredProjects = activeCategory === 'All'
    ? ALL_PROJECTS
    : ALL_PROJECTS.filter((p) =>
        p.category.toLowerCase().includes(activeCategory.toLowerCase())
      );

  // Collect primary images for Lightbox modal
  const showroomImages = filteredProjects.map((p) => p.images[0]);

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
      id="featured-projects"
      className="bg-white section-padding border-b border-[#E8E2D7] scroll-mt-20"
      aria-labelledby="projects-heading"
    >
      <div className="container-luxury">
        {/* Header with Architectural Eyebrow */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#C7A45D]" />
              <span className="eyebrow text-[#A98260]">
                {isTe ? 'డిజిటల్ షోరూమ్ · హైదరాబాద్' : 'Digital Interior Showroom · Hyderabad'}
              </span>
            </div>
            <h2
              id="projects-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#252B35] leading-tight"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTe ? 'శ్రీ సానా వాస్తవ ఇంటీరియర్ ప్రాజెక్టులు' : 'Explore Real Completed Projects'}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <span className="text-[0.68rem] tracking-[0.16em] uppercase text-[#252B35] bg-[#FAF7F2] px-3.5 py-1.5 border border-[#C7A45D]/50 shadow-xs font-semibold">
              ✓ 100% Genuine Site Photographs
            </span>
            <Link
              to="/projects"
              className="btn-outline self-start sm:self-auto shrink-0"
            >
              <span>{isTe ? 'పూర్తి పోర్ట్‌ఫోలియో' : 'View Full Portfolio'}</span>
              <span className="text-xs">→</span>
            </Link>
          </div>
        </div>

        {/* ── SHOWROOM CATEGORY FILTER TABS ── */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-[#E8E2D7] no-scrollbar">
          {SHOWROOM_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`text-[0.68rem] sm:text-xs uppercase tracking-[0.16em] px-4 py-2 sm:py-2.5 transition-all duration-300 rounded-xs whitespace-nowrap cursor-pointer border ${
                  isActive
                    ? 'bg-[#252B35] text-[#C7A45D] border-[#252B35] font-bold shadow-sm'
                    : 'bg-[#FAF7F2] text-[#6B6152] border-[#E8E2D7] hover:border-[#C7A45D] hover:text-[#252B35]'
                }`}
              >
                {isTe ? cat.labelTe : cat.labelEn}
              </button>
            );
          })}
        </div>

        {/* ── INTERACTIVE DIGITAL SHOWROOM GRID ── */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10 mb-14"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.slug}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="bg-[#FAF7F2] border border-[#E8E2D7] group flex flex-col hover:border-[#C7A45D] hover:shadow-[0_16px_36px_rgba(37,43,53,0.08)] transition-all duration-300 rounded-xs overflow-hidden"
              >
                {/* Image Showcase Container */}
                <div
                  className="relative aspect-[16/11] overflow-hidden bg-[#DED4C5] cursor-pointer"
                  onClick={(e) => openLightboxAt(idx, e)}
                >
                  <picture>
                    <source srcSet={project.images[0].replace('.jpg', '.webp')} type="image/webp" />
                    <img
                      src={project.images[0]}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                  </picture>

                  {/* Verification Badge */}
                  <div className="absolute top-4 left-4 bg-[#252B35]/90 text-white text-[0.62rem] tracking-[0.18em] uppercase px-3 py-1 border border-[#C7A45D]/40 backdrop-blur-xs font-medium">
                    {project.type || 'Completed Execution'}
                  </div>

                  {/* Lightbox Zoom Button */}
                  <button
                    onClick={(e) => openLightboxAt(idx, e)}
                    className="absolute bottom-3 right-3 bg-black/70 hover:bg-[#252B35] text-white p-2.5 rounded-full backdrop-blur-xs transition-colors"
                    title="Enlarge High-Resolution Photograph"
                    aria-label="Enlarge photograph"
                  >
                    <svg className="w-3.5 h-3.5 text-[#C7A45D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                    </svg>
                  </button>
                </div>

                {/* Card Content & Specifications */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between text-[0.68rem] uppercase tracking-[0.16em] text-[#A98260] font-semibold mb-2">
                    <span>{project.category}</span>
                    <span className="text-[#786957] font-medium">{project.area}</span>
                  </div>

                  <h3
                    className="font-serif text-xl font-medium text-[#252B35] group-hover:text-[#A98260] transition-colors mb-2.5"
                    style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
                  >
                    <Link to={`/projects/${project.slug}`}>
                      {isTe && project.titleTe ? project.titleTe : project.title}
                    </Link>
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-[#786957] mb-3">
                    <span className="text-[#C7A45D]">📍</span>
                    <span>{project.location}</span>
                  </div>

                  <p className="text-xs text-[#5C5549] leading-relaxed mb-5 line-clamp-2 flex-1">
                    {project.summary}
                  </p>

                  {/* Material highlights */}
                  {project.materialsUsed && project.materialsUsed.length > 0 && (
                    <div className="mb-5 pt-3 border-t border-[#E8E2D7]/60 flex flex-wrap gap-1.5">
                      {project.materialsUsed.slice(0, 2).map((mat, mIdx) => (
                        <span
                          key={mIdx}
                          className="text-[0.62rem] tracking-wider uppercase text-[#786957] bg-white px-2 py-0.5 border border-[#E8E2D7]"
                        >
                          {mat}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Card Bottom CTA */}
                  <div className="pt-4 border-t border-[#E8E2D7] flex items-center justify-between">
                    <span className="text-[0.68rem] text-[#786957] font-medium">
                      {project.images.length} Verified Photos
                    </span>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-[0.72rem] tracking-[0.14em] uppercase font-semibold text-[#252B35] group-hover:text-[#A98260] group-hover:translate-x-0.5 transition-all"
                    >
                      <span>Explore</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ── SHOWROOM STUDIO VISIT STRIP ── */}
        <div className="bg-[#252B35] text-white p-6 sm:p-8 rounded-xs border border-[#C7A45D]/40 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-[0.65rem] tracking-[0.2em] uppercase text-[#C7A45D] font-bold block">
              Experience the Craftsmanship In Person
            </span>
            <h4
              className="font-serif text-xl sm:text-2xl font-normal text-white"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              Visit Our Pragathi Nagar Experience Centre
            </h4>
            <p className="text-xs text-white/70 max-w-xl">
              Inspect full-scale modular kitchen carcases, fluted acrylic wardrobe shutters, hardware pull mechanisms, and premium marble inlay finishes at our studio.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href="#book-consultation"
              className="btn-primary text-xs bg-[#D5B45B] text-[#26313D] hover:bg-white font-bold"
            >
              Start Project Inquiry
            </a>
            <a
              href="https://maps.app.goo.gl/skxVRWUYu6cQjfUk6"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 border border-[#42AFC7]/60 text-[#42AFC7] hover:bg-[#42AFC7] hover:text-[#26313D] transition-colors text-xs uppercase tracking-wider font-semibold"
            >
              Get Directions 📍
            </a>
          </div>
        </div>

      </div>

      {/* High-Resolution Lightbox Modal */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={showroomImages}
        currentIndex={lightboxIndex}
        onIndexChange={setLightboxIndex}
      />
    </section>
  );
}
