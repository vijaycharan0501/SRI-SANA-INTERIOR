import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '@constants/brand';
import { useApp } from '@context/AppContext';

export default function InsightsSection() {
  const { language } = useApp();
  const isTe = language === 'te';

  return (
    <section className="bg-[#F5F1E9] section-padding border-b border-[#E8E2D7]" aria-labelledby="insights-heading">
      <div className="container-luxury">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#C2A477]" />
              <span className="eyebrow">
                {isTe ? 'డిజైన్ జర్నల్' : 'Studio Journal & Perspectives'}
              </span>
            </div>
            <h2
              id="insights-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#292724] leading-tight"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTe ? 'ఇంటీరియర్ ఆర్కిటెక్చర్ కథనాలు' : 'Perspectives on Space, Stone & Illumination'}
            </h2>
          </div>

          <Link
            to="/blog"
            className="btn-outline self-start md:self-auto shrink-0"
          >
            <span>{isTe ? 'అన్ని కథనాలు' : 'View Journal Archive'}</span>
            <span className="text-xs">→</span>
          </Link>
        </div>

        {/* ── 3-COLUMN ARCHITECTURAL JOURNAL TILES ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 xl:gap-14 border-t border-[#E8E2D7] pt-12">
          {BLOG_POSTS.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group flex flex-col justify-between"
            >
              <div>
                <Link to={`/blog/${post.slug}`} className="block overflow-hidden aspect-[16/10] bg-[#DED4C5] mb-6">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                    loading="lazy"
                  />
                </Link>

                <div className="flex items-center gap-2 text-[0.65rem] tracking-[0.18em] uppercase text-[#786957] font-semibold mb-2">
                  <span>{post.category}</span>
                  <span className="w-1 h-1 rounded-full bg-[#C2A477]" />
                  <span>{post.readTime}</span>
                </div>

                <h3
                  className="font-serif text-xl font-medium text-[#292724] group-hover:text-[#C2A477] transition-colors mb-3 leading-snug"
                  style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
                >
                  <Link to={`/blog/${post.slug}`}>
                    {isTe ? post.titleTe : post.title}
                  </Link>
                </h3>

                <p className="text-xs text-[#786957] leading-relaxed mb-6 font-normal line-clamp-3">
                  {isTe ? post.excerptTe : post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E8E2D7] flex items-center justify-between text-xs text-[#786957]">
                <span>{post.date}</span>
                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 uppercase tracking-[0.14em] text-[0.68rem] font-semibold text-[#292724] group-hover:text-[#C2A477] transition-colors"
                >
                  <span>Read Essay</span>
                  <span>→</span>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
