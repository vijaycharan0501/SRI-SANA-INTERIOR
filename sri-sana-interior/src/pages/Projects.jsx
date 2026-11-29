import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionHeading from '@components/ui/SectionHeading';
import { ALL_PROJECTS } from '@constants/brand';
import { useApp } from '@context/AppContext';
import Lightbox from '@components/ui/Lightbox';

export default function Projects() {
  const { language } = useApp();
  const isTe = language === 'te';

  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const categories = [
    'All',
    'Living Rooms',
    'Modular Kitchens',
    'Bedrooms',
    'Wardrobes',
    'Pooja Units',
    'Wooden Interiors'
  ];

  const filteredProjects = activeCategory === 'All'
    ? ALL_PROJECTS
    : ALL_PROJECTS.filter(p => p.category.toLowerCase().includes(activeCategory.toLowerCase()));

  // Collect all main images from filtered projects for Lightbox preview
  const allImages = filteredProjects.map(p => p.images[0]);

  const openLightbox = (idx, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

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
          <p className="eyebrow mb-1 text-[#C2A477]">{isTe ? 'మా పూర్తి పోర్ట్‌ఫోలియో' : 'Real Completed Works · Hyderabad'}</p>
          <span className="w-12 h-0.5 bg-[#C2A477] block mb-3" />
          <h1
            className="font-serif text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-semibold text-white mt-2 leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {isTe ? 'శ్రీ సానా మోడ్యులర్ ఇంటీరియర్ ప్రాజెక్టులు' : 'Genuine Interior Projects'}
          </h1>
          <p className="text-white/80 text-xs sm:text-sm md:text-base max-w-2xl mt-3 sm:mt-4 leading-relaxed">
            {isTe
              ? 'హైదరాబాద్‌లోని విశిష్ట నివాసాల కోసం పూర్తయిన నిజమైన ఇంటీరియర్ ప్రాజెక్ట్‌ల సేకరణ — లివింగ్ రూమ్‌లు, మాడ్యులర్ కిచెన్‌లు, బెడ్‌రూమ్‌లు మరియు పూజా మందిరాలు.'
              : 'Authentic site photographs and architectural joinery completed across Pragathi Nagar, Bachupally, Miyapur, and Hyderabad.'}
          </p>
        </div>
      </section>

      {/* ── CATEGORY FILTER TABS ── */}
      <section className="bg-white border-b border-[#E8E0D6] sticky top-[64px] sm:top-16 z-30 shadow-xs">
        <div className="container-luxury py-3 sm:py-4 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[0.65rem] sm:text-xs uppercase tracking-widest px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-200 border ${
                  activeCategory === cat
                    ? 'bg-[#06102B] text-[#00D2FF] border-[#06102B] font-semibold'
                    : 'bg-transparent text-[#6B6B6B] border-[#E8E0D6] hover:border-[#C5A46D] hover:text-[#242424]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS GRID ── */}
      <section className="section-padding bg-[#F5F1E9]">
        <div className="container-luxury">
          <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2.5 mb-8 pb-4 border-b border-[#E8E2D7]">
            <p className="text-xs uppercase tracking-widest text-[#786957]">
              Showing {filteredProjects.length} Verified Projects
            </p>
            <span className="text-[0.65rem] sm:text-[0.7rem] text-[#00D2FF] bg-[#06102B] px-3 py-1 font-semibold tracking-wider uppercase self-start xs:self-auto">
              100% Genuine Site Photos
            </span>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProjects.map((project, idx) => (
                <motion.div
                  layout
                  key={project.slug}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="bg-white border border-[#E8E0D6] overflow-hidden group flex flex-col hover:border-[#C5A46D]/60 hover:shadow-xl transition-all duration-300"
                >
                  <div className="block relative h-72 overflow-hidden bg-[#D8C8B5] cursor-pointer">
                    <picture>
                      <source srcSet={project.images[0].replace('.jpg', '.webp')} type="image/webp" />
                      <img
                        src={project.images[0]}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                        onClick={(e) => openLightbox(idx, e)}
                      />
                    </picture>
                    {/* Project Status Badge */}
                    <div className="absolute top-4 left-4 bg-[#06102B]/90 text-white text-[0.62rem] tracking-widest uppercase px-3 py-1 border border-[#C2A477]/30">
                      {project.type}
                    </div>
                    {/* Lightbox Expand Icon */}
                    <button
                      onClick={(e) => openLightbox(idx, e)}
                      className="absolute bottom-3 right-3 bg-black/70 hover:bg-[#06102B] text-white p-2 rounded-full backdrop-blur-xs transition-colors"
                      title="Enlarge High-Res Photo"
                      aria-label="Enlarge photo"
                    >
                      <svg className="w-3.5 h-3.5 text-[#C2A477]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                      </svg>
                    </button>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between text-[0.68rem] text-[#C2A477] uppercase tracking-wider mb-2 font-semibold">
                      <span>{project.category}</span>
                      <span>{project.area}</span>
                    </div>

                    <h3
                      className="font-serif text-xl font-semibold text-[#242424] group-hover:text-[#C5A46D] transition-colors mb-2"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      <Link to={`/projects/${project.slug}`}>
                        {isTe ? project.titleTe : project.title}
                      </Link>
                    </h3>

                    <p className="text-xs text-[#8A7A6A] mb-3 flex items-center gap-1.5">
                      <span>📍</span>
                      <span>{project.location}</span>
                    </p>

                    <p className="text-xs text-[#6B6B6B] leading-relaxed mb-6 flex-1 line-clamp-2">
                      {project.summary}
                    </p>

                    <div className="pt-4 border-t border-[#E8E0D6] flex items-center justify-between">
                      <span className="text-[0.7rem] text-[#8A7A6A]">
                        {project.images.length} High-Res Photos
                      </span>
                      <Link
                        to={`/projects/${project.slug}`}
                        className="text-xs font-semibold uppercase tracking-wider text-[#06102B] hover:text-[#C5A46D] inline-flex items-center gap-1"
                      >
                        {isTe ? 'వివరాలు' : 'View Project'}
                        <span>→</span>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ── CONSULTATION STRIP ── */}
      <section className="bg-[#06102B] py-16 text-white text-center border-t border-[#C2A477]/30">
        <div className="container-luxury max-w-2xl">
          <span className="text-xs uppercase tracking-widest text-[#00D2FF] mb-2 block font-semibold">
            Visit Our Studio In Pragathi Nagar
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold mb-3 text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
            {isTe ? 'మీ స్థలం కోసం ప్రత్యేక డిజైన్ ఆలోచిస్తున్నారా?' : 'Plan Your Dream Home With SRI SANA'}
          </h3>
          <p className="text-xs sm:text-sm text-white/70 mb-6">
            Schedule a site visit or consultation at our Pragathi Nagar studio to review laminate swatches, fluted samples, acrylic finishes, and tailored 3D layouts.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="btn-primary text-xs">
              {isTe ? 'పరామర్శ బుక్ చేయండి' : 'Book a Design Consultation'}
            </Link>
            <a
              href="https://wa.me/919381422231?text=Hello%20Sri%20Sana%20Modular%20Interior%20Designers%2C%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-[#00D2FF]/60 text-[#00D2FF] hover:bg-[#00D2FF] hover:text-[#06102B] transition-colors text-xs uppercase tracking-wider font-semibold"
            >
              WhatsApp Consultation 💬
            </a>
          </div>
        </div>
      </section>

      {/* High-Resolution Lightbox Modal */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={allImages}
        currentIndex={lightboxIndex}
        onIndexChange={setLightboxIndex}
      />
    </div>
  );
}
