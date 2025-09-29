import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'fr' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  fr: {
    home: 'Accueil',
    politics: 'Politique',
    economy: 'Économie',
    national: 'Actualités Nationales',
    sports: 'Sport',
    international: 'International',
    health: 'Santé & Médecine',
    science: 'Science & Technologie',
    media: 'Médias',
    religion: 'Religion & Société',
    search: 'Rechercher...',
    trending: 'Tendances',
    latest: 'Dernières actualités',
    readMore: 'Lire plus',
    shareOn: 'Partager sur',
    relatedArticles: 'Articles connexes',
    newsletter: 'Newsletter',
    subscribe: 'S\'abonner',
    emailPlaceholder: 'Votre email...',
    publishedOn: 'Publié le',
    by: 'par',
    minutes: 'min de lecture',
    darkMode: 'Mode sombre',
    lightMode: 'Mode clair'
  },
  ar: {
    home: 'الرئيسية',
    politics: 'سياسة',
    economy: 'اقتصاد',
    national: 'أخبار وطنية',
    sports: 'رياضة',
    international: 'دولية',
    health: 'طب وصحة',
    science: 'علوم وتكنولوجيا',
    media: 'شاشة أخبارنا',
    religion: 'دين ودنيا',
    search: 'البحث...',
    trending: 'الأكثر قراءة',
    latest: 'آخر الأخبار',
    readMore: 'اقرأ المزيد',
    shareOn: 'شارك على',
    relatedArticles: 'مقالات ذات صلة',
    newsletter: 'النشرة الإخبارية',
    subscribe: 'اشترك',
    emailPlaceholder: 'بريدك الإلكتروني...',
    publishedOn: 'نشر في',
    by: 'بواسطة',
    minutes: 'دقيقة قراءة',
    darkMode: 'الوضع المظلم',
    lightMode: 'الوضع المضيء'
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['fr']] || key;
  };

  const isRTL = language === 'ar';

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language, isRTL]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};