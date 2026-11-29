import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import InquiryForm from '@components/ui/InquiryForm';
import { SERVICES, ALL_PROJECTS } from '@constants/brand';
import { useApp } from '@context/AppContext';

export default function ServiceDetail() {
  const { id } = useParams();
  const { language } = useApp();
  const isTe = language === 'te';

  const [activeFaq, setActiveFaq] = useState(null);

  const service = SERVICES.find(s => s.id === id);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F0E8] pt-20">
        <div className="text-center p-8 bg-white border border-[#E8E0D6] max-w-md">
          <h2 className="font-serif text-2xl font-bold text-[#242424] mb-3">Service Not Found</h2>
          <p className="text-sm text-[#6B6B6B] mb-6">The requested interior design service does not exist or has been updated.</p>
          <Link to="/services" className="btn-primary text-xs">Back to All Services</Link>
        </div>
      </div>
    );
  }

  // Related projects that showcase this style or category
  const relatedProjects = ALL_PROJECTS.filter(p =>
    p.category.toLowerCase().includes(service.title.toLowerCase().split(' ')[0]) ||
    p.materialsUsed.some(m => service.materials.some(sm => m.toLowerCase().includes(sm.toLowerCase().split(' ')[0])))
  ).slice(0, 2);

  const serviceFaqs = [
    {
      q: `How long does the ${service.title} process typically take?`,
      a: `Typically, the dedicated design planning and curation phase spans ${service.timeline}. On-site execution schedules are synchronized with your overall civil handover dates.`,
    },
    {
      q: 'Do you source materials and handle vendor logistics?',
      a: 'Yes. Sri Sana provides full turnkey delivery. We personally inspect marble slabs at quarries, manage fabrication, coordinate imported hardware, and supervise artisan installation on site.',
    },
    {
      q: 'Can this service be combined with full-home modular joinery?',
      a: 'Absolutely. Over 85% of our clients integrate multiple disciplines (such as Architectural Planning, Custom Lighting, and Stone Surfaces) for seamless aesthetic unity.',
    },
  ];

  return (
    <div className="page-enter pt-20">
      {/* ── HERO BANNER ── */}
      <section className="relative h-[420px] lg:h-[480px] overflow-hidden flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${service.image})` }}
        />
        <div className="absolute inset-0 bg-[#1A1A1A]/72" />
        <div className="relative z-10 container-luxury pb-14">
          <div className="flex items-center gap-2 text-xs text-[#C5A46D] uppercase tracking-widest mb-2">
            <Link to="/services" className="hover:underline">Services</Link>
            <span>/</span>
            <span>{service.title}</span>
          </div>
          <span className="gold-line" />
          <h1
            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold text-white mt-2 max-w-4xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {isTe ? service.titleTelugu : service.title}
          </h1>
          <p className="text-white/80 text-sm sm:text-base max-w-2xl mt-4">
            {service.tagline}
          </p>
        </div>
      </section>

      {/* ── MAIN CONTENT & SPECS ── */}
      <section className="section-padding bg-[#F5F0E8]">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

            {/* Left 7 Columns: Details & Scope */}
            <div className="lg:col-span-7 space-y-10">
              <div>
                <span className="eyebrow">{isTe ? 'అవలోకనం' : 'Architectural Overview'}</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#242424] mt-2 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {isTe ? 'సేవ యొక్క సమగ్ర వివరణ' : 'Crafting Spatial Excellence'}
                </h2>
                <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed mb-4">
                  {isTe ? service.shortDescTelugu : service.shortDesc}
                </p>
                <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed">
                  Every installation is preceded by rigorous 3D modeling and photometric lux simulations to ensure that aesthetics harmonize effortlessly with ergonomics and practical daily maintenance in Hyderabad's climate.
                </p>
              </div>

              {/* Scope of Work */}
              <div className="bg-white p-8 border border-[#E8E0D6]">
                <h3 className="font-serif text-xl font-semibold text-[#242424] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {isTe ? 'కార్యపరిధి & డెలివరీలు' : 'Scope of Work & Technical Deliverables'}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#555555]">
                  {service.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-[#C5A46D] font-bold">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Material Curation Palette */}
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#242424] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {isTe ? 'ఎంచుకున్న మెటీరియల్స్' : 'Signature Material Palette'}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B6B6B] mb-4">
                  We hand-select all raw slabs, veneers and components from vetted global and domestic suppliers.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {service.materials.map((mat, i) => (
                    <div key={i} className="p-4 bg-white border border-[#E8E0D6] text-center">
                      <span className="text-[#C5A46D] text-lg block mb-1">◈</span>
                      <span className="text-xs font-medium text-[#242424] block leading-tight">{mat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs Accordion */}
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#242424] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {isTe ? 'తరచుగా అడిగే ప్రశ్నలు' : 'Frequently Asked Questions'}
                </h3>
                <div className="space-y-3">
                  {serviceFaqs.map((faq, i) => {
                    const isOpen = activeFaq === i;
                    return (
                      <div key={i} className="border border-[#E8E0D6] bg-white">
                        <button
                          onClick={() => setActiveFaq(isOpen ? null : i)}
                          className="w-full p-4 text-left flex items-center justify-between text-xs sm:text-sm font-medium text-[#242424]"
                        >
                          <span>{faq.q}</span>
                          <span className="text-[#C5A46D] font-bold text-base">{isOpen ? '−' : '+'}</span>
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <p className="p-4 pt-0 text-xs text-[#6B6B6B] leading-relaxed border-t border-[#F5F0E8]">
                                {faq.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Inquiry Card */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 bg-[#1A1A1A] text-white p-8 border border-white/10 shadow-2xl">
                <span className="text-[0.65rem] text-[#C5A46D] uppercase tracking-widest block mb-1">
                  {isTe ? 'నేరుగా సంప్రదించండి' : 'Dedicated Consultation'}
                </span>
                <h3 className="font-serif text-2xl font-semibold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Inquire for {service.title}
                </h3>
                <p className="text-xs text-white/70 mb-6">
                  Fill in your property specifications to receive a customized scope analysis and project timeline.
                </p>

                <InquiryForm defaultService={service.title} lightTheme={false} />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── RELATED PROJECTS IF ANY ── */}
      {relatedProjects.length > 0 && (
        <section className="py-16 bg-white border-t border-[#E8E0D6]">
          <div className="container-luxury">
            <h3 className="font-serif text-2xl font-semibold text-[#242424] mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
              Related Showcase Projects
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedProjects.map(proj => (
                <Link key={proj.slug} to={`/projects/${proj.slug}`} className="group block overflow-hidden border border-[#E8E0D6] bg-[#FAF7F2]">
                  <div className="h-60 overflow-hidden">
                    <img src={proj.images[0]} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                    <span className="text-[0.65rem] uppercase tracking-wider text-[#A8894F] block mb-1">{proj.category} · {proj.location}</span>
                    <h4 className="font-serif text-lg font-semibold text-[#242424] group-hover:text-[#C5A46D] transition-colors">{proj.title}</h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
