import { useApp } from '@context/AppContext';
import { TRANSLATIONS } from '@constants/translations';

/**
 * Reusable translation hook for Sri Sana Modular Interior.
 * Provides nested key translation `t('section.key')`, current language,
 * and language toggle functions.
 */
export function useTranslation() {
  const { language, setLanguage, toggleLang } = useApp();

  const isTelugu = language === 'te';

  /**
   * Translates a dot-notated key string, e.g. 'nav.home' or 'contact.form.submitButton'.
   * Gracefully falls back to English, and then to optional fallback string or key.
   */
  const t = (keyPath, fallback = '') => {
    if (!keyPath) return fallback;

    const keys = keyPath.split('.');

    // Try selected language
    let result = TRANSLATIONS[language];
    for (const k of keys) {
      if (result && typeof result === 'object' && k in result) {
        result = result[k];
      } else {
        result = undefined;
        break;
      }
    }

    if (typeof result === 'string') {
      return result;
    }

    // Fallback to English if Telugu key missing
    if (language !== 'en') {
      let enResult = TRANSLATIONS.en;
      for (const k of keys) {
        if (enResult && typeof enResult === 'object' && k in enResult) {
          enResult = enResult[k];
        } else {
          enResult = undefined;
          break;
        }
      }
      if (typeof enResult === 'string') {
        return enResult;
      }
    }

    return fallback || keyPath;
  };

  return {
    t,
    language,
    isTelugu,
    setLanguage,
    toggleLang,
  };
}
