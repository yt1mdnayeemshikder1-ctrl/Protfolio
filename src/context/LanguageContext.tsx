import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { LOCALIZED_CONTENT, type LocalizedContent } from '../data/localizedContent'
import { TRANSLATIONS, type SupportedLang, type TranslationStrings } from '../data/translations'

interface LanguageContextValue {
  lang: SupportedLang
  setLang: (next: SupportedLang) => void
  t: TranslationStrings
  c: LocalizedContent
}

const LanguageContext = createContext<LanguageContextValue | null>(null)
const STORAGE_KEY = 'ns-portfolio-lang'

const SUPPORTED_SET = new Set<SupportedLang>([
  'en',
  'bn',
  'es',
  'fr',
  'de',
  'ar',
  'hi',
  'pt',
  'zh',
  'ja',
])

function detectInitialLang(): SupportedLang {
  if (typeof window === 'undefined') return 'en'

  // Respect explicit user choice first
  const saved = window.localStorage.getItem(STORAGE_KEY) as SupportedLang | null
  if (saved && SUPPORTED_SET.has(saved)) {
    return saved
  }

  // Auto-detect from visitor browser/country locale (defaults cleanly to English)
  const candidates =
    navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language || 'en']

  for (const locale of candidates) {
    const base = locale.toLowerCase().split('-')[0] as SupportedLang
    if (SUPPORTED_SET.has(base)) {
      return base
    }
  }

  return 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<SupportedLang>(detectInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const setLang = (next: SupportedLang) => {
    setLangState(next)
    window.localStorage.setItem(STORAGE_KEY, next)
  }

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, t: TRANSLATIONS[lang], c: LOCALIZED_CONTENT[lang] }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider')
  return ctx
}
