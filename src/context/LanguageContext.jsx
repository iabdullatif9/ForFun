import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { translations } from '../i18n/translations.js'

const LanguageContext = createContext(null)

function getFromPath(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj)
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('rihla-lang') || 'en')
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    localStorage.setItem('rihla-lang', lang)
  }, [lang, dir])

  const t = useMemo(() => {
    const dict = translations[lang]
    return (path) => getFromPath(dict, path) ?? path
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      dir,
      isRtl: dir === 'rtl',
      toggleLang: () => setLang((prev) => (prev === 'en' ? 'ar' : 'en')),
      setLang,
      t,
    }),
    [lang, dir, t],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
