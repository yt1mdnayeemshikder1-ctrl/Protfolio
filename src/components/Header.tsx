import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { SITE_INFO } from '../data/siteData'
import { getLenisInstance } from '../lib/lenis'
import { ButtonLink } from './Button'
import { LanguageSwitcher } from './LanguageSwitcher'
import { ThemeToggle } from './ThemeToggle'

type NavKey = 'home' | 'about' | 'services' | 'projects' | 'benefits' | 'testimonials' | 'contact'

type NavItem =
  | { key: NavKey; to: string; type: 'route' }
  | { key: NavKey; sectionId: 'benefits' | 'testimonials'; type: 'section' }

const NAV_ITEMS: NavItem[] = [
  { key: 'home', to: '/', type: 'route' },
  { key: 'about', to: '/about', type: 'route' },
  { key: 'services', to: '/services', type: 'route' },
  { key: 'projects', to: '/projects', type: 'route' },
  { key: 'benefits', sectionId: 'benefits', type: 'section' },
  { key: 'testimonials', sectionId: 'testimonials', type: 'section' },
  { key: 'contact', to: '/contact', type: 'route' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const activeHash = location.hash

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    const lenis = getLenisInstance()
    if (menuOpen) {
      lenis?.stop()
    } else {
      lenis?.start()
    }
    return () => {
      document.body.style.overflow = ''
      lenis?.start()
    }
  }, [menuOpen])

  const handleSectionClick = (sectionId: 'benefits' | 'testimonials') => {
    setMenuOpen(false)
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId)
      if (el) {
        window.history.replaceState(null, '', `/#${sectionId}`)
        const lenis = getLenisInstance()
        if (lenis) {
          lenis.resize()
          lenis.scrollTo(el, { offset: -78, duration: 0.9 })
        } else {
          const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 78)
          window.scrollTo({ top, behavior: 'smooth' })
        }
        return
      }
    }
    navigate(`/#${sectionId}`)
  }

  const isRouteActive = (to: string) => {
    if (to === '/') {
      return location.pathname === '/' && !activeHash
    }
    if (to === '/projects') {
      return location.pathname === '/projects' || location.pathname.startsWith('/projects/')
    }
    return location.pathname === to
  }

  const isSolid = scrolled || menuOpen

  return (
    <>
      <header
        data-transparent={isSolid ? 'false' : 'true'}
        className={`fixed top-0 right-0 left-0 z-50 border-b transition-all duration-300 ${
          isSolid
            ? 'border-[#222222] bg-[#050505]/95 backdrop-blur-[5px]'
            : 'border-transparent bg-transparent backdrop-blur-none'
        }`}
      >
        <div className="mx-auto flex h-[78px] max-w-[1360px] items-center justify-between gap-3 px-5 md:px-10">
          {/* Personal Text Logo — ALWAYS original JetBrains Mono & // NAYEEM_SHIKDER */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="shrink-0 font-mono text-[14px] font-medium leading-[1.3] tracking-[-0.02em] transition-opacity duration-200 hover:opacity-85 xl:text-[15px]"
          >
            <span className="text-[#ff5602]">//&nbsp;&nbsp;</span>
            <span className={`header-logo-text ${isSolid ? 'text-[#ff5602]' : 'text-white'}`}>
              {SITE_INFO.logoText}
            </span>
          </Link>

          {/* Desktop Nav — ALWAYS original JetBrains Mono font; airy pill chain when transparent */}
          <nav
            aria-label="Primary Navigation"
            className={`hidden items-center lg:flex ${isSolid ? 'gap-1' : 'gap-1.5 xl:gap-2'}`}
          >
            {NAV_ITEMS.map((item) => {
              const label = t.nav[item.key]
              const isActive =
                item.type === 'section'
                  ? location.pathname === '/' && activeHash === `#${item.sectionId}`
                  : isRouteActive(item.to)

              const classes = isSolid
                ? `cursor-pointer rounded-full px-2.5 py-2 font-mono text-[12px] xl:text-[13px] leading-[1.3] tracking-[-0.02em] transition-colors whitespace-nowrap ${
                    isActive ? 'text-[#ff5602]' : 'text-[#cccccc] hover:text-[#eaeaea]'
                  }`
                : `cursor-pointer rounded-full px-3 py-2 font-mono text-[11px] xl:text-[12px] leading-none tracking-[-0.02em] transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'nav-pill-active bg-white text-[#050505] font-bold shadow-sm'
                      : 'nav-pill-inactive border border-white/15 bg-[#1b1411]/60 text-white/90 backdrop-blur-md hover:border-white/35 hover:bg-white/15 hover:text-white'
                  }`

              if (item.type === 'section') {
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleSectionClick(item.sectionId)}
                    className={classes}
                  >
                    {label}
                  </button>
                )
              }

              return (
                <Link
                  key={item.key}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={classes}
                >
                  {label}
                </Link>
              )
            })}
          </nav>

          {/* Desktop Right Controls: Language + Animated Day/Night Toggle + CTA */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <LanguageSwitcher compact />
            <ThemeToggle />
            <ButtonLink to="/contact" variant="primary">
              {t.nav.startProject}
            </ButtonLink>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher compact />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`header-mobile-btn flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full border text-[#eaeaea] transition-all duration-300 ${
                isSolid
                  ? 'border-[#222222] bg-[#0e0e0e] hover:border-[#ff5602]'
                  : 'border-white/20 bg-[#1a1310]/55 text-white backdrop-blur-md hover:border-white/40'
              }`}
            >
              {menuOpen ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 3L13 13M13 3L3 13" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              ) : isSolid ? (
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <rect x="1.5" y="1.5" width="3" height="3" fill="currentColor" />
                  <rect x="7.5" y="1.5" width="3" height="3" fill="currentColor" />
                  <rect x="13.5" y="1.5" width="3" height="3" fill="currentColor" />
                  <rect x="1.5" y="7.5" width="3" height="3" fill="currentColor" />
                  <rect x="7.5" y="7.5" width="3" height="3" fill="#ff5602" />
                  <rect x="13.5" y="7.5" width="3" height="3" fill="currentColor" />
                  <rect x="1.5" y="13.5" width="3" height="3" fill="currentColor" />
                  <rect x="7.5" y="13.5" width="3" height="3" fill="currentColor" />
                  <rect x="13.5" y="13.5" width="3" height="3" fill="currentColor" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M3 5H15M3 9H15M3 13H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer rendered outside header so backdrop-filter does not collapse fixed positioning */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 top-[78px] bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-[#222222] bg-[#050505] p-5 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const label = t.nav[item.key]
              if (item.type === 'section') {
                const isActive = location.pathname === '/' && activeHash === `#${item.sectionId}`
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleSectionClick(item.sectionId)}
                    className={`w-full cursor-pointer border-b border-[#222222] py-4 text-left font-mono text-[15px] tracking-[-0.02em] transition-colors ${
                      isActive ? 'text-[#ff5602]' : 'text-[#cccccc] hover:text-[#eaeaea]'
                    }`}
                  >
                    {label}
                  </button>
                )
              }

              const active = isRouteActive(item.to)
              return (
                <Link
                  key={item.key}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={`w-full border-b border-[#222222] py-4 font-mono text-[15px] tracking-[-0.02em] transition-colors ${
                    active ? 'text-[#ff5602]' : 'text-[#cccccc] hover:text-[#eaeaea]'
                  }`}
                >
                  {label}
                </Link>
              )
            })}
          </nav>

          <div className="space-y-4 pt-6">
            <ButtonLink to="/contact" variant="primary" fullWidth>
              {t.nav.startProject}
            </ButtonLink>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] text-[#888888]">
              <a href={`mailto:${SITE_INFO.email}`} className="hover:text-[#eaeaea]">
                {SITE_INFO.email}
              </a>
              <a
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ff5602]"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
