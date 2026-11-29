import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const STORAGE_KEY = 'sri_sana_interior_lang';

export function AppProvider({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Initialize language from localStorage with English as default
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'te' ? 'te' : 'en';
    } catch {
      return 'en';
    }
  });

  // Track window scroll for sticky navbar styling
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile navigation menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  // Sync language with HTML document attributes & localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore localStorage exceptions in restricted iframe/browser modes
    }
    document.documentElement.lang = language;
    if (language === 'te') {
      document.documentElement.classList.add('lang-te');
    } else {
      document.documentElement.classList.remove('lang-te');
    }
  }, [language]);

  const toggleMenu = () => setIsMenuOpen(prev => !prev);
  const closeMenu  = () => setIsMenuOpen(false);

  const setLanguage = (lang) => {
    if (lang === 'te' || lang === 'en') {
      setLanguageState(lang);
    }
  };

  const toggleLang = () => {
    setLanguageState(prev => (prev === 'en' ? 'te' : 'en'));
  };

  return (
    <AppContext.Provider value={{
      isMenuOpen,
      toggleMenu,
      closeMenu,
      scrolled,
      language,
      setLanguage,
      toggleLang,
      isTelugu: language === 'te',
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
