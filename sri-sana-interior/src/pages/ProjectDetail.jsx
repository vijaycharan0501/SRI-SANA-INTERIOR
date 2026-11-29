import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Lightbox from '@components/ui/Lightbox';
import InquiryForm from '@components/ui/InquiryForm';
import { ALL_PROJECTS } from '@constants/brand';
import { useApp } from '@context/AppContext';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { language } = useApp();
  const isTe = language === 'te';

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  const currentIndex = ALL_PROJECTS.findIndex(p => p.slug === slug);
  const project = ALL_PROJECTS[currentIndex];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F0E8] pt-20">
        <div className="text-center p-8 bg-white border border-[#E8E0D6] max-w-md">
          <h2 className="font-serif text-2xl font-bold text-[#242424] mb-3">Project Not Found</h2>
          <p className="text-sm text-[#6B6B6B] mb-6">The requested portfolio project could not be found or has been moved.</p>
          <Link to="/projects" className="btn-primary text-xs">Back to Projects</Link>
        </div>
      </div>
    );
  }

  const prevProject = ALL_PROJECTS[(currentIndex - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length];
  const nextProject = ALL_PROJECTS[(currentIndex + 1) % ALL_PROJECTS.length];

  const openLightboxAt = (idx) => {
    setPhotoIndex(idx);
    setLightboxOpen(true);
  };

  return (
    <div className="page-enter pt-20">
      {/* ── HERO BANNER ── */}
      <section className="relative h-[440px] lg:h-[520px] overflow-hidden flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center cursor-pointer"
          style={{ backgroundImage: `url(${project.images[0]})` }}
          onClick={() => openLightboxAt(0)}
        />
        <div className="absolute inset-0 bg-[#1A1A1A]/70" />
        <div className="relative z-10 container-luxury pb-14">
          <div className="flex items-center gap-2 text-xs text-[#C5A46D] uppercase tracking-widest mb-2">
            <Link to="/projects" className="hover:underline">Portfolio</Link>
            <span>/</span>
            <span>{project.category}</span>
          </div>
          <span className="gold-line" />
          <h1
            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold text-white mt-2 max-w-4xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {isTe ? project.titleTe : project.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-white/80 mt-4">
            <span>📍 {project.location}</span>
            <span>·</span>
            <span>📐 {project.area}</span>
            <span>·</span>
            <span className="text-[#C5A46D] uppercase tracking-wider">{project.type}</span>
          </div>
        </div>
      </section>

      {/* ── PROJECT SPECS & ARCHITECTURAL STORY ── */}
      <section className="section-padding bg-[#F5F0E8]">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

            {/* Left 8 Cols: Overview, Brief & High-Res Gallery */}
            <div className="lg:col-span-8 space-y-12">
              <div>
                <span className="eyebrow">{isTe ? 'ప్రాజెక్ట్ అవలోకనం' : 'Architectural Narrative'}</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#242424] mt-2 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Design Philosophy & Execution
                </h2>
                <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed mb-4">
                  {project.summary}
                </p>
                <div className="p-6 bg-white border border-[#E8E0D6] mt-6">
                  <h4 className="text-xs uppercase tracking-widest text-[#C5A46D] font-semibold mb-2">
                    Client Vision & Spatial Brief
                  </h4>
                  <p className="text-xs sm:text-sm text-[#444444] leading-relaxed italic">
                    "{project.clientBrief}"
                  </p>
                </div>
              </div>

              {/* Photo Gallery Grid with Click to Enlarge */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-serif text-xl font-semibold text-[#242424]" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Project Gallery
                  </h3>
                  <span className="text-xs text-[#8A7A6A]">
                    Click any photo to enlarge ({project.images.length} views)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.images.map((imgUrl, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                      onClick={() => openLightboxAt(idx)}
                      className="cursor-pointer overflow-hidden border border-[#E8E0D6] bg-[#D8C8B5] h-64 sm:h-72 relative group"
                    >
                      <img
                        src={imgUrl}
                        alt={`${project.title} detail ${idx + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs uppercase tracking-widest">
                        🔍 View Fullscreen
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 4 Cols: Project Specifications Table */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-white p-7 border border-[#E8E0D6] shadow-sm">
                <h3 className="font-serif text-lg font-semibold text-[#242424] pb-3 border-b border-[#E8E0D6] mb-4">
                  Project Specifications
                </h3>
                <dl className="space-y-3.5 text-xs">
                  <div>
                    <dt className="text-[#8A7A6A] uppercase tracking-wider text-[0.65rem]">Typology</dt>
                    <dd className="font-medium text-[#242424] mt-0.5">{project.category} ({project.type})</dd>
                  </div>
                  <div>
                    <dt className="text-[#8A7A6A] uppercase tracking-wider text-[0.65rem]">Location</dt>
                    <dd className="font-medium text-[#242424] mt-0.5">{project.location}</dd>
                  </div>
                  <div>
                    <dt className="text-[#8A7A6A] uppercase tracking-wider text-[0.65rem]">Built-up Area</dt>
                    <dd className="font-medium text-[#242424] mt-0.5">{project.area}</dd>
                  </div>
                  <div>
                    <dt className="text-[#8A7A6A] uppercase tracking-wider text-[0.65rem]">Year</dt>
                    <dd className="font-medium text-[#242424] mt-0.5">{project.year}</dd>
                  </div>
                </dl>

                {/* Materials Used */}
                <div className="mt-6 pt-5 border-t border-[#E8E0D6]">
                  <h4 className="text-[0.68rem] uppercase tracking-widest text-[#A8894F] font-semibold mb-3">
                    Curated Materials
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#555555]">
                    {project.materialsUsed.map((mat, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C5A46D]" />
                        <span>{mat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Consultation Callout */}
              <div className="bg-[#242424] text-white p-7 border border-white/10">
                <h4 className="font-serif text-lg font-semibold mb-2">
                  Interested in this style?
                </h4>
                <p className="text-xs text-white/70 mb-5 leading-relaxed">
                  Our interior team can adapt these architectural stone patterns, custom lighting layouts, and joinery to your floor plan.
                </p>
                <Link to="/contact" className="btn-primary text-xs w-full text-center justify-center">
                  Inquire for Your Property
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── PREV / NEXT PROJECT NAVIGATION ── */}
      <section className="bg-white border-t border-[#E8E0D6] py-8">
        <div className="container-luxury flex items-center justify-between">
          <Link
            to={`/projects/${prevProject.slug}`}
            className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#6B6B6B] hover:text-[#C5A46D] transition-colors"
          >
            <span>← Previous:</span>
            <span className="hidden sm:inline font-serif text-sm font-semibold text-[#242424]">{prevProject.title}</span>
          </Link>

          <Link
            to="/projects"
            className="text-xs uppercase tracking-widest text-[#C5A46D] hover:underline px-4 py-2"
          >
            All Projects
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#6B6B6B] hover:text-[#C5A46D] transition-colors"
          >
            <span>Next:</span>
            <span className="hidden sm:inline font-serif text-sm font-semibold text-[#242424]">{nextProject.title}</span>
            <span>→</span>
          </Link>
        </div>
      </section>

      {/* Lightbox Modal */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={project.images}
        currentIndex={photoIndex}
        onIndexChange={setPhotoIndex}
      />
    </div>
  );
}
