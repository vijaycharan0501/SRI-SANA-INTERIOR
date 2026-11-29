import React from 'react';
import { motion } from 'framer-motion';

/**
 * Section heading component with eyebrow label, gold divider, and optional subtitle.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',   // 'left' | 'center'
  light = false,    // dark-bg variant
  className = '',
}) {
  const centered = align === 'center';

  return (
    <div className={`${centered ? 'text-center' : ''} ${className}`}>
      {eyebrow && (
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {eyebrow}
        </motion.p>
      )}

      <span className={`gold-line ${centered ? 'gold-line--center' : ''}`} />

      <motion.h2
        className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold mt-2 mb-4 ${
          light ? 'text-white' : 'text-[#242424]'
        }`}
        style={{ fontFamily: "'Playfair Display', serif" }}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          className={`text-base leading-relaxed max-w-xl ${
            centered ? 'mx-auto' : ''
          } ${light ? 'text-white/70' : 'text-[#6B6B6B]'}`}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
