import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getWhatsAppUrl, BRAND } from '@constants/brand';
import { useTranslation } from '@hooks/useTranslation';

export default function FloatingWhatsApp() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const defaultMsg = t('whatsapp.defaultPrefill');

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end pointer-events-none">
      {/* Popover Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="pointer-events-auto mb-3 w-[calc(100vw-2.5rem)] max-w-xs sm:w-80 bg-white border border-[#E8E0D6] shadow-[0_16px_40px_rgba(36,36,36,0.16)] p-4 sm:p-5 text-left rounded-xs"
          >
            <div className="flex items-center justify-between border-b border-[#E8E0D6] pb-3 mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <div>
                  <h4 className="font-serif text-sm font-semibold text-[#242424] leading-tight">
                    {BRAND.name}
                  </h4>
                  <p className="text-[0.65rem] text-[#A8894F] tracking-widest uppercase">
                    {t('whatsapp.onlineConsultation')}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-[#6B6B6B] hover:text-[#242424] text-xs p-1"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-[#6B6B6B] leading-relaxed mb-4">
              {t('whatsapp.cardMessage')}
            </p>

            <a
              href={getWhatsAppUrl(defaultMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white text-xs font-medium tracking-wider uppercase py-2.5 px-4 hover:bg-[#1EBE5D] transition-colors duration-200"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12.031 2C6.495 2 2 6.495 2 12.031c0 1.905.534 3.687 1.464 5.212L2 22l4.908-1.428a10.007 10.007 0 0 0 5.123 1.46c5.536 0 10.031-4.495 10.031-10.031S17.567 2 12.031 2zm0 18.256c-1.636 0-3.178-.458-4.507-1.258l-.323-.194-2.915.849.866-2.84-.212-.338a8.219 8.219 0 0 1-1.261-4.444c0-4.567 3.715-8.282 8.282-8.282 4.568 0 8.282 3.715 8.282 8.282 0 4.568-3.714 8.282-8.282 8.282zm4.542-6.192c-.249-.125-1.474-.727-1.703-.81-.228-.083-.395-.125-.561.125-.166.25-.644.81-.789.977-.145.166-.29.187-.539.062-.25-.125-1.054-.388-2.008-1.239-.742-.662-1.243-1.48-1.389-1.729-.145-.25-.015-.385.109-.509.112-.112.25-.29.374-.436.125-.145.166-.25.25-.415.083-.166.042-.312-.021-.436-.062-.125-.561-1.352-.769-1.851-.202-.486-.407-.42-.561-.428l-.478-.008c-.166 0-.436.062-.664.312-.229.25-.873.853-.873 2.08s.894 2.413 1.019 2.58c.125.166 1.758 2.684 4.259 3.764.595.257 1.06.411 1.423.526.598.19 1.142.163 1.572.099.48-.072 1.474-.602 1.682-1.184.208-.582.208-1.081.145-1.184-.062-.104-.228-.166-.477-.291z" />
              </svg>
              {t('whatsapp.chatButton')}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="pointer-events-auto flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_8px_25px_rgba(37,211,102,0.45)] hover:bg-[#1EBE5D] transition-colors focus:outline-none"
        aria-label="Contact via WhatsApp"
        title="Chat with Sri Sana on WhatsApp"
      >
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
          <path d="M12.031 2C6.495 2 2 6.495 2 12.031c0 1.905.534 3.687 1.464 5.212L2 22l4.908-1.428a10.007 10.007 0 0 0 5.123 1.46c5.536 0 10.031-4.495 10.031-10.031S17.567 2 12.031 2zm0 18.256c-1.636 0-3.178-.458-4.507-1.258l-.323-.194-2.915.849.866-2.84-.212-.338a8.219 8.219 0 0 1-1.261-4.444c0-4.567 3.715-8.282 8.282-8.282 4.568 0 8.282 3.715 8.282 8.282 0 4.568-3.714 8.282-8.282 8.282zm4.542-6.192c-.249-.125-1.474-.727-1.703-.81-.228-.083-.395-.125-.561.125-.166.25-.644.81-.789.977-.145.166-.29.187-.539.062-.25-.125-1.054-.388-2.008-1.239-.742-.662-1.243-1.48-1.389-1.729-.145-.25-.015-.385.109-.509.112-.112.25-.29.374-.436.125-.145.166-.25.25-.415.083-.166.042-.312-.021-.436-.062-.125-.561-1.352-.769-1.851-.202-.486-.407-.42-.561-.428l-.478-.008c-.166 0-.436.062-.664.312-.229.25-.873.853-.873 2.08s.894 2.413 1.019 2.58c.125.166 1.758 2.684 4.259 3.764.595.257 1.06.411 1.423.526.598.19 1.142.163 1.572.099.48-.072 1.474-.602 1.682-1.184.208-.582.208-1.081.145-1.184-.062-.104-.228-.166-.477-.291z" />
        </svg>
      </motion.button>
    </div>
  );
}
