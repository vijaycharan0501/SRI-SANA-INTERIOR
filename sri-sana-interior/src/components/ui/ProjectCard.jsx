import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

/**
 * Project card for portfolio grid.
 */
export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative overflow-hidden aspect-portrait bg-[#D8C8B5] cursor-pointer rounded-sm shadow-sm hover:shadow-[0_16px_36px_rgba(0,0,0,0.14)] hover:-translate-y-1.5 transition-all duration-400 ease-out border border-transparent hover:border-[#C2A477]/30"
    >
      <Link to={`/projects/${project.slug}`} aria-label={project.title} className="block w-full h-full relative">
        {/* Image */}
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
          loading="lazy"
        />

        {/* Ambient Gradient overlay with smooth transition */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#06102B]/90 via-[#06102B]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

        {/* Info plaque */}
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 flex items-end justify-between">
          <div>
            <p className="text-[0.68rem] text-[#38BDF8] tracking-widest uppercase font-semibold mb-1">{project.category}</p>
            <h3
              className="text-white font-serif text-xl font-medium tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {project.title}
            </h3>
            {project.location && (
              <p className="text-white/70 text-xs tracking-wider uppercase mt-1">{project.location}</p>
            )}
          </div>
          <span className="w-8 h-8 rounded-full bg-[#C2A477] text-white flex items-center justify-center text-sm shadow-md transform group-hover:scale-110 transition-transform duration-300">
            →
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
