'use client';

import { useState, useEffect, useRef } from 'react';

interface Language {
  code: string;
  name: string;
  flag: string;
  nativeName: string;
}

const languages: Language[] = [
  { code: 'en-us', name: 'English (USA)', flag: '🇺🇸', nativeName: 'English' },
  { code: 'en-gb', name: 'English (UK)', flag: '🇬🇧', nativeName: 'English' },
  { code: 'en-au', name: 'English (Australia)', flag: '🇦🇺', nativeName: 'English' },
  { code: 'en-ca', name: 'English (Canada)', flag: '🇨🇦', nativeName: 'English' },
  { code: 'bn', name: 'Bengali', flag: '🇧🇩', nativeName: 'বাংলা' },
  { code: 'ar-ma', name: 'Arabic (Morocco)', flag: '🇲🇦', nativeName: 'العربية' },
  { code: 'ar-sa', name: 'Arabic (Saudi)', flag: '🇸🇦', nativeName: 'العربية' },
  { code: 'ar-eg', name: 'Arabic (Egypt)', flag: '🇪🇬', nativeName: 'العربية' },
  { code: 'ar-ae', name: 'Arabic (UAE)', flag: '🇦🇪', nativeName: 'العربية' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳', nativeName: 'हिन्दी' },
  { code: 'si', name: 'Sinhala', flag: '🇱🇰', nativeName: 'සිංහල' },
  { code: 'ta', name: 'Tamil', flag: '🇮🇳', nativeName: 'தமிழ்' },
  { code: 'te', name: 'Telugu', flag: '🇮🇳', nativeName: 'తెలుగు' },
  { code: 'mr', name: 'Marathi', flag: '🇮🇳', nativeName: 'मराठी' },
  { code: 'gu', name: 'Gujarati', flag: '🇮🇳', nativeName: 'ગુજરાતી' },
  { code: 'kn', name: 'Kannada', flag: '🇮🇳', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', flag: '🇮🇳', nativeName: 'മലയാളം' },
  { code: 'pa', name: 'Punjabi', flag: '🇮🇳', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'ur', name: 'Urdu', flag: '🇵🇰', nativeName: 'اردو' },
  { code: 'ne', name: 'Nepali', flag: '🇳🇵', nativeName: 'नेपाली' },
  { code: 'id', name: 'Indonesian', flag: '🇮🇩', nativeName: 'Bahasa Indonesia' },
  { code: 'ms', name: 'Malay', flag: '🇲🇾', nativeName: 'Bahasa Melayu' },
  { code: 'tl', name: 'Tagalog', flag: '🇵🇭', nativeName: 'Tagalog' },
  { code: 'th', name: 'Thai', flag: '🇹🇭', nativeName: 'ไทย' },
  { code: 'vi', name: 'Vietnamese', flag: '🇻🇳', nativeName: 'Tiếng Việt' },
  { code: 'km', name: 'Khmer', flag: '🇰🇭', nativeName: 'ខ្មែរ' },
  { code: 'lo', name: 'Lao', flag: '🇱🇦', nativeName: 'ລາວ' },
  { code: 'my', name: 'Burmese', flag: '🇲🇲', nativeName: 'မြန်မာ' },
  { code: 'ko', name: 'Korean', flag: '🇰🇷', nativeName: '한국어' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵', nativeName: '日本語' },
  { code: 'zh-tw', name: 'Chinese (Taiwan)', flag: '🇹🇼', nativeName: '繁體中文' },
  { code: 'zh-hk', name: 'Chinese (Hong Kong)', flag: '🇭🇰', nativeName: '繁體中文' },
  { code: 'es', name: 'Spanish (Spain)', flag: '🇪🇸', nativeName: 'Español' },
  { code: 'es-mx', name: 'Spanish (Mexico)', flag: '🇲🇽', nativeName: 'Español' },
  { code: 'es-ar', name: 'Spanish (Argentina)', flag: '🇦🇷', nativeName: 'Español' },
  { code: 'es-co', name: 'Spanish (Colombia)', flag: '🇨🇴', nativeName: 'Español' },
  { code: 'fr', name: 'French (France)', flag: '🇫🇷', nativeName: 'Français' },
  { code: 'fr-ca', name: 'French (Canada)', flag: '🇨🇦', nativeName: 'Français' },
  { code: 'pt-br', name: 'Portuguese (Brazil)', flag: '🇧🇷', nativeName: 'Português' },
  { code: 'pt', name: 'Portuguese (Portugal)', flag: '🇵🇹', nativeName: 'Português' },
  { code: 'ru', name: 'Russian', flag: '🇷🇺', nativeName: 'Русский' },
  { code: 'de', name: 'German', flag: '🇩🇪', nativeName: 'Deutsch' },
  { code: 'it', name: 'Italian', flag: '🇮🇹', nativeName: 'Italiano' },
  { code: 'nl', name: 'Dutch', flag: '🇳🇱', nativeName: 'Nederlands' },
  { code: 'pl', name: 'Polish', flag: '🇵🇱', nativeName: 'Polski' },
  { code: 'tr', name: 'Turkish', flag: '🇹🇷', nativeName: 'Türkçe' },
  { code: 'fa', name: 'Persian', flag: '🇮🇷', nativeName: 'فارسی' },
  { code: 'he', name: 'Hebrew', flag: '🇮🇱', nativeName: 'עברית' },
  { code: 'sw', name: 'Swahili', flag: '🇰🇪', nativeName: 'Kiswahili' },
  { code: 'am', name: 'Amharic', flag: '🇪🇹', nativeName: 'አማርኛ' },
  { code: 'zu', name: 'Zulu', flag: '🇿🇦', nativeName: 'isiZulu' },
  { code: 'af', name: 'Afrikaans', flag: '🇿🇦', nativeName: 'Afrikaans' },
];

export default function LanguageSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(languages[0]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  console.log('LanguageSelector rendered, selectedLanguage:', selectedLanguage);
  console.log('Total languages available:', languages.length);

  // Load saved language from localStorage
  useEffect(() => {
    const savedLang = localStorage.getItem('learningLanguage');
    console.log('Saved language from localStorage:', savedLang);
    if (savedLang) {
      const lang = languages.find(l => l.code === savedLang);
      console.log('Found language:', lang);
      if (lang) setSelectedLanguage(lang);
    }
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageSelect = (language: Language) => {
    console.log('handleLanguageSelect called with:', language);
    setSelectedLanguage(language);
    localStorage.setItem('learningLanguage', language.code);
    console.log('Saved to localStorage:', language.code);
    setIsOpen(false);
  };

  return (
    <div className="relative z-50" ref={dropdownRef}>
      {/* Debug info - Remove after testing */}
      {isOpen && (
        <div className="fixed top-20 right-4 bg-yellow-100 border-2 border-yellow-500 p-2 rounded text-xs z-[200]">
          Dropdown Open! Languages: {languages.length}
        </div>
      )}
      
      {/* Selected Language Button - Compact & Modern Design */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          console.log('Language button clicked, current language:', selectedLanguage);
          console.log('Dropdown will open:', !isOpen);
          console.log('Languages array length:', languages.length);
          setIsOpen(!isOpen);
        }}
        className="group flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 hover:from-primary/20 hover:to-secondary/20 border border-primary/20 hover:border-primary/40 transition-all duration-300 shadow-sm hover:shadow-md"
        title={`I speak ${selectedLanguage.name} - Click to change (${languages.length} languages)`}
      >
        <span className="text-lg leading-none">{selectedLanguage.flag}</span>
        <span className="text-xs font-semibold text-gray-700 group-hover:text-primary transition-colors">
          {selectedLanguage.nativeName}
        </span>
        <svg
          className={`w-3 h-3 text-gray-500 group-hover:text-primary transition-all duration-300 ${
            isOpen ? 'rotate-180' : 'rotate-0'
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div 
          className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border-2 border-primary/30 overflow-hidden z-[100] animate-slideDown"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-gradient-to-r from-primary/10 to-secondary/10 border-b-2 border-gray-200">
            <p className="text-sm font-bold text-primary uppercase tracking-wider flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7 2a1 1 0 011 1v1h3a1 1 0 110 2H9.578a18.87 18.87 0 01-1.724 4.78c.29.354.596.696.914 1.026a1 1 0 11-1.44 1.389c-.188-.196-.373-.396-.554-.6a19.098 19.098 0 01-3.107 3.567 1 1 0 01-1.334-1.49 17.087 17.087 0 003.13-3.733 18.992 18.992 0 01-1.487-2.494 1 1 0 111.79-.89c.234.47.489.928.764 1.372.417-.934.752-1.913.997-2.927H3a1 1 0 110-2h3V3a1 1 0 011-1zm6 6a1 1 0 01.894.553l2.991 5.982a.869.869 0 01.02.037l.99 1.98a1 1 0 11-1.79.895L15.383 16h-4.764l-.724 1.447a1 1 0 11-1.788-.894l.99-1.98.019-.038 2.99-5.982A1 1 0 0113 8zm-1.382 6h2.764L13 11.236 11.618 14z" clipRule="evenodd" />
              </svg>
              I speak ({languages.length} languages)
            </p>
            <p className="text-xs text-gray-600 mt-0.5 font-medium">
              Choose your native language
            </p>
          </div>
          
          {/* Language List - with custom scrollbar styles */}
          <div className="max-h-80 overflow-y-auto language-scrollbar bg-gray-50">
            {languages.length === 0 ? (
              <div className="px-4 py-8 text-center text-gray-500">
                No languages available
              </div>
            ) : (
              languages.map((language) => (
              <button
                key={language.code}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  console.log('Selected language:', language);
                  handleLanguageSelect(language);
                }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gradient-to-r hover:from-primary/5 hover:to-transparent transition-all duration-200 ${
                  selectedLanguage.code === language.code
                    ? 'bg-gradient-to-r from-primary/10 to-transparent border-l-4 border-primary'
                    : 'border-l-4 border-transparent'
                }`}
              >
                <span className="text-xl">{language.flag}</span>
                <div className="flex-1 text-left min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">
                    {language.name}
                  </p>
                  <p className="text-xs text-gray-500 truncate">{language.nativeName}</p>
                </div>
                {selectedLanguage.code === language.code && (
                  <div className="flex-shrink-0">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                )}
              </button>
            ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
