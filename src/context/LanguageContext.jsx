import { createContext, useContext, useCallback, useEffect, useMemo, useState } from 'react'
import { translations } from '../i18n/translations.js'

const STORAGE_KEY = 'romy-lang'

const LanguageContext = createContext(null)

function getByPath(obj, path) {
  const parts = path.split('.')
  let cur = obj
  for (const p of parts) {
    if (cur == null || typeof cur !== 'object') return undefined
    cur = cur[p]
  }
  return cur
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    if (typeof window === 'undefined') return 'en'
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'de' || stored === 'en') return stored
    return 'en'
  })

  useEffect(() => {
    document.documentElement.lang = language === 'de' ? 'de' : 'en'
    try {
      window.localStorage.setItem(STORAGE_KEY, language)
    } catch {
      /* ignore */
    }
    const t = translations[language]?.meta
    if (t?.title) document.title = t.title
    const desc = document.querySelector('meta[name="description"]')
    if (desc && t?.description) desc.setAttribute('content', t.description)
  }, [language])

  const setLanguage = useCallback((lang) => {
    if (lang === 'en' || lang === 'de') setLanguageState(lang)
  }, [])

  const t = useCallback(
    (path) => {
      const value = getByPath(translations[language], path)
      if (value === undefined) return path
      return value
    },
    [language],
  )

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t,
    }),
    [language, setLanguage, t],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
