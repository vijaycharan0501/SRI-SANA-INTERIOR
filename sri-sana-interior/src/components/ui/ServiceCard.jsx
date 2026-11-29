import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

/**
 * Premium service card with hover overlay effect.
 */
export default function ServiceCard({ service, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link
        to={service.path}
        className="group block card-luxury p-8 h-full"
        aria-label={service.title}
      >
        {/* Number */}
        <span
          className="text-5xl font-serif font-bold text-[#E8E0D6] select-none"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* Gold line */}
        <span className="gold-line my-4" />

        {/* Title */}
        <h3
          className="font-serif text-xl font-semibold text-[#242424] group-hover:text-[#C5A46D] transition-colors duration-300 mb-3"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-[#6B6B6B] leading-relaxed mb-6">
          {service.shortDesc}
        </p>

        {/* CTA arrow */}
        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-[#C5A46D] group-hover:gap-4 transition-all duration-300">
          Explore
          <svg className="w-4 h-px stroke-current" viewBox="0 0 16 1" fill="none">
            <line x1="0" y1="0.5" x2="16" y2="0.5" strokeWidth="1.5" />
          </svg>
        </span>
      </Link>
    </motion.div>
  );
}
