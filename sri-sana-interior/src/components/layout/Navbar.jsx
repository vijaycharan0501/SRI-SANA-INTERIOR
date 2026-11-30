import React, { useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@context/AppContext';
import { useTranslation } from '@hooks/useTranslation';
import { BRAND } from '@constants/brand';

const menuVariants = {
  closed: { opacity: 0, x: '100%' },
  open:   { opacity: 1, x: 0, transition: { duration: 0.38, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:   { opacity: 0, x: '100%', transition: { duration: 0.28, ease: [0.55, 0, 1, 0.45] } },
};

const listVariants = {
  open: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } },
};

const itemVariants = {
  closed: { opacity: 0, x: 20 },
  open:   { opacity: 1, x: 0, transition: { duration: 0.3 } },
};

export default function Navbar() {
  const { isMenuOpen, toggleMenu, closeMenu, scrolled } = useApp();
  const { t, language, setLanguage, isTelugu } = useTranslation();
  const isTe = isTelugu || language === 'te';
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleConsultationClick = (e) => {
    if (e) e.preventDefault();
    closeMenu();
    if (pathname === '/' || pathname === '/contact') {
      const el = document.getElementById('book-consultation');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate('/contact#book-consultation');
  };

  useEffect(() => { closeMenu(); }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [isMenuOpen]);

  // Services page renders its own self-contained floating pill navbar
  const isServicesPage = pathname === '/services';
  if (isServicesPage) return null;

  const isLight = !scrolled && pathname === '/';

  // Master homepage navigation items (Exact 6 items requested)
  const navItems = [
    { label: isTe ? 'హోమ్' : 'Home', path: '/', isHash: false },
    { label: isTe ? 'సేవలు' : 'Services', path: '/services', isHash: false },
    { label: isTe ? 'మా ప్రక్రియ' : 'Our Process', path: '#design-journey', isHash: true },
    { label: isTe ? 'సంప్రదించండి' : 'Contact', path: '/contact', isHash: false },
    { label: isTe ? 'ప్రాజెక్టులు' : 'Projects', path: '/projects', isHash: false },
    { label: isTe ? 'సెట్టింగ్‌లు' : 'Settings', path: '/admin', isHash: false },
  ];

  const handleNavClick = (e, item) => {
    closeMenu();
    if (item.isHash) {
      e.preventDefault();
      if (pathname === '/') {
        const el = document.querySelector(item.path);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      navigate('/' + item.path);
    }
  };

  return (
    <>
      {/* ── MAIN HEADER (GLASS MORPHISM ON SCROLL, CRISP SCRIM AT TOP OF HOME) ── */}
      <header
        className={`fixed z-50 transition-all duration-300 ease-in-out ${
          isServicesPage
            ? 'top-4 inset-x-0 flex justify-center px-4 pointer-events-none'
            : `top-0 inset-x-0 ${
                scrolled
                  ? 'bg-[#EDE3D3]/95 backdrop-blur-md border-b border-[#D8CFBF] shadow-[0_4px_25px_rgba(0,0,0,0.06)]'
                  : pathname === '/'
                  ? 'bg-gradient-to-b from-black/85 via-black/45 to-transparent'
                  : 'bg-[#EDE3D3] border-b border-[#D8CFBF]'
              }`
        }`}
      >
        <div
          className={
            isServicesPage
              ? 'pointer-events-auto bg-[#0E0E0E]/90 border border-white/15 backdrop-blur-md rounded-full px-4 sm:px-8 h-[52px] sm:h-[60px] flex items-center justify-between shadow-[0_12px_40px_rgba(0,0,0,0.8)] max-w-4xl w-full'
              : 'container-luxury flex items-center justify-between h-[64px] sm:h-[72px]'
          }
        >

          {/* ── OFFICIAL LOGO EMBLEM & BRAND IDENTITY ── */}
          <Link
            to="/"
            aria-label="SRI SANA Interiors – Designing Dreams"
            className="flex items-center gap-2 sm:gap-3 shrink-0 group py-1"
          >
            {/* Authentic SS Monogram Emblem Badge with aspect ratio preservation */}
            <div
              className={`relative h-9 sm:h-11 w-auto aspect-[1024/659] rounded-md overflow-hidden transition-all duration-300 ${
                isLight || isServicesPage
                  ? 'border border-[#C7A45D]/60 shadow-[0_0_15px_rgba(199,164,93,0.3)] group-hover:shadow-[0_0_20px_rgba(199,164,93,0.5)] bg-[#252B35]'
                  : 'border border-[#A98260]/40 shadow-[0_2px_8px_rgba(37,43,53,0.18)] group-hover:shadow-[0_4px_16px_rgba(37,43,53,0.25)] bg-[#252B35]'
              }`}
            >
              <img
                src={BRAND.logo || '/images/logo/sri-sana-logo.jpg'}
                alt="SRI SANA Interiors — Designing Dreams"
                className="w-full h-full object-contain transform transition-transform duration-300 group-hover:scale-105"
                loading="eager"
              />
            </div>

            {/* Typography & Official Tagline */}
            <div className="flex flex-col leading-none">
              <span
                className={`brand-title text-[1rem] sm:text-[1.16rem] font-bold tracking-tight transition-colors duration-300 ${
                  isLight || isServicesPage ? 'text-white' : 'text-[#252B35]'
                }`}
                style={{
                  fontFamily: "'Playfair Display', serif",
                  textShadow: isLight ? '0 2px 10px rgba(0,0,0,0.9), 0 1px 3px rgba(0,0,0,0.8)' : 'none',
                }}
              >
                SRI SANA
              </span>
              <span
                className={`text-[0.5rem] sm:text-[0.6rem] font-semibold tracking-[0.16em] uppercase transition-colors duration-300 mt-0.5 ${
                  isLight || isServicesPage ? 'text-[#C7A45D]' : 'text-[#A98260]'
                }`}
                style={{
                  textShadow: isLight ? '0 2px 6px rgba(0,0,0,0.9)' : 'none',
                }}
              >
                Interiors · Designing Dreams
              </span>
            </div>
          </Link>

          {/* ── DESKTOP NAV (6 EXACT ITEMS: Home, Services, Our Process, Contact, Projects, Settings) ── */}
          <nav aria-label="Primary navigation" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navItems.map((item) => {
                if (item.isHash) {
                  return (
                    <li key={item.path}>
                      <a
                        href={item.path}
                        onClick={(e) => handleNavClick(e, item)}
                        className={`relative py-1 text-[0.72rem] font-semibold tracking-[0.08em] uppercase group transition-colors duration-300 cursor-pointer ${
                          isLight || isServicesPage
                            ? 'text-white/90 hover:text-[#C7A45D]'
                            : 'text-[#252B35] hover:text-[#C7A45D]'
                        }`}
                        style={{
                          textShadow: isLight ? '0 2px 8px rgba(0,0,0,0.85)' : 'none',
                        }}
                      >
                        <span>{item.label}</span>
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#C7A45D]/70 transition-all duration-300 group-hover:w-full" />
                      </a>
                    </li>
                  );
                }

                return (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      onClick={(e) => handleNavClick(e, item)}
                      className={({ isActive }) =>
                        `relative py-1 text-[0.72rem] font-semibold tracking-[0.08em] uppercase group transition-colors duration-300 ${
                          isActive
                            ? 'text-[#C7A45D]'
                            : isLight || isServicesPage
                            ? 'text-white/90 hover:text-[#C7A45D]'
                            : 'text-[#252B35] hover:text-[#C7A45D]'
                        }`
                      }
                      style={{
                        textShadow: isLight ? '0 2px 8px rgba(0,0,0,0.85)' : 'none',
                      }}
                    >
                      {({ isActive }) => (
                        <>
                          <span>{item.label}</span>
                          {isActive ? (
                            <motion.span
                              layoutId="activeNavIndicator"
                              className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#C7A45D]"
                              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            />
                          ) : (
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#C7A45D]/70 transition-all duration-300 group-hover:w-full" />
                          )}
                        </>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* ── RIGHT ACTIONS & BILINGUAL SELECTOR ── */}
          <div className="hidden lg:flex items-center gap-3.5">
            {/* Language Selector Pill */}
            <div
              className={`flex items-center p-0.5 border text-[0.65rem] uppercase tracking-wider transition-colors duration-300 rounded-full ${
                isLight || isServicesPage ? 'border-white/20 bg-black/40 backdrop-blur-xs' : 'border-[#D8CFBF] bg-[#FAF7F2]'
              }`}
              role="group"
              aria-label="Language Selector"
            >
              <button
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={`px-2.5 py-1 transition-all duration-200 cursor-pointer rounded-full ${
                  language === 'en'
                    ? 'bg-[#C7A45D] text-[#252B35] font-semibold shadow-xs'
                    : isLight || isServicesPage
                    ? 'text-white/70 hover:text-white'
                    : 'text-[#5C5549] hover:text-[#252B35]'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('te')}
                aria-pressed={language === 'te'}
                className={`px-2.5 py-1 transition-all duration-200 cursor-pointer rounded-full ${
                  language === 'te'
                    ? 'bg-[#C7A45D] text-[#252B35] font-semibold shadow-xs'
                    : isLight || isServicesPage
                    ? 'text-white/70 hover:text-white'
                    : 'text-[#5C5549] hover:text-[#252B35]'
                }`}
              >
                తెలుగు
              </button>
            </div>

            {/* Consultation CTA with Modern Heritage Luxury palette */}
            <a
              href="#book-consultation"
              onClick={handleConsultationClick}
              className={`group inline-flex items-center gap-2 text-[0.72rem] font-semibold tracking-[0.1em] uppercase px-5 py-2.5 transition-all duration-300 rounded-xs hover:-translate-y-0.5 cursor-pointer ${
                isServicesPage
                  ? 'bg-[#C7A45D] text-[#252B35] hover:bg-[#A98260] hover:text-white rounded-full shadow-md'
                  : isLight
                  ? 'bg-[#C7A45D] text-[#252B35] hover:bg-[#A98260] hover:text-white shadow-[0_4px_16px_rgba(199,164,93,0.35)] hover:shadow-[0_6px_20px_rgba(199,164,93,0.5)] border border-[#C7A45D]/60'
                  : 'bg-[#252B35] text-white hover:bg-[#C7A45D] hover:text-[#252B35] border border-[#C7A45D]/40 shadow-xs'
              }`}
            >
              <span>{t('nav.bookConsultation')}</span>
              <span className="text-xs text-[#C7A45D] group-hover:text-current group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
          </div>

          {/* ── MOBILE ACTIONS (LANG TOGGLE + HAMBURGER) ── */}
          <div className="flex lg:hidden items-center gap-2">
            {/* Compact Mobile Language Switcher */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'te' : 'en')}
              className={`text-[0.65rem] font-medium tracking-wider px-2.5 py-1 border transition-colors uppercase rounded-full ${
                isLight || isServicesPage ? 'border-white/30 text-white' : 'border-[#0A1C4D] text-[#06102B]'
              }`}
              aria-label={t('nav.toggleLanguage')}
            >
              {language === 'en' ? 'తెలుగు' : 'English'}
            </button>

            {/* Hamburger Button */}
            <button
              onClick={toggleMenu}
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              className={`p-2 transition-colors cursor-pointer ${
                isLight || isServicesPage ? 'text-white hover:text-[#C2A477]' : 'text-[#06102B] hover:text-[#C2A477]'
              }`}
            >
              <span className="sr-only">Menu</span>
              <div className="w-5 h-4 flex flex-col justify-between">
                <span
                  className={`block h-0.5 transition-all duration-300 ${
                    isLight || isServicesPage ? 'bg-white' : 'bg-[#06102B]'
                  } ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}
                />
                <span
                  className={`block h-0.5 transition-all duration-300 ${
                    isLight || isServicesPage ? 'bg-white' : 'bg-[#06102B]'
                  } ${isMenuOpen ? 'opacity-0' : ''}`}
                />
                <span
                  className={`block h-0.5 transition-all duration-300 ${
                    isLight || isServicesPage ? 'bg-white' : 'bg-[#06102B]'
                  } ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}
                />
              </div>
            </button>
          </div>

        </div>
      </header>

      {/* ── MOBILE FULL-SCREEN DRAWER ── */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="exit"
            className="fixed inset-0 z-50 bg-[#03091E] flex flex-col justify-between p-6 sm:p-8 pt-6 lg:hidden overflow-y-auto"
            style={{
              backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(0, 210, 255, 0.15) 0%, rgba(29, 78, 216, 0.12) 40%, transparent 70%)',
            }}
          >
            {/* Top Bar inside drawer: Brand + Close button */}
            <div className="flex items-center justify-between pb-5 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-auto aspect-[1024/659] rounded overflow-hidden border border-[#38BDF8]/40 bg-[#06102B]">
                  <img
                    src={BRAND.logo || '/images/logo/sri-sana-logo.jpg'}
                    alt="SRI SANA Interiors"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="font-serif text-lg font-bold text-white tracking-tight">
                  SRI SANA
                </span>
              </div>

              <button
                onClick={closeMenu}
                aria-label="Close menu"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors text-sm"
              >
                ✕
              </button>
            </div>

            {/* Nav list (6 Exact Items: Home, Services, Our Process, Contact, Projects, Settings) */}
            <motion.nav variants={listVariants} className="my-5">
              <ul className="space-y-4">
                {navItems.map((item) => (
                  <motion.li key={item.path} variants={itemVariants}>
                    {item.isHash ? (
                      <a
                        href={item.path}
                        onClick={(e) => handleNavClick(e, item)}
                        className="flex items-center justify-between font-serif text-xl sm:text-2xl font-light tracking-wide transition-colors py-1 text-[#EDE3D3] hover:text-[#C7A45D]"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        <span>{item.label}</span>
                        <span className="text-[#C7A45D] text-xs">→</span>
                      </a>
                    ) : (
                      <NavLink
                        to={item.path}
                        onClick={(e) => handleNavClick(e, item)}
                        className={({ isActive }) =>
                          `flex items-center justify-between font-serif text-xl sm:text-2xl font-light tracking-wide transition-colors py-1 ${
                            isActive ? 'text-[#C7A45D] font-medium' : 'text-[#EDE3D3] hover:text-[#C7A45D]'
                          }`
                        }
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {({ isActive }) => (
                          <>
                            <span>{item.label}</span>
                            {isActive ? (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C7A45D] shadow-[0_0_8px_#C7A45D]" />
                            ) : (
                              <span className="text-white/30 text-xs">→</span>
                            )}
                          </>
                        )}
                      </NavLink>
                    )}
                  </motion.li>
                ))}
              </ul>
            </motion.nav>

            {/* Mobile Drawer Bottom Info */}
            <div className="border-t border-white/10 pt-5 space-y-4 shrink-0">
              <div className="flex items-center justify-between text-xs text-white/70">
                <div>
                  <p className="font-medium text-white">{BRAND.fullName}</p>
                  <p className="text-[0.65rem] text-[#38BDF8]">{BRAND.locationShort}</p>
                </div>
                <a
                  href={`tel:${BRAND.phone}`}
                  className="px-3 py-1.5 rounded-full border border-[#38BDF8]/40 text-[#38BDF8] text-[0.68rem] font-semibold"
                >
                  Call Studio
                </a>
              </div>

              <a
                href="#book-consultation"
                onClick={handleConsultationClick}
                className="w-full py-3.5 bg-gradient-to-r from-[#1D4ED8] to-[#0284C7] text-white text-xs font-semibold tracking-widest uppercase text-center block rounded-sm shadow-md cursor-pointer"
              >
                {t('nav.bookConsultation')}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
