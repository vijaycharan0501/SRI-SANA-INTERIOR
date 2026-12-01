import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scrolls to the top of the page on route change, or to the anchor hash if present.
 */
export function useScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);
}

/**
 * Returns true when element is in the viewport.
 * Usage: const [ref, inView] = useInView();
 */
import { useState, useRef, useCallback } from 'react';

export function useInView(options = {}) {
  const [inView, setInView] = useState(false);
  const observerRef = useRef(null);

  const ref = useCallback((node) => {
    if (observerRef.current) observerRef.current.disconnect();
    if (!node) return;
    observerRef.current = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observerRef.current.disconnect(); // fire once
      }
    }, { threshold: 0.15, ...options });
    observerRef.current.observe(node);
  }, []);

  return [ref, inView];
}

export { useTranslation } from './useTranslation';
export { usePageSEO } from './usePageSEO';
