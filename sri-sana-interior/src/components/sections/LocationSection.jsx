import React from 'react';
import { motion } from 'framer-motion';
import { BRAND } from '@constants/brand';
import { useTranslation } from '@hooks/useTranslation';

export default function LocationSection() {
  const { isTelugu } = useTranslation();

  const directionsUrl = BRAND.googleMapsDirectionsUrl || 
    'https://www.google.com/maps/dir/?api=1&destination=Sri%20Sana%20Modular%20Interior%20Designers%2C%20Plot%20Nos.%203611%20%26%203612%2C%20GSR%20Pride%2C%20Pragathi%20Nagar%2C%20Bachupally%2C%20Hyderabad%2C%20Telangana%20500090&destination_place_id=ChIJ7VSz0XSPyzsRxy4Vs5BrSjI';

  return (
    <section className="bg-white section-padding border-b border-[#E8E2D7]" aria-labelledby="location-heading">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">
          
          {/* ── LEFT: STUDIO ADDRESS & CREDENTIALS (5 Cols) ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            {/* Section Label */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#C7A45D]" />
              <span className="eyebrow text-[#A98260]">
                {isTelugu ? 'స్టూడియో స్థానం' : 'VISIT OUR STUDIO'}
              </span>
            </div>

            {/* Heading */}
            <h2
              id="location-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-medium text-[#252B35] leading-tight mb-4"
              style={{ fontFamily: isTelugu ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTelugu ? 'శ్రీ సానా ఇంటీరియర్స్‌ను కలవండి' : 'Find SRI SANA Interiors'}
            </h2>

            {/* Description */}
            <p className="text-sm sm:text-base text-[#5C5549] leading-relaxed mb-8 font-normal">
              {isTelugu
                ? 'మీ ఇంటీరియర్ డిజైన్ అవసరాలను చర్చించడానికి, విభిన్న అవకాశాలను పరిశీలించడానికి మరియు మీ స్థలాన్ని మా బృందంతో కలిసి ప్లాన్ చేయడానికి మా స్టూడియోను సందర్శించండి.'
                : 'Visit our studio to discuss your interior design requirements, explore possibilities and plan your space with our team.'
              }
            </p>

            {/* Address Card with Location Pin */}
            <div className="bg-[#FAF7F2] border border-[#E8E2D7] p-6 sm:p-7 mb-8 shadow-xs relative rounded-xs">
              <div className="flex items-start gap-4">
                {/* Location Pin Icon */}
                <div className="w-10 h-10 rounded-full bg-[#252B35] text-[#C7A45D] flex items-center justify-center shrink-0 shadow-sm mt-0.5 border border-[#C7A45D]/40">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>

                <div className="flex-1">
                  <span className="text-[0.65rem] uppercase tracking-[0.18em] text-[#A98260] font-semibold block mb-1">
                    Studio Address
                  </span>
                  
                  {/* Complete Business Address */}
                  <h3 className="font-serif text-base sm:text-lg font-bold text-[#252B35] mb-2 leading-snug">
                    SRI SANA MODULAR INTERIOR DESIGNERS
                  </h3>
                  
                  <address className="not-italic text-sm text-[#4A443D] leading-relaxed space-y-0.5 font-normal">
                    <p>Plot Nos. 3611 & 3612,</p>
                    <p>GSR Pride, 1st Floor,</p>
                    <p>Pragathi Nagar,</p>
                    <p className="font-medium text-[#252B35]">Near Bajaj Electronics,</p>
                    <p>Bachupally, Hyderabad,</p>
                    <p>Telangana – 500090, India.</p>
                  </address>
                </div>
              </div>

              {/* Working Hours & Rating Strip */}
              <div className="mt-6 pt-5 border-t border-[#E8E2D7] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[0.62rem] uppercase tracking-wider text-[#786957] block mb-0.5 font-medium">Opening Hours</span>
                  <p className="font-normal text-[#252B35]">{BRAND.workingHours}</p>
                </div>
                <div>
                  <span className="text-[0.62rem] uppercase tracking-wider text-[#786957] block mb-0.5 font-medium">Verified Rating</span>
                  <p className="font-semibold text-[#252B35]">
                    ★ 4.8 / 5.0 <span className="font-normal text-[#786957]">(102 reviews)</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Prominent GET DIRECTIONS Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 sm:px-8 py-3.5 sm:py-4 bg-[#252B35] text-white hover:bg-[#C7A45D] hover:text-[#252B35] transition-all duration-300 text-xs uppercase tracking-[0.16em] font-bold shadow-lg hover:shadow-xl inline-flex items-center justify-center gap-3 group text-center rounded-xs"
              >
                <span>GET DIRECTIONS</span>
                <span className="text-sm group-hover:translate-x-1 transition-transform">→</span>
              </a>

              <a
                href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent('Hello Sri Sana Modular Interior Designers, I would like to schedule a visit to your studio in Pragathi Nagar.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-xs justify-center py-3.5 sm:py-3 px-6 sm:px-8 text-center"
              >
                <span>Schedule Studio Visit</span>
                <span>→</span>
              </a>
            </div>
          </motion.div>

          {/* ── RIGHT: ARCHITECTURAL MAP PREVIEW FRAME (7 Cols) ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="relative border border-[#E8E2D7] bg-[#F5F1E9] p-2 shadow-sm">
              <div className="overflow-hidden aspect-[16/11] sm:aspect-[16/10] bg-[#DED4C5] relative">
                <iframe
                  title="Sri Sana Modular Interior Designers Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3804.8872591605553!2d78.3911189!3d17.5388513!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb8f334a179c3d%3A0xc3c54d7f573f3248!2sSRI%20SANA%20MODULAR%20INTERIOR%20DESIGNERS!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full filter saturate-[0.85] contrast-[1.05]"
                />

                {/* Floating Directions Floating Pill */}
                <div className="absolute top-4 right-4 z-10">
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#06102B]/90 hover:bg-[#06102B] text-white text-[0.68rem] tracking-wider uppercase px-4 py-2 font-semibold flex items-center gap-2 backdrop-blur-xs border border-[#C2A477]/50 shadow-md transition-all"
                  >
                    <span>Open in Maps</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>

              {/* Architectural Map Coordinates Plaque */}
              <div className="pt-3.5 px-3 pb-1 flex flex-wrap items-center justify-between text-[0.65rem] uppercase tracking-[0.16em] text-[#786957]">
                <span>17°32'19.9"N 78°23'37.3"E · Pragathi Nagar, Bachupally</span>
                <span className="text-[#C2A477] font-semibold">Place ID: ChIJ7VSz0XSPyzsRxy4Vs5BrSjI</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
