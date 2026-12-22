import { useEffect, useRef, useState } from 'react'
import { Globe } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { LANGUAGE_OPTIONS } from '../data/translations'

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [])

  const current = LANGUAGE_OPTIONS.find((opt) => opt.code === lang) || LANGUAGE_OPTIONS[0]

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select website language"
        className={`header-lang-btn flex h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-[#141110]/70 font-mono text-[11px] font-bold tracking-[0.02em] text-[#eaeaea] uppercase backdrop-blur-md transition-colors hover:border-[#ff5602] ${
          compact ? 'px-3' : 'px-3.5'
        }`}
      >
        <Globe className="h-3.5 w-3.5 text-[#ff5602]" aria-hidden="true" />
        <span>{current.label}</span>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Available languages"
          className="absolute right-0 z-[70] mt-2 w-[160px] overflow-hidden rounded-[14px] border border-[#222222] bg-[#0e0e0e] py-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.65)]"
        >
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = opt.code === lang
            return (
              <li key={opt.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    setLang(opt.code)
                    setOpen(false)
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between px-3.5 py-2 font-body text-[13px] transition-colors ${
                    active
                      ? 'bg-[#ff5602]/15 font-semibold text-[#ff5602]'
                      : 'text-[#cccccc] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{opt.native}</span>
                  <span className="font-mono text-[10px] opacity-75">{opt.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
