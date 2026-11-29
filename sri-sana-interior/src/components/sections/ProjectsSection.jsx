import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FEATURED_PROJECTS } from '@constants/brand';
import { useApp } from '@context/AppContext';
import Lightbox from '@components/ui/Lightbox';

export default function ProjectsSection() {
  const { language } = useApp();
  const isTe = language === 'te';

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Featured architectural projects
  const mainProject = FEATURED_PROJECTS[0];
  const secondaryProjects = FEATURED_PROJECTS.slice(1);

  // Gallery of featured project images for Lightbox modal
  const featuredImages = FEATURED_PROJECTS.map(p => p.image);

  const openLightboxAt = (idx, e) => {
    if (e) e.stopPropagation();
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

  return (
    <section className="bg-[#F5F1E9] section-padding border-b border-[#E8E2D7]" aria-labelledby="projects-heading">
      <div className="container-luxury">
        {/* Header with Architectural Eyebrow */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#C2A477]" />
              <span className="eyebrow">
                {isTe ? 'వాస్తవ ప్రాజెక్టులు' : 'Curated Portfolio · Hyderabad'}
              </span>
            </div>
            <h2
              id="projects-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#292724] leading-tight"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTe ? 'సమకాలీన లగ్జరీ ఇంటీరియర్ ప్రాజెక్టులు' : 'Selected Interior Architecture'}
            </h2>
          </div>

          <Link
            to="/projects"
            className="btn-outline self-start md:self-auto shrink-0"
          >
            <span>{isTe ? 'అన్ని ప్రాజెక్టులను చూడండి' : 'View Complete Portfolio'}</span>
            <span className="text-xs">→</span>
          </Link>
        </div>

        {/* ── ASYMMETRIC ARCHITECTURAL PORTFOLIO LAYOUT ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 mb-14">
          
          {/* Main Heroic Project Showcase (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="group block">
              <div className="overflow-hidden bg-[#DED4C5] relative aspect-[16/10] sm:aspect-[16/11] mb-6 cursor-pointer rounded-sm shadow-sm transition-all duration-400 ease-out group-hover:shadow-[0_16px_36px_rgba(0,0,0,0.14)] group-hover:-translate-y-1">
                <picture>
                  <source srcSet={mainProject.image.replace('.jpg', '.webp')} type="image/webp" />
                  <img
                    src={mainProject.image}
                    alt={mainProject.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                    loading="lazy"
                    onClick={() => openLightboxAt(0)}
                  />
                </picture>
                <div className="absolute top-5 left-5 bg-[#06102B]/90 text-white text-[0.65rem] tracking-[0.2em] uppercase px-3.5 py-1.5 border border-[#C2A477]/40">
                  Featured Completed Project
                </div>
                <button
                  onClick={(e) => openLightboxAt(0, e)}
                  className="absolute bottom-5 right-5 bg-black/70 hover:bg-[#06102B] text-white p-2.5 rounded-full backdrop-blur-xs transition-colors"
                  title="Expand Full Photo"
                  aria-label="Expand image"
                >
                  <svg className="w-4 h-4 text-[#C2A477]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                </button>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.16em] text-[#C2A477] font-semibold mb-1.5">
                    <span>{mainProject.category}</span>
                    <span className="w-1 h-1 rounded-full bg-[#786957]" />
                    <span className="text-[#786957]">{mainProject.location}</span>
                  </div>
                  <h3
                    className="font-serif text-2xl sm:text-3xl font-medium text-[#292724] group-hover:text-[#C2A477] transition-colors"
                    style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
                  >
                    <Link to={`/projects/${mainProject.slug}`}>
                      {mainProject.title}
                    </Link>
                  </h3>
                </div>
                <Link
                  to={`/projects/${mainProject.slug}`}
                  className="text-base text-[#292724] group-hover:text-[#C2A477] group-hover:translate-x-1 transition-all pt-2"
                  aria-label="View project details"
                >
                  →
                </Link>
              </div>
            </div>
          </div>

          {/* Secondary Paired Architectural Projects (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            {secondaryProjects.slice(0, 2).map((project, idx) => (
              <div
                key={project.slug}
                className="group block"
              >
                <div className="overflow-hidden bg-[#DED4C5] relative aspect-[16/9] mb-4 cursor-pointer rounded-sm shadow-sm transition-all duration-400 ease-out group-hover:shadow-[0_14px_32px_rgba(0,0,0,0.12)] group-hover:-translate-y-1">
                  <picture>
                    <source srcSet={project.image.replace('.jpg', '.webp')} type="image/webp" />
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                      loading="lazy"
                      onClick={() => openLightboxAt(idx + 1)}
                    />
                  </picture>
                  <div className="absolute top-4 left-4 bg-[#06102B]/80 text-white text-[0.62rem] tracking-[0.16em] uppercase px-3 py-1 border border-[#C2A477]/30">
                    {project.category}
                  </div>
                  <button
                    onClick={(e) => openLightboxAt(idx + 1, e)}
                    className="absolute bottom-3 right-3 bg-black/70 hover:bg-[#06102B] text-white p-2 rounded-full backdrop-blur-xs transition-colors"
                    title="Expand Full Photo"
                    aria-label="Expand image"
                  >
                    <svg className="w-3.5 h-3.5 text-[#C2A477]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                    </svg>
                  </button>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[0.68rem] uppercase tracking-[0.16em] text-[#786957] font-medium block mb-1">
                      {project.location}
                    </span>
                    <h4
                      className="font-serif text-xl font-medium text-[#292724] group-hover:text-[#C2A477] transition-colors"
                      style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
                    >
                      <Link to={`/projects/${project.slug}`}>
                        {project.title}
                      </Link>
                    </h4>
                  </div>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="text-sm text-[#292724] group-hover:text-[#C2A477] group-hover:translate-x-1 transition-all pt-1"
                    aria-label="View project details"
                  >
                    →
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* ── TERTIARY FULL-WIDTH EDITORIAL PROJECT BANNER ── */}
        {secondaryProjects[2] && (
          <div className="border-t border-[#E8E2D7] pt-12">
            <div className="group grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div
                className="md:col-span-8 overflow-hidden bg-[#DED4C5] aspect-[21/9] relative cursor-pointer"
                onClick={() => openLightboxAt(3)}
              >
                <picture>
                  <source srcSet={secondaryProjects[2].image.replace('.jpg', '.webp')} type="image/webp" />
                  <img
                    src={secondaryProjects[2].image}
                    alt={secondaryProjects[2].title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                    loading="lazy"
                  />
                </picture>
                <div className="absolute top-4 left-4 bg-[#06102B]/85 text-white text-[0.62rem] tracking-[0.18em] uppercase px-3 py-1 border border-[#C2A477]/40">
                  {secondaryProjects[2].category}
                </div>
              </div>
              <div className="md:col-span-4 flex flex-col justify-center">
                <span className="text-[0.68rem] tracking-[0.2em] uppercase text-[#C2A477] font-semibold mb-2 block">
                  {secondaryProjects[2].category} · {secondaryProjects[2].location}
                </span>
                <h4
                  className="font-serif text-2xl font-medium text-[#292724] group-hover:text-[#C2A477] transition-colors mb-3"
                  style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
                >
                  <Link to={`/projects/${secondaryProjects[2].slug}`}>
                    {secondaryProjects[2].title}
                  </Link>
                </h4>
                <p className="text-xs text-[#786957] leading-relaxed mb-5 font-normal">
                  Authentic hand-carved Burma teakwood mandir enclosure with waterjet marble medallion floor inlay and bespoke fluted glass bi-folding doors.
                </p>
                <Link
                  to={`/projects/${secondaryProjects[2].slug}`}
                  className="inline-flex items-center gap-2 text-[0.72rem] tracking-[0.16em] uppercase font-semibold text-[#292724] group-hover:text-[#C2A477] transition-colors"
                >
                  <span>Explore Project</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* High-Resolution Lightbox Modal */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={featuredImages}
        currentIndex={lightboxIndex}
        onIndexChange={setLightboxIndex}
      />
    </section>
  );
}
