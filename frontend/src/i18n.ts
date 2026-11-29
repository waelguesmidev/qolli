import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import fr from './locales/fr.json'
import ar from './locales/ar.json'
import { dashFr, dashAr } from './locales/dash'
import { p1Fr, p1Ar } from './locales/p1'
import { p2Fr, p2Ar } from './locales/p2'
import { p3Fr, p3Ar } from './locales/p3'
import { p4Fr, p4Ar } from './locales/p4'
import { p5Fr, p5Ar } from './locales/p5'
import { p6Fr, p6Ar } from './locales/p6'
import { p7Fr, p7Ar } from './locales/p7'
import { p8Fr, p8Ar } from './locales/p8'

i18n.use(initReactI18next).init({
  resources: {
    fr: { translation: { ...fr, d: dashFr, ...p1Fr, ...p2Fr, ...p3Fr, ...p4Fr, ...p5Fr, ...p6Fr, ...p7Fr, ...p8Fr } },
    ar: { translation: { ...ar, d: dashAr, ...p1Ar, ...p2Ar, ...p3Ar, ...p4Ar, ...p5Ar, ...p6Ar, ...p7Ar, ...p8Ar } },
  },
  lng: localStorage.getItem('qolli.lang') || 'fr',
  fallbackLng: 'fr',
  interpolation: { escapeValue: false },
})
export default i18n