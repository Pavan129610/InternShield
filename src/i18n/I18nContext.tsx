import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Language } from '../types/domain';
export type { Language };
import { HI_TRANSLATIONS } from './translations';

interface TranslationStrings {
  brandName: string;
  navHowItWorks: string;
  navCoverage: string;
  navInstitutions: string;
  navSecurity: string;
  navSignIn: string;
  navOpenWorkspace: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  advisoryNotice: string;
  languageLabel: string;
}

const DICTIONARY: Record<Language, TranslationStrings> = {
  en: {
    brandName: 'InternShield',
    navHowItWorks: 'How It Works',
    navCoverage: 'Coverage',
    navInstitutions: 'For Institutions',
    navSecurity: 'Security',
    navSignIn: 'Sign In',
    navOpenWorkspace: 'Open Workspace',
    heroHeadline: 'Your next opportunity should be a real one.',
    heroSubheadline:
      'Verify internships, job offers and lending apps before you share your information, pay a fee or take the next step.',
    heroPrimaryCta: 'Verify an opportunity',
    heroSecondaryCta: 'Explore how it works',
    advisoryNotice:
      'InternShield verdicts are advisory risk assessments based on observable evidence, not legal findings.',
    languageLabel: 'English',
  },
  hi: {
    brandName: 'InternShield',
    navHowItWorks: 'यह कैसे काम करता है',
    navCoverage: 'जांच का दायरा',
    navInstitutions: 'संस्थानों के लिए',
    navSecurity: 'सुरक्षा',
    navSignIn: 'साइन इन',
    navOpenWorkspace: 'वर्कस्पेस खोलें',
    heroHeadline: 'आपका अगला अवसर वास्तविक होना चाहिए।',
    heroSubheadline:
      'अपनी जानकारी साझा करने, शुल्क देने या अगला कदम उठाने से पहले इंटर्नशिप, जॉब ऑफर और लोन ऐप की जांच करें।',
    heroPrimaryCta: 'अवसर की जांच करें',
    heroSecondaryCta: 'यह कैसे काम करता है देखें',
    advisoryNotice:
      'InternShield के परिणाम उपलब्ध साक्ष्यों पर आधारित सलाहकार जोखिम आकलन हैं, कानूनी निर्णय नहीं।',
    languageLabel: 'हिन्दी',
  },
};

function interpolate(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match
  );
}

export function translateText(
  language: Language,
  en: string,
  vars?: Record<string, string | number>
): string {
  if (!en) return en;
  const template = language === 'hi' ? (HI_TRANSLATIONS[en] ?? en) : en;
  return interpolate(template, vars);
}

interface I18nContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: TranslationStrings;
  tr: (en: string, vars?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export const LANGUAGE_STORAGE_KEY = 'internshield_language';

export function getStoredLanguage(): Language {
  try {
    return localStorage.getItem(LANGUAGE_STORAGE_KEY) === 'hi' ? 'hi' : 'en';
  } catch {
    return 'en';
  }
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => getStoredLanguage());

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === LANGUAGE_STORAGE_KEY) {
        setLanguageState(event.newValue === 'hi' ? 'hi' : 'en');
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  const toggleLanguage = () => setLanguage(language === 'en' ? 'hi' : 'en');

  const tr = (en: string, vars?: Record<string, string | number>) =>
    translateText(language, en, vars);

  return (
    <I18nContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: DICTIONARY[language],
        tr,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
