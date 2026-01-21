'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Language {
  code: string;
  name: string;
  flag: string;
  nativeName: string;
}

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
}

const defaultLanguage: Language = {
  code: 'en',
  name: 'English',
  flag: '🇺🇸',
  nativeName: 'English'
};

const LanguageContext = createContext<LanguageContextType>({
  language: defaultLanguage,
  setLanguage: () => {},
});

export const useLanguage = () => useContext(LanguageContext);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(defaultLanguage);

  useEffect(() => {
    // Load saved language from localStorage
    const savedLang = localStorage.getItem('learningLanguage');
    if (savedLang) {
      // You can fetch the full language object based on the code
      const languages = [
        { code: 'en', name: 'English', flag: '🇺🇸', nativeName: 'English' },
        { code: 'bn', name: 'Bengali', flag: '🇧🇩', nativeName: 'বাংলা' },
        { code: 'ar', name: 'Arabic (Morocco)', flag: '🇲🇦', nativeName: 'العربية' },
        { code: 'hi', name: 'Hindi', flag: '🇮🇳', nativeName: 'हिन्दी' },
        { code: 'si', name: 'Sinhala', flag: '🇱🇰', nativeName: 'සිංහල' },
        // Add all languages here
      ];
      const lang = languages.find(l => l.code === savedLang);
      if (lang) setLanguageState(lang);
    }
  }, []);

  const setLanguage = (newLanguage: Language) => {
    setLanguageState(newLanguage);
    localStorage.setItem('learningLanguage', newLanguage.code);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
