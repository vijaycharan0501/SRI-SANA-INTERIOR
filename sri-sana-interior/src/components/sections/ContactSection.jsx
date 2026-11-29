import React from 'react';
import { motion } from 'framer-motion';
import InquiryForm from '@components/ui/InquiryForm';
import { BRAND, getWhatsAppUrl } from '@constants/brand';
import { useApp } from '@context/AppContext';

export default function ContactSection() {
  const { language } = useApp();
  const isTe = language === 'te';

  return (
    <section
      id="book-consultation"
      className="bg-[#252B35] text-white section-padding border-b border-black/40 scroll-mt-20"
      aria-labelledby="contact-heading"
    >
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-20 items-start">

          {/* ── LEFT: CONSULTATION PROPOSITION & CREDENTIALS ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#C7A45D]" />
              <span className="text-[0.68rem] tracking-[0.2em] uppercase font-semibold text-[#C7A45D]">
                {isTe ? 'ప్రాజెక్ట్ ప్రారంభించండి' : 'START YOUR INTERIOR PROJECT'}
              </span>
            </div>

            <h2
              id="contact-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-white leading-tight mb-5"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTe
                ? 'మీ కలల ఇంటీరియర్ ప్రాజెక్ట్ ప్రారంభించండి.'
                : 'Start Your Interior Project With SRI SANA.'
              }
            </h2>

            <p className="text-[0.95rem] text-[#EDE3D3]/85 leading-relaxed mb-8 font-normal">
              {isTe
                ? 'మీ ప్రాజెక్ట్ అవసరాలు, స్థల లేఅవుట్ మరియు డిజైన్ ప్రాధాన్యతలను చర్చించడానికి మా డిజైన్ బృందాన్ని సంప్రదించండి. ప్రాథమిక చర్చ తర్వాత, మీరు ముందుకు సాగాలనుకున్నప్పుడు సైట్ విజిట్ మరియు 3D డిజైన్ ప్రపోజల్ ఏర్పాటు చేయబడుతుంది.'
                : 'Connect with our design team to discuss your project requirements, space layout, and aesthetic preferences. Following our initial discussion, we arrange an on-site property inspection and 3D design proposal when you are ready to proceed.'
              }
            </p>

            {/* Structured Studio Contact Card */}
            <div className="border-t border-white/10 pt-8 space-y-6 text-sm text-white">
              <div>
                <span className="text-[0.65rem] uppercase tracking-[0.16em] text-[#C7A45D] font-semibold block mb-1">
                  Atelier & Studio
                </span>
                <p className="text-xs text-[#EDE3D3]/75 leading-relaxed">
                  {BRAND.plotNumbers}, {BRAND.building},<br />
                  {BRAND.colony}, {BRAND.landmark},<br />
                  {BRAND.locality}, {BRAND.state} – {BRAND.pincode}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-white/10">
                <div>
                  <span className="text-[0.65rem] uppercase tracking-[0.16em] text-[#C7A45D] font-semibold block mb-1">
                    Direct Enquiries
                  </span>
                  <a href={`tel:${BRAND.phone}`} className="text-xs text-white hover:text-[#C7A45D] transition-colors font-medium">
                    {BRAND.phone}
                  </a>
                </div>

                <div>
                  <span className="text-[0.65rem] uppercase tracking-[0.16em] text-[#C7A45D] font-semibold block mb-1">
                    Electronic Mail
                  </span>
                  <a href={`mailto:${BRAND.email}`} className="text-xs text-white hover:text-[#C7A45D] transition-colors font-medium">
                    {BRAND.email}
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <span className="text-[0.65rem] uppercase tracking-[0.16em] text-[#C7A45D] block mb-1 font-semibold">
                  Studio Schedule
                </span>
                <p className="text-xs text-[#EDE3D3]/80 font-normal">{BRAND.workingHours}</p>
              </div>
            </div>

            {/* Instant WhatsApp Priority Link */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <a
                href={getWhatsAppUrl('Hello Sri Sana Modular Interior Designers, I would like to schedule a private consultation.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-xs tracking-wider uppercase font-medium text-white hover:text-[#C7A45D] transition-colors group"
              >
                <span className="w-8 h-8 rounded-full border border-[#C7A45D] text-[#C7A45D] flex items-center justify-center text-sm group-hover:bg-[#C7A45D] group-hover:text-[#252B35] transition-colors">
                  💬
                </span>
                <span>Direct WhatsApp Consultation Routing</span>
                <span>→</span>
              </a>
            </div>
          </motion.div>

          {/* ── RIGHT: REFINED ARCHITECTURAL INQUIRY CANVAS ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7 bg-[#FAF7F2] p-8 sm:p-12 border border-[#C7A45D]/40 shadow-2xl rounded-xs text-[#252B35]"
          >
            <div className="border-b border-[#E8E2D7] pb-6 mb-8">
              <span className="text-[0.65rem] tracking-[0.2em] uppercase text-[#A98260] font-semibold block mb-1">
                Consultation Booking
              </span>
              <h3
                className="font-serif text-2xl font-medium text-[#252B35]"
                style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
              >
                {isTe ? 'డిజైన్ సంప్రదింపు బుక్ చేసుకోండి' : 'Schedule Your Design Consultation'}
              </h3>
            </div>

            <InquiryForm lightTheme={true} />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
