import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable parallax/fade image component.
 * Renders a full-cover background image with optional overlay gradient.
 */
export default function HeroImage({
  src,
  alt = '',
  overlay = true,
  overlayStrength = 0.5,
  children,
  className = '',
  minHeight = '100vh',
}) {
  return (
    <div
      className={`relative overflow-hidden flex items-end ${className}`}
      style={{ minHeight }}
      role="img"
      aria-label={alt}
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${src})` }}
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      />

      {overlay && (
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, rgba(36,36,36,${overlayStrength + 0.2}) 0%, rgba(36,36,36,${overlayStrength * 0.3}) 60%, transparent 100%)`,
          }}
        />
      )}

      {children && (
        <div className="relative z-10 w-full">{children}</div>
      )}
    </div>
  );
}
