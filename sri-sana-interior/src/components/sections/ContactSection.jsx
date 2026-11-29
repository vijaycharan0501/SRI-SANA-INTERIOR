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
      className="bg-[#F5F1E9] section-padding border-b border-[#E8E2D7] scroll-mt-20"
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
              <span className="w-8 h-px bg-[#C2A477]" />
              <span className="eyebrow text-[#C2A477]">
                {isTe ? 'సంప్రదింపు బుక్ చేయండి' : 'BOOK YOUR CONSULTATION'}
              </span>
            </div>

            <h2
              id="contact-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#292724] leading-tight mb-5"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTe
                ? 'మీ కలల స్థలాన్ని కలిసి ప్లాన్ చేద్దాం.'
                : "Let's Plan Your Dream Space."
              }
            </h2>

            <p className="text-[0.95rem] text-[#786957] leading-relaxed mb-8 font-normal">
              {isTe
                ? 'ప్రతి అందమైన స్థలం ఒక సంభాషణతో ప్రారంభమవుతుంది. శ్రీ సానా ఇంటీరియర్స్‌తో సంప్రదింపు బుక్ చేసుకోండి మరియు మీ ఆలోచనలు, ప్రాధాన్యతలు మరియు ప్రాజెక్ట్ అవసరాలను మా బృందంతో పంచుకోండి.'
                : 'Every beautiful space begins with a conversation. Book a consultation with SRI SANA Interiors and share your ideas, preferences and project requirements with our team.'
              }
            </p>

            {/* Structured Studio Contact Card */}
            <div className="border-t border-[#E8E2D7] pt-8 space-y-6 text-sm text-[#292724]">
              <div>
                <span className="text-[0.65rem] uppercase tracking-[0.16em] text-[#C2A477] font-semibold block mb-1">
                  Atelier & Studio
                </span>
                <p className="text-xs text-[#786957] leading-relaxed">
                  {BRAND.plotNumbers}, {BRAND.building},<br />
                  {BRAND.colony}, {BRAND.landmark},<br />
                  {BRAND.locality}, {BRAND.state} – {BRAND.pincode}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#E8E2D7]">
                <div>
                  <span className="text-[0.65rem] uppercase tracking-[0.16em] text-[#C2A477] font-semibold block mb-1">
                    Direct Enquiries
                  </span>
                  <a href={`tel:${BRAND.phone}`} className="text-xs text-[#292724] hover:text-[#C2A477] transition-colors font-medium">
                    {BRAND.phone}
                  </a>
                </div>

                <div>
                  <span className="text-[0.65rem] uppercase tracking-[0.16em] text-[#C2A477] font-semibold block mb-1">
                    Electronic Mail
                  </span>
                  <a href={`mailto:${BRAND.email}`} className="text-xs text-[#292724] hover:text-[#C2A477] transition-colors font-medium">
                    {BRAND.email}
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E8E2D7]">
                <span className="text-[0.65rem] uppercase tracking-[0.16em] text-[#786957] block mb-1">
                  Studio Schedule
                </span>
                <p className="text-xs text-[#292724] font-normal">{BRAND.workingHours}</p>
              </div>
            </div>

            {/* Instant WhatsApp Priority Link */}
            <div className="mt-8 pt-6 border-t border-[#E8E2D7]">
              <a
                href={getWhatsAppUrl('Hello Sri Sana Modular Interior Designers, I would like to schedule a private consultation.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-xs tracking-wider uppercase font-medium text-[#292724] hover:text-[#C2A477] transition-colors group"
              >
                <span className="w-8 h-8 rounded-full border border-[#C2A477] text-[#C2A477] flex items-center justify-center text-sm group-hover:bg-[#C2A477] group-hover:text-white transition-colors">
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
            className="lg:col-span-7 bg-white p-8 sm:p-12 border border-[#E8E2D7]"
          >
            <div className="border-b border-[#E8E2D7] pb-6 mb-8">
              <span className="text-[0.65rem] tracking-[0.2em] uppercase text-[#C2A477] font-semibold block mb-1">
                Consultation Booking
              </span>
              <h3
                className="font-serif text-2xl font-medium text-[#292724]"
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
