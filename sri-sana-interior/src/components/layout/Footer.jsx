import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BRAND, SERVICES, getWhatsAppUrl } from '@constants/brand';
import { useTranslation } from '@hooks/useTranslation';

export default function Footer() {
  const year = new Date().getFullYear();
  const { t, isTelugu } = useTranslation();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleConsultationClick = (e) => {
    if (e) e.preventDefault();
    if (pathname === '/' || pathname === '/contact') {
      const el = document.getElementById('book-consultation');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate('/contact#book-consultation');
  };

  const navLinks = [
    { label: t('nav.home'),         path: '/' },
    { label: t('nav.about'),        path: '/about' },
    { label: t('nav.services'),     path: '/services' },
    { label: t('nav.projects'),     path: '/projects' },
    { label: t('nav.process'),      path: '/process' },
    { label: t('nav.testimonials'), path: '/testimonials' },
    { label: t('nav.blog'),         path: '/blog' },
    { label: t('nav.contact'),      path: '/contact' },
  ];

  return (
    <footer className="bg-[#06102B] text-[#F5F1E9] border-t border-[#0A1C4D]">
      {/* ── TOP CONSULTATION BANNER ── */}
      <div className="border-b border-[#0A1C4D] py-12 bg-[#03091E]">
        <div className="container-luxury flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-[0.68rem] text-[#38BDF8] tracking-[0.24em] uppercase block mb-2 font-semibold">
              {t('footer.readySubtitle')}
            </span>
            <h3
              className="text-2xl sm:text-3xl lg:text-4xl font-medium text-[#F5F1E9] leading-snug"
              style={{ fontFamily: isTelugu ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {t('footer.readyTitle')}
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 shrink-0 w-full sm:w-auto">
            <a
              href="#book-consultation"
              onClick={handleConsultationClick}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#1D4ED8] to-[#0284C7] hover:from-[#1E40AF] hover:to-[#0369A1] text-white text-xs font-semibold tracking-wider uppercase px-6 py-3.5 rounded-sm shadow-[0_4px_16px_rgba(29,78,216,0.35)] transition-all text-center cursor-pointer"
            >
              <span>{t('nav.bookConsultation')}</span>
              <span>→</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-[#38BDF8]/40 text-[#F5F1E9] text-xs font-medium tracking-wider uppercase px-6 py-3.5 hover:bg-[#38BDF8]/10 hover:border-[#38BDF8] transition-all rounded-sm text-center"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* ── 4-COLUMN ARCHITECTURAL FOOTER ── */}
      <div className="container-luxury py-18">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 xl:gap-16">

          {/* Column 1: Brand Atelier Information (4 Cols) */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex flex-col leading-none mb-6 group">
              {/* Official SRI SANA Interiors Logo Image */}
              <div className="h-16 sm:h-20 w-auto aspect-[1024/659] rounded-lg overflow-hidden border border-[#38BDF8]/30 shadow-[0_4px_25px_rgba(0,210,255,0.18)] bg-[#06102B] mb-4 self-start">
                <img
                  src={BRAND.logo || '/images/logo/sri-sana-logo.jpg'}
                  alt="SRI SANA Interiors — Designing Dreams"
                  className="w-full h-full object-contain transform transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <span className="brand-title font-bold text-2xl tracking-tight text-[#F5F1E9] group-hover:text-[#38BDF8] transition-colors">
                SRI SANA Interiors
              </span>
              <span className="text-[0.62rem] font-medium tracking-[0.24em] uppercase text-[#38BDF8] mt-1">
                {BRAND.tagline}
              </span>
            </Link>
            <p className="text-xs text-[#DED4C5]/80 leading-relaxed mb-6 font-light max-w-sm">
              {t('footer.tagline')}
            </p>
            <div className="text-xs text-[#DED4C5]/70 space-y-2 font-light border-t border-[#0A1C4D] pt-6">
              <p className="flex items-start gap-2">
                <span className="text-[#38BDF8]">📍</span>
                <span>{BRAND.plotNumbers}, {BRAND.building}, {BRAND.colony}, {BRAND.locality}</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#38BDF8]">⏱</span>
                <span>{BRAND.workingHours}</span>
              </p>
            </div>
          </div>

          {/* Column 2: Navigation Links (2.5 Cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-[0.68rem] font-semibold tracking-[0.22em] uppercase text-[#C2A477] mb-6">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-3">
              {navLinks.map(link => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-xs text-[#DED4C5]/70 hover:text-[#C2A477] transition-colors duration-200 block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Design Disciplines (3 Cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-[0.68rem] font-semibold tracking-[0.22em] uppercase text-[#C2A477] mb-6">
              {t('footer.services')}
            </h4>
            <ul className="space-y-3">
              {SERVICES.map(svc => (
                <li key={svc.id}>
                  <Link
                    to={svc.path}
                    className="text-xs text-[#DED4C5]/70 hover:text-[#C2A477] transition-colors duration-200 block"
                  >
                    {isTelugu ? svc.titleTelugu : svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Atelier Enquiries (2.5 Cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-[0.68rem] font-semibold tracking-[0.22em] uppercase text-[#C2A477] mb-6">
              {t('footer.contactStudio')}
            </h4>
            <div className="space-y-4 text-xs text-[#DED4C5]/80 font-light">
              <div>
                <span className="block text-[0.62rem] uppercase tracking-wider text-[#786957] mb-0.5">{t('common.email')}</span>
                <a href={`mailto:${BRAND.email}`} className="text-[#F5F1E9] hover:text-[#C2A477] transition-colors font-normal">
                  {BRAND.email}
                </a>
              </div>
              <div>
                <span className="block text-[0.62rem] uppercase tracking-wider text-[#786957] mb-0.5">{t('common.phone')}</span>
                <a href={`tel:${BRAND.phone}`} className="text-[#F5F1E9] hover:text-[#C2A477] transition-colors font-normal">
                  {BRAND.phone}
                </a>
              </div>
              <div className="pt-2">
                <a
                  href={BRAND.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#C2A477] hover:underline"
                >
                  <span>{isTelugu ? 'గూగుల్ మ్యాప్స్ డైరెక్షన్స్' : 'Google Maps Directions'}</span>
                  <span>↗</span>
                </a>
              </div>

              {/* Social Channels */}
              <div className="pt-3 border-t border-[#3A3631]">
                <div className="flex gap-4 text-xs">
                  <a href={BRAND.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#C2A477] transition-colors">Instagram</a>
                  <span className="text-[#3A3631]">·</span>
                  <a href={BRAND.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-[#C2A477] transition-colors">Facebook</a>
                  <span className="text-[#3A3631]">·</span>
                  <a href={BRAND.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#C2A477] transition-colors">LinkedIn</a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── BOTTOM SUB-FOOTER ── */}
      <div className="border-t border-[#3A3631] py-6 bg-[#201E1C]">
        <div className="container-luxury flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#786957]">
          <p>© {year} {BRAND.name}. {t('footer.allRights')}</p>
          <div className="flex items-center gap-4 text-[0.68rem] tracking-wider uppercase">
            <span>Hyderabad, Telangana</span>
            <span className="text-[#3A3631]">·</span>
            <span>English & తెలుగు</span>
            <span className="text-[#3A3631]">·</span>
            <Link to="/admin" className="text-[#786957] hover:text-[#C2A477] transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
