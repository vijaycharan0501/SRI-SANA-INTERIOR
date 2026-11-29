import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TESTIMONIALS } from '@constants/brand';
import { useApp } from '@context/AppContext';

export default function TestimonialsSection() {
  const { language } = useApp();
  const isTe = language === 'te';

  return (
    <section className="bg-white section-padding border-b border-[#E8E2D7]" aria-labelledby="testimonials-heading">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#C2A477]" />
              <span className="eyebrow">
                {isTe ? 'క్లయింట్ సమీక్షలు' : 'Client Perspectives · Hyderabad'}
              </span>
            </div>
            <h2
              id="testimonials-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#292724] leading-tight"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTe ? 'మా క్లయింట్ల వాస్తవ అనుభవాలు' : 'What Our Clients Say'}
            </h2>
          </div>

          <Link
            to="/testimonials"
            className="btn-outline self-start md:self-auto shrink-0"
          >
            <span>{isTe ? 'అన్ని సమీక్షలు' : 'Read All Client Stories'}</span>
            <span className="text-xs">→</span>
          </Link>
        </div>

        {/* ── EDITORIAL PULL-QUOTE GRID (Clean, spacious, no rounded cards) ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 xl:gap-14 border-t border-[#E8E2D7] pt-12">
          {TESTIMONIALS.slice(0, 3).map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.09 }}
              className="flex flex-col justify-between group"
            >
              <div>
                {/* Quotation Mark & Project Type */}
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="font-serif text-4xl text-[#C2A477]/60 leading-none"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    “
                  </span>
                  <span className="text-[0.65rem] tracking-[0.18em] uppercase text-[#786957] font-semibold">
                    {item.projectType}
                  </span>
                </div>

                {/* Editorial Quote */}
                <p className="font-serif text-lg sm:text-xl text-[#292724] leading-relaxed mb-8 font-normal italic">
                  "{isTe ? item.quoteTe : item.quote}"
                </p>
              </div>

              {/* Attribution Signature */}
              <div className="pt-6 border-t border-[#E8E2D7] mt-auto">
                <p
                  className="font-serif text-base font-medium text-[#292724]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {item.name}
                </p>
                <p className="text-xs text-[#786957] mt-0.5 font-normal">
                  {isTe ? item.roleTe : item.role}
                </p>
                <p className="text-[0.68rem] tracking-wider uppercase text-[#C2A477] mt-1 font-medium">
                  {item.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
