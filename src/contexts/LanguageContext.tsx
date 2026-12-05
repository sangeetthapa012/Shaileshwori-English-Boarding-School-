import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getSchoolData } from '../data/nepaliSchoolData';
import { getUiText, UiTranslations } from '../data/translations';

export type Language = 'en' | 'ne';

type SchoolDataBundle = ReturnType<typeof getSchoolData>;

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  data: SchoolDataBundle;
  ui: UiTranslations;
}

const STORAGE_KEY = 'sebs-language';

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'ne' ? 'ne' : 'en';
  } catch {
    return 'en';
  }
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === 'en' ? 'ne' : 'en'));
  }, []);

  const data = useMemo(() => getSchoolData(language), [language]);
  const ui = useMemo(() => getUiText(language), [language]);

  const value = useMemo(
    () => ({ language, setLanguage, toggleLanguage, data, ui }),
    [language, setLanguage, toggleLanguage, data, ui]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
