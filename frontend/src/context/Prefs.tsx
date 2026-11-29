import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import i18n from '../i18n'
export type Theme = 'light' | 'dark' | 'system'
const Ctx = createContext<{ theme: Theme; setTheme: (t: Theme) => void; lang: string; setLang: (l: string) => void }>(null!)
export const usePrefs = () => useContext(Ctx)
export function PrefsProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>((localStorage.getItem('qolli.theme') as Theme) || 'system')
  const [lang, setLang] = useState(i18n.language)
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)')
    const apply = () => { document.documentElement.dataset.theme = theme === 'system' ? (mq.matches ? 'dark' : 'light') : theme }
    apply(); mq.addEventListener('change', apply); localStorage.setItem('qolli.theme', theme)
    return () => mq.removeEventListener('change', apply)
  }, [theme])
  useEffect(() => {
    i18n.changeLanguage(lang); localStorage.setItem('qolli.lang', lang)
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])
  return <Ctx.Provider value={{ theme, setTheme, lang, setLang }}>{children}</Ctx.Provider>
}
