import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionHeading from '@components/ui/SectionHeading';
import { BRAND, TESTIMONIALS, PLACEHOLDER_IMAGES } from '@constants/brand';
import { useApp } from '@context/AppContext';

export default function Testimonials() {
  const { language } = useApp();
  const isTe = language === 'te';

  return (
    <div className="page-enter pt-20">
      {/* ── HERO BANNER ── */}
      <section className="relative h-[320px] sm:h-[380px] lg:h-[440px] overflow-hidden flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(/images/projects/living-rooms/geometric-navy-accent-wall-living.jpg)` }}
        />
        <div className="absolute inset-0 bg-[#06102B]/85" />
        <div className="relative z-10 container-luxury pb-10 sm:pb-14">
          <p className="eyebrow mb-1 text-[#38BDF8]">{isTe ? 'క్లయింట్ సమీక్షలు' : 'Client Perspectives · Hyderabad'}</p>
          <span className="w-10 h-0.5 bg-[#38BDF8] block mb-3" />
          <h1
            className="font-serif text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-semibold text-white mt-2 leading-[1.15]"
            style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
          >
            {isTe ? 'నిజమైన క్లయింట్ అనుభవాలు' : 'What Our Clients Say'}
          </h1>
          <p className="text-white/80 text-xs sm:text-sm md:text-base max-w-2xl mt-3 sm:mt-4 leading-relaxed font-normal">
            {isTe
              ? 'శ్రీ సానా ఇంటీరియర్స్‌ను నమ్మి తమ కలల గృహాలను మరియు కార్యాలయాలను సాకారం చేసుకున్న వినియోగదారుల వాస్తవ అనుభవాలు.'
              : 'Genuine feedback and verified experiences from homeowners and business clients who trusted SRI SANA Interiors with their spaces.'}
          </p>
        </div>
      </section>

      {/* ── VERIFIED GOOGLE RATING BANNER ── */}
      <section className="bg-white border-b border-[#E8E2D7] py-6">
        <div className="container-luxury flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#06102B] text-white flex items-center justify-center font-bold text-base shadow-sm">
              G
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-xl font-bold text-[#06102B]">4.8 / 5.0</span>
                <span className="text-[#D5AE68] text-sm">★★★★★</span>
                <span className="text-xs text-[#786957] font-medium">(102 Verified Reviews)</span>
              </div>
              <p className="text-xs text-[#786957]">Official Google Maps Business Profile — Pragathi Nagar, Hyderabad</p>
            </div>
          </div>
          <a
            href={BRAND.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-xs py-2 px-4 shrink-0"
          >
            <span>{isTe ? 'గూగుల్ మ్యాప్స్‌లో చూడండి' : 'View on Google Maps'}</span>
            <span className="text-xs">↗</span>
          </a>
        </div>
      </section>

      {/* ── TESTIMONIALS CARDS ── */}
      <section className="section-padding bg-[#F5F1E9]">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {TESTIMONIALS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="bg-white border border-[#E8E2D7] p-6 sm:p-8 md:p-9 flex flex-col justify-between hover:border-[#38BDF8]/60 hover:shadow-lg transition-all duration-300 rounded-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1.5">
                      <div className="flex text-[#D5AE68] text-sm">
                        {'★'.repeat(item.rating)}
                      </div>
                      <span className="text-[0.68rem] text-[#786957] font-medium ml-1">
                        {item.date}
                      </span>
                    </div>
                    <span className="text-[0.65rem] uppercase tracking-wider text-[#06102B] bg-[#E0F2FE] px-3 py-1 border border-[#38BDF8]/30 font-semibold rounded-xs">
                      {item.highlight}
                    </span>
                  </div>

                  <span className="text-xs uppercase tracking-widest text-[#1D4ED8] font-semibold block mb-3">
                    {item.projectType}
                  </span>

                  <blockquote
                    className="font-serif text-base sm:text-lg text-[#292724] leading-relaxed italic mb-8 font-normal"
                    style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
                  >
                    "{isTe ? item.quoteTe : item.quote}"
                  </blockquote>
                </div>

                <div className="pt-5 border-t border-[#E8E2D7] flex items-center justify-between">
                  <div>
                    <h4
                      className="font-serif text-base font-bold text-[#06102B]"
                      style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
                    >
                      {item.name}
                    </h4>
                    <p className="text-xs text-[#786957]">{isTe ? item.roleTe : item.role}</p>
                  </div>
                  <span className="text-xs text-[#786957] flex items-center gap-1">
                    <span>📍</span>
                    <span>{item.location}</span>
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLIENT SATISFACTION COMMITMENT ── */}
      <section className="bg-white py-16 border-t border-[#E8E2D7]">
        <div className="container-luxury max-w-3xl text-center">
          <SectionHeading
            eyebrow={isTe ? 'మా వాగ్దానం' : 'The Sri Sana Standard'}
            title={isTe ? 'పారదర్శక పనితీరు & నాణ్యత' : 'Transparent Workmanship & Dedicated Execution'}
            subtitle={isTe
              ? 'మేము నకిలీ సమీక్షలు లేదా అవాస్తవ వాగ్దానాలను నమ్మము. స్పష్టమైన మెటీరియల్ వివరణలు, క్రమశిక్షణతో కూడిన పర్యవేక్షణ మరియు సమయపాలనే మా గుర్తింపు.'
              : 'Every project is handled with direct communication, transparent material specifications, disciplined site supervision, and timely handover.'}
            align="center"
            className="mb-8"
          />
          <Link to="/contact#book-consultation" className="btn-primary text-xs">
            {isTe ? 'మీ ప్రాజెక్ట్ ప్రారంభించండి' : 'Schedule a Discovery Session'}
          </Link>
        </div>
      </section>
    </div>
  );
}
