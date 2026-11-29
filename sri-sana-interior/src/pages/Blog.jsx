import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionHeading from '@components/ui/SectionHeading';
import { BLOG_POSTS, PLACEHOLDER_IMAGES } from '@constants/brand';
import { useApp } from '@context/AppContext';

export default function Blog() {
  const { language } = useApp();
  const isTe = language === 'te';

  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Design Thinking', 'Materials', 'Lighting'];

  const filteredPosts = activeCategory === 'All'
    ? BLOG_POSTS
    : BLOG_POSTS.filter(p => p.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="page-enter pt-20">
      {/* ── HERO BANNER ── */}
      <section className="relative h-[320px] sm:h-[380px] lg:h-[440px] overflow-hidden flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${PLACEHOLDER_IMAGES.insight1})` }}
        />
        <div className="absolute inset-0 bg-[#1A1A1A]/72" />
        <div className="relative z-10 container-luxury pb-10 sm:pb-14">
          <p className="eyebrow mb-1">{isTe ? 'ఇంటీరియర్ ఆర్కిటెక్చర్ జ్ఞానం' : 'Architectural Journal'}</p>
          <span className="gold-line" />
          <h1
            className="font-serif text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-semibold text-white mt-2 leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {isTe ? 'డిజైన్ ఆలోచనలు & వనరులు' : 'Design Insights & Resources'}
          </h1>
          <p className="text-white/70 text-xs sm:text-sm md:text-base max-w-2xl mt-3 sm:mt-4 leading-relaxed">
            {isTe
              ? 'హైదరాబాద్‌లోని నివాసాలు మరియు కార్యాలయాల కోసం మెటీరియల్స్, వెలుతురు మరియు ఇంటీరియర్ ఆర్కిటెక్చర్ గైడ్స్.'
              : 'Essays, technical material analyses, and lighting guides curated by the Sri Sana architecture team.'}
          </p>
        </div>
      </section>

      {/* ── CATEGORY TABS ── */}
      <section className="bg-white border-b border-[#E8E0D6] sticky top-[64px] sm:top-16 z-30 shadow-xs">
        <div className="container-luxury py-3 sm:py-4 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs uppercase tracking-widest px-4 py-2 transition-all duration-200 border ${
                  activeCategory === cat
                    ? 'bg-[#C5A46D] text-white border-[#C5A46D]'
                    : 'bg-transparent text-[#6B6B6B] border-[#E8E0D6] hover:border-[#C5A46D] hover:text-[#242424]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── ARTICLES GRID ── */}
      <section className="section-padding bg-[#F5F0E8]">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredPosts.map((post, idx) => (
                <motion.article
                  key={post.slug}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 24 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="bg-white border border-[#E8E0D6] overflow-hidden group flex flex-col hover:border-[#C5A46D]/60 hover:shadow-lg transition-all duration-300"
                >
                  <Link to={`/blog/${post.slug}`} className="block h-56 overflow-hidden bg-[#D8C8B5]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600"
                      loading="lazy"
                    />
                  </Link>

                  <div className="p-7 flex flex-col flex-1">
                    <div className="flex items-center justify-between text-[0.65rem] text-[#A8894F] uppercase tracking-widest mb-3">
                      <span>{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h2
                      className="font-serif text-xl font-semibold text-[#242424] group-hover:text-[#C5A46D] transition-colors mb-3 leading-snug"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      <Link to={`/blog/${post.slug}`}>
                        {isTe ? post.titleTe : post.title}
                      </Link>
                    </h2>

                    <p className="text-xs text-[#6B6B6B] leading-relaxed mb-6 flex-1">
                      {isTe ? post.excerptTe : post.excerpt}
                    </p>

                    <div className="pt-4 border-t border-[#E8E0D6] flex items-center justify-between text-xs">
                      <span className="text-[#8A7A6A]">{post.date}</span>
                      <Link
                        to={`/blog/${post.slug}`}
                        className="font-medium text-[#C5A46D] group-hover:text-[#A8894F] uppercase tracking-wider inline-flex items-center gap-1"
                      >
                        Read Article →
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
