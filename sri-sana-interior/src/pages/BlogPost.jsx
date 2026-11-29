import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '@constants/brand';
import { useApp } from '@context/AppContext';

export default function BlogPost() {
  const { slug } = useParams();
  const { language } = useApp();
  const isTe = language === 'te';

  const currentIndex = BLOG_POSTS.findIndex(p => p.slug === slug);
  const post = BLOG_POSTS[currentIndex];

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F0E8] pt-20">
        <div className="text-center p-8 bg-white border border-[#E8E0D6] max-w-md">
          <h2 className="font-serif text-2xl font-bold text-[#242424] mb-3">Article Not Found</h2>
          <p className="text-sm text-[#6B6B6B] mb-6">The requested design insight article could not be located.</p>
          <Link to="/blog" className="btn-primary text-xs">Back to Articles</Link>
        </div>
      </div>
    );
  }

  const related = BLOG_POSTS.filter(p => p.slug !== slug).slice(0, 2);

  return (
    <div className="page-enter pt-20">
      {/* ── HERO BANNER ── */}
      <section className="relative h-[440px] lg:h-[500px] overflow-hidden flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${post.image})` }}
        />
        <div className="absolute inset-0 bg-[#1A1A1A]/75" />
        <div className="relative z-10 container-luxury pb-14 max-w-4xl">
          <div className="flex items-center gap-2 text-xs text-[#C5A46D] uppercase tracking-widest mb-2">
            <Link to="/blog" className="hover:underline">Blog</Link>
            <span>/</span>
            <span>{post.category}</span>
          </div>
          <span className="gold-line" />
          <h1
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-2 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {isTe ? post.titleTe : post.title}
          </h1>
          <div className="flex items-center gap-4 text-xs text-white/70 mt-4">
            <span>By Sri Sana Editorial Team</span>
            <span>·</span>
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </section>

      {/* ── ARTICLE BODY ── */}
      <section className="section-padding bg-[#F5F0E8]">
        <div className="container-luxury max-w-3xl">
          <article className="bg-white border border-[#E8E0D6] p-8 sm:p-14 shadow-sm">
            {/* Excerpt Lead */}
            <p className="font-serif text-lg sm:text-xl text-[#242424] leading-relaxed italic mb-8 pb-8 border-b border-[#E8E0D6]">
              {isTe ? post.excerptTe : post.excerpt}
            </p>

            {/* Markdown-style Content Renderer */}
            <div className="prose max-w-none text-[#555555] text-sm sm:text-base leading-relaxed space-y-6">
              {post.content.split('\n\n').map((paragraph, pIdx) => {
                const trimmed = paragraph.trim();
                if (!trimmed) return null;

                if (trimmed.startsWith('### ')) {
                  return (
                    <h3
                      key={pIdx}
                      className="font-serif text-xl sm:text-2xl font-semibold text-[#242424] pt-4 pb-1"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {trimmed.replace('### ', '')}
                    </h3>
                  );
                }

                if (trimmed.startsWith('- ')) {
                  const items = trimmed.split('\n').map(line => line.replace('- ', ''));
                  return (
                    <ul key={pIdx} className="space-y-2 pl-4 list-disc marker:text-[#C5A46D]">
                      {items.map((it, iIdx) => (
                        <li key={iIdx} className="text-xs sm:text-sm text-[#555555]">
                          {it}
                        </li>
                      ))}
                    </ul>
                  );
                }

                return (
                  <p key={pIdx} className="text-sm sm:text-base text-[#555555] leading-relaxed">
                    {trimmed}
                  </p>
                );
              })}
            </div>

            {/* Author Box */}
            <div className="mt-12 pt-8 border-t border-[#E8E0D6] flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#242424] text-[#C5A46D] flex items-center justify-center font-serif text-xl font-bold">
                S
              </div>
              <div>
                <h4 className="font-serif text-sm font-semibold text-[#242424]">
                  Sri Sana Modular Interior Architecture Group
                </h4>
                <p className="text-xs text-[#8A7A6A]">
                  Pragathi Nagar, Nizampet, Hyderabad – 500090
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ── RELATED POSTS ── */}
      {related.length > 0 && (
        <section className="py-16 bg-white border-t border-[#E8E0D6]">
          <div className="container-luxury max-w-4xl">
            <h3 className="font-serif text-2xl font-semibold text-[#242424] mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
              Further Reading
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map(rPost => (
                <Link
                  key={rPost.slug}
                  to={`/blog/${rPost.slug}`}
                  className="group block p-6 bg-[#FAF7F2] border border-[#E8E0D6] hover:border-[#C5A46D]/60 transition-colors"
                >
                  <span className="text-[0.65rem] uppercase tracking-wider text-[#A8894F] block mb-2">{rPost.category} · {rPost.readTime}</span>
                  <h4 className="font-serif text-base font-semibold text-[#242424] group-hover:text-[#C5A46D] transition-colors leading-snug">
                    {rPost.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
