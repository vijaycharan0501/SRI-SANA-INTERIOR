import React from 'react';
import { motion } from 'framer-motion';
import InquiryForm from '@components/ui/InquiryForm';
import { BRAND, getWhatsAppUrl, PLACEHOLDER_IMAGES } from '@constants/brand';
import { useApp } from '@context/AppContext';

export default function Contact() {
  const { language } = useApp();
  const isTe = language === 'te';

  return (
    <div className="page-enter pt-20">
      {/* ── HERO BANNER ── */}
      <section className="relative h-[320px] sm:h-[380px] lg:h-[440px] overflow-hidden flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(/images/projects/commercial/sri-sana-design-studio-consultation.jpg)` }}
        />
        <div className="absolute inset-0 bg-[#06102B]/85 backdrop-blur-[2px]" />
        <div className="relative z-10 container-luxury pb-10 sm:pb-14">
          <p className="eyebrow mb-1 text-[#C2A477]">{isTe ? 'సంప్రదింపు మరియు స్టూడియో' : 'Direct Studio Communication'}</p>
          <span className="w-12 h-0.5 bg-[#C2A477] block mb-3" />
          <h1
            className="font-serif text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-semibold text-white mt-2 leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {isTe ? 'స్టూడియోను సంప్రదించండి' : 'Connect With Our Design Leads'}
          </h1>
          <p className="text-white/70 text-xs sm:text-sm md:text-base max-w-2xl mt-3 sm:mt-4 leading-relaxed">
            {isTe
              ? 'ప్రగతి నగర్, నిజాంపేట, హైదరాబాద్‌లోని మా స్టూడియోను సందర్శించండి లేదా నేరుగా ఆన్‌లైన్‌లో సంప్రదించండి.'
              : 'Schedule an in-person design consultation at our studio or book a site discovery meeting for your upcoming interior.'}
          </p>
        </div>
      </section>

      {/* ── MAIN CONTACT SECTION ── */}
      <section className="section-padding bg-[#F5F0E8]">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

            {/* Left 5 Cols: Studio Information & Direct Channels */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="eyebrow">{isTe ? 'మా చిరునామా' : 'Studio Details'}</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#242424] mt-2 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {BRAND.name}
                </h2>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
                  We welcome homeowners, villa developers, and corporate project heads to our studio to inspect marble slabs, wood veneer samples, and custom architectural joinery mockups.
                </p>
              </div>

              {/* Direct Info Cards */}
              <div className="space-y-4">
                {/* Verified Business Address */}
                <div className="bg-white p-6 border border-[#E8E0D6] flex items-start gap-4 shadow-2xs">
                  <span className="text-[#C5A46D] text-xl shrink-0 pt-0.5">📍</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#242424]">
                        {isTe ? 'ధృవీకరించబడిన స్టూడియో చిరునామా' : 'Studio Location & Address'}
                      </h4>
                      <span className="text-[0.65rem] px-2 py-0.5 bg-[#FAF7F2] border border-[#C5A46D]/40 text-[#A8894F] font-semibold">
                        {isTe ? 'గూగుల్ 4.8★' : 'Google 4.8★'}
                      </span>
                    </div>
                    <p className="text-xs text-[#444444] leading-relaxed font-medium">
                      {BRAND.plotNumbers}, {BRAND.building},
                    </p>
                    <p className="text-xs text-[#555555] leading-relaxed">
                      {BRAND.colony}, <span className="text-[#C5A46D] font-medium">{BRAND.landmark}</span>,
                    </p>
                    <p className="text-xs text-[#555555] leading-relaxed">
                      {BRAND.locality}, {BRAND.state} – {BRAND.pincode}, {BRAND.country}.
                    </p>

                    {/* Get Directions Button */}
                    <div className="pt-3">
                      <a
                        href={BRAND.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C5A46D] hover:text-[#A8894F] transition-colors"
                      >
                        <span>{isTe ? 'గూగుల్ మ్యాప్స్‌లో దారి చూడండి' : 'Get Directions on Google Maps'}</span>
                        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                        </svg>
                        <span className="text-xs">↗</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Studio Hours */}
                <div className="bg-white p-6 border border-[#E8E0D6] flex items-start gap-4 shadow-2xs">
                  <span className="text-[#C5A46D] text-xl shrink-0">⏱</span>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#242424] mb-1">
                      {isTe ? 'పని వేళలు' : 'Studio Hours'}
                    </h4>
                    <p className="text-xs text-[#555555] leading-relaxed">{BRAND.workingHours}</p>
                  </div>
                </div>

                {/* Direct Email & Verified Contact */}
                <div className="bg-white p-6 border border-[#E8E0D6] flex items-start gap-4 shadow-2xs">
                  <span className="text-[#C5A46D] text-xl shrink-0">✉️</span>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#242424] mb-1">
                      {isTe ? 'ఇమెయిల్ & సంప్రదింపు' : 'Direct Email & Inquiries'}
                    </h4>
                    <p className="text-xs text-[#555555]">
                      <a href={`mailto:${BRAND.email}`} className="text-[#C5A46D] hover:underline block">{BRAND.email}</a>
                      {BRAND.showConfirmedPhone ? (
                        <a href={`tel:${BRAND.phone}`} className="text-[#242424] hover:underline font-medium block mt-1">{BRAND.phone}</a>
                      ) : (
                        <span className="text-xs text-[#777777] block mt-1">
                          {isTe ? 'సంప్రదింపుల కోసం వాట్సాప్ లేదా ఆన్‌లైన్ ఫారమ్ ఉపయోగించండి' : 'Direct consultations available via WhatsApp or Online Form'}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {/* Instant WhatsApp Action Card */}
              <div className="p-6 bg-[#242424] text-white border border-white/10 shadow-lg">
                <span className="text-[0.65rem] uppercase tracking-widest text-[#25D366] font-semibold block mb-1">
                  Instant Messaging Channel
                </span>
                <h4 className="font-serif text-lg font-semibold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Chat with Our Architects on WhatsApp
                </h4>
                <p className="text-xs text-white/70 mb-5 leading-relaxed">
                  Send property floor plans or location pins directly to our business WhatsApp for quick preliminary estimates.
                </p>
                <a
                  href={getWhatsAppUrl('Hi Sri Sana, I want to book a consultation for my upcoming interior in Hyderabad.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full bg-[#25D366] text-white text-xs font-medium tracking-wider uppercase py-3 hover:bg-[#1EBE5D] transition-colors"
                >
                  Open WhatsApp Chat
                </a>
              </div>
            </div>

            {/* Right 7 Cols: Detailed Consultation Inquiry Form */}
            <div id="book-consultation" className="lg:col-span-7 bg-white p-8 sm:p-12 border border-[#E8E0D6] shadow-sm scroll-mt-24">
              <div className="mb-8">
                <span className="text-[0.68rem] text-[#C5A46D] uppercase tracking-widest block mb-1 font-semibold">
                  {isTe ? 'ప్రాజెక్ట్ అభ్యర్థన' : 'Consultation Form'}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#242424]" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {isTe ? 'మీ ప్రాజెక్ట్ సంప్రదింపును బుక్ చేయండి' : 'Request Your Initial Consultation'}
                </h3>
                <p className="text-xs text-[#6B6B6B] mt-2 leading-relaxed">
                  Provide your project dimensions, service preference, and timeline. Our principal designer will follow up within 24 hours.
                </p>
              </div>

              <InquiryForm lightTheme={true} />
            </div>

          </div>
        </div>
      </section>

      {/* ── MAP & PRAGATHI NAGAR LOCATION HIGHLIGHT ── */}
      <section className="bg-white border-t border-[#E8E0D6] py-16">
        <div className="container-luxury">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <span className="eyebrow">{isTe ? 'మా స్టూడియో లొకేషన్' : 'Find Us in Hyderabad'}</span>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#242424] mt-2 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                {isTe ? 'గూగుల్ మ్యాప్స్ లొకేషన్ & డైరెక్షన్స్' : 'GSR Pride, Pragathi Nagar — Google Maps'}
              </h3>
              <p className="text-xs sm:text-sm text-[#6B6B6B]">
                {BRAND.location}
              </p>
            </div>

            {/* Direct Google Maps Navigation Button */}
            <a
              href={BRAND.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary self-start md:self-auto shrink-0 text-xs py-3 px-6"
            >
              <svg className="w-4 h-4 fill-current mr-1" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              {isTe ? 'గూగుల్ మ్యాప్స్‌లో దారి పొందండి' : 'Get Directions on Google Maps'} ↗
            </a>
          </div>

          {/* Responsive Interactive Google Maps Embed with Verified Coordinates */}
          <div className="w-full h-80 sm:h-96 md:h-[420px] border border-[#E8E0D6] overflow-hidden shadow-sm relative">
            <iframe
              title="SRI SANA MODULAR INTERIOR DESIGNERS Location"
              src={`https://maps.google.com/maps?q=${BRAND.coordinates.latitude},${BRAND.coordinates.longitude}&z=16&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Business Listing Badge */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#6B6B6B] border-t border-[#E8E0D6] pt-4">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[#242424]">Google Listing:</span>
              <span className="text-[#C5A46D] font-bold">★ {BRAND.googleRating.ratingValue} / 5.0</span>
              <span>•</span>
              <span>{BRAND.googleRating.reviewCount} Verified Reviews</span>
            </div>
            <div className="flex items-center gap-2">
              <span>Coordinates:</span>
              <code className="text-[#242424] bg-[#FAF7F2] px-2 py-0.5 border border-[#E8E0D6]">
                {BRAND.coordinates.latitude}, {BRAND.coordinates.longitude}
              </code>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
