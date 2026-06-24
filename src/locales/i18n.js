import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import enTranslation from './en/translation.json';
import arTranslation from './ar/translation.json';

const savedLang = localStorage.getItem('lang');

i18n.use(LanguageDetector).use(initReactI18next).init({
  resources: { en: { translation: enTranslation }, ar: { translation: arTranslation } },
  lng: savedLang || undefined,
  fallbackLng: 'en',
  detection: {
    order: ['localStorage', 'navigator'],
    caches: ['localStorage'],
    lookupLocalStorage: 'lang',
  },
  interpolation: { escapeValue: false },
});

i18n.on('languageChanged', (lng) => {
  document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
  localStorage.setItem('lang', lng);
});

document.documentElement.dir = (savedLang || i18n.language || 'en') === 'ar' ? 'rtl' : 'ltr';

export default i18n;
