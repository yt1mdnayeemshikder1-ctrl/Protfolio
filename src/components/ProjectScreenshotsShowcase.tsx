import { useCallback, useEffect, useRef, useState, type WheelEvent } from 'react'
import { ChevronLeft, ChevronRight, Play, Sparkles, X } from 'lucide-react'
import { getLenisInstance } from '../lib/lenis'
import type { SupportedLang } from '../data/translations'

interface ScreenshotItem {
  url: string
  alt: string
  caption: string
}

interface ProjectScreenshotsShowcaseProps {
  heading: string
  screenshots: ScreenshotItem[]
  lang: SupportedLang
  scrollHint: string
}

const SHOWCASE_COPY: Record<
  SupportedLang,
  {
    replay: string
    cancel: string
    next: string
    prev: string
    scrollHint: string
    thankYouTitle: string
    thankYouBody: string
    closeNow: string
    pageOf: (cur: number, total: number) => string
  }
> = {
  en: {
    replay: 'Replay Showcase',
    cancel: 'Cancel Showcase',
    next: 'Next Page',
    prev: 'Previous',
    scrollHint: 'Scroll to explore',
    thankYouTitle: 'Thank You for Exploring!',
    thankYouBody: 'You have viewed all pages of this project. Returning to the gallery...',
    closeNow: 'View Gallery Now',
    pageOf: (c, t) => `Page ${c} of ${t}`,
  },
  bn: {
    replay: 'অ্যানিমেশন আবার দেখুন',
    cancel: 'বন্ধ করুন',
    next: 'পরের পেজ',
    prev: 'আগের পেজ',
    scrollHint: 'স্ক্রল করে দেখুন',
    thankYouTitle: 'সবগুলো পেজ দেখার জন্য ধন্যবাদ!',
    thankYouBody: 'আপনি এই প্রজেক্টের সব পেজ দেখেছেন। এখন সাধারণ গ্যালারিতে ফিরে যাওয়া হচ্ছে...',
    closeNow: 'এখনই গ্যালারি দেখুন',
    pageOf: (c, t) => `পেজ ${c} / ${t}`,
  },
  es: {
    replay: 'Ver Presentación',
    cancel: 'Cancelar',
    next: 'Siguiente Página',
    prev: 'Anterior',
    scrollHint: 'Desplázate para ver',
    thankYouTitle: '¡Gracias por Explorar!',
    thankYouBody: 'Has visto todas las páginas de este proyecto. Volviendo a la galería...',
    closeNow: 'Ver Galería Ahora',
    pageOf: (c, t) => `Página ${c} de ${t}`,
  },
  fr: {
    replay: 'Revoir l’Animation',
    cancel: 'Annuler',
    next: 'Page Suivante',
    prev: 'Précédent',
    scrollHint: 'Faites défiler',
    thankYouTitle: 'Merci d’avoir Exploré !',
    thankYouBody: 'Vous avez parcouru toutes les pages du projet. Retour à la galerie...',
    closeNow: 'Voir la Galerie',
    pageOf: (c, t) => `Page ${c} sur ${t}`,
  },
}

export function ProjectScreenshotsShowcase({
  heading,
  screenshots,
  lang,
  scrollHint,
}: ProjectScreenshotsShowcaseProps) {
  const copy = SHOWCASE_COPY[lang]
  const sectionRef = useRef<HTMLElement | null>(null)
  const autoTriggeredRef = useRef(false)
  const advanceTimerRef = useRef<number | null>(null)
  const closeTimerRef = useRef<number | null>(null)
  const activeScrollRef = useRef<HTMLDivElement | null>(null)

  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [carouselIndex, setCarouselIndex] = useState(0)
  const [showThankYou, setShowThankYou] = useState(false)
  const carouselSwitchLockRef = useRef(0)
  const carouselScrollRef = useRef<HTMLDivElement | null>(null)

  const clearTimers = useCallback(() => {
    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current)
      advanceTimerRef.current = null
    }
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }, [])

  const closeShowcase = useCallback(() => {
    clearTimers()
    setShowThankYou(false)
    setOpen(false)
  }, [clearTimers])

  const openShowcase = useCallback(() => {
    clearTimers()
    setActiveIndex(0)
    setShowThankYou(false)
    setOpen(true)
  }, [clearTimers])

  const handleWheelChain = (e: WheelEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const maxScroll = el.scrollHeight - el.clientHeight
    if (maxScroll <= 2) return
    const scrollingDown = e.deltaY > 0
    const atBottom = el.scrollTop >= maxScroll - 2
    const atTop = el.scrollTop <= 2
    // Stop Lenis only while the inner image can still scroll in this direction
    if ((scrollingDown && !atBottom) || (!scrollingDown && !atTop)) {
      e.stopPropagation()
    }
  }

  // Auto-open immediately when user scrolls into Project Screenshots section
  useEffect(() => {
    const el = sectionRef.current
    if (!el || screenshots.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !autoTriggeredRef.current) {
          autoTriggeredRef.current = true
          openShowcase()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [openShowcase, screenshots.length])

  // Lock page scroll (and Lenis) while showcase overlay is open
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const lenis = getLenisInstance()
    lenis?.stop()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeShowcase()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      lenis?.start()
      window.removeEventListener('keydown', onKeyDown)
      clearTimers()
    }
  }, [open, closeShowcase, clearTimers])

  // Reset scroll position when switching active screenshot
  useEffect(() => {
    if (activeScrollRef.current) {
      activeScrollRef.current.scrollTop = 0
    }
  }, [activeIndex, open])

  const goNext = useCallback(() => {
    clearTimers()
    if (activeIndex < screenshots.length - 1) {
      setActiveIndex((prev) => prev + 1)
    } else {
      setShowThankYou(true)
      closeTimerRef.current = window.setTimeout(() => {
        closeShowcase()
      }, 2400)
    }
  }, [activeIndex, screenshots.length, clearTimers, closeShowcase])

  const goPrev = useCallback(() => {
    clearTimers()
    setShowThankYou(false)
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : prev))
  }, [clearTimers])

  const handleActiveScroll = () => {
    const el = activeScrollRef.current
    if (!el || showThankYou) return
    const scrollable = el.scrollHeight - el.clientHeight
    if (scrollable <= 16) return
    const atBottom = el.scrollTop >= scrollable - 14
    if (atBottom && !advanceTimerRef.current) {
      advanceTimerRef.current = window.setTimeout(() => {
        advanceTimerRef.current = null
        goNext()
      }, 650)
    }
  }

  // Desktop/laptop inline carousel: scroll image down -> auto-advance -> last bottom chains to website
  const handleCarouselWheel = (e: WheelEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const maxScroll = el.scrollHeight - el.clientHeight
    const scrollingDown = e.deltaY > 0
    const atBottom = maxScroll <= 2 || el.scrollTop >= maxScroll - 2
    const atTop = el.scrollTop <= 2

    if ((scrollingDown && !atBottom) || (!scrollingDown && !atTop)) {
      e.stopPropagation()
      return
    }

    const now = Date.now()
    if (scrollingDown && atBottom && carouselIndex < screenshots.length - 1) {
      e.stopPropagation()
      e.preventDefault()
      if (now - carouselSwitchLockRef.current > 450) {
        carouselSwitchLockRef.current = now
        setCarouselIndex((prev) => Math.min(prev + 1, screenshots.length - 1))
        requestAnimationFrame(() => {
          if (carouselScrollRef.current) carouselScrollRef.current.scrollTop = 0
        })
      }
      return
    }

    if (!scrollingDown && atTop && carouselIndex > 0) {
      e.stopPropagation()
      e.preventDefault()
      if (now - carouselSwitchLockRef.current > 450) {
        carouselSwitchLockRef.current = now
        setCarouselIndex((prev) => Math.max(prev - 1, 0))
        requestAnimationFrame(() => {
          if (carouselScrollRef.current) carouselScrollRef.current.scrollTop = 0
        })
      }
    }
    // At last page bottom (down) or first page top (up): let event bubble to website scroll
  }

  return (
    <section ref={sectionRef} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-case-h3">{heading}</h2>
        <button
          type="button"
          onClick={openShowcase}
          className="inline-flex h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[#ff5602] bg-[#ff5602]/10 px-4 font-mono text-[11px] font-semibold text-[#ff5602] uppercase transition-colors hover:bg-[#ff5602] hover:text-white"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          {copy.replay}
        </button>
      </div>

      {/* PC & Laptop (lg+): Wide 3D Side-Peek Carousel with Orange Side Arrows + Scroll Chaining */}
      <div className="hidden lg:block lg:-mx-[180px] xl:-mx-[240px]">
        <div className="relative flex h-[500px] items-center justify-center">
          {/* Left Orange Floating Arrow */}
          {screenshots.length > 1 && (
            <button
              type="button"
              aria-label={copy.prev}
              disabled={carouselIndex === 0}
              onClick={() => {
                setCarouselIndex((p) => Math.max(0, p - 1))
                if (carouselScrollRef.current) carouselScrollRef.current.scrollTop = 0
              }}
              className="absolute top-1/2 left-4 z-40 inline-flex h-[50px] w-[50px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#ff5602] text-white shadow-[0_10px_30px_rgba(255,86,2,0.45)] transition-transform duration-200 hover:scale-110 hover:bg-[#e04b00] disabled:cursor-not-allowed disabled:opacity-35 xl:left-6"
            >
              <ChevronLeft className="h-6 w-6" strokeWidth={2.6} />
            </button>
          )}

          {/* Cards Stage: Active Center Sharp + Prev/Next Blurred on Sides */}
          {screenshots.map((img, idx) => {
            const diff = idx - carouselIndex
            const isCurrent = diff === 0
            const clampedDiff = Math.max(-2, Math.min(2, diff))
            const translateX = clampedDiff * 36
            const scale = isCurrent ? 1 : Math.max(0.76, 0.86 - Math.abs(diff) * 0.05)
            const zIndex = isCurrent ? 30 : 20 - Math.abs(diff)
            const opacity = isCurrent ? 1 : Math.abs(diff) === 1 ? 0.52 : 0.22

            return (
              <div
                key={`inline-car-${img.url}-${idx}`}
                onClick={() => {
                  if (!isCurrent) {
                    setCarouselIndex(idx)
                    if (carouselScrollRef.current) carouselScrollRef.current.scrollTop = 0
                  }
                }}
                style={{
                  transform: `translate3d(${translateX}%, 0, 0) scale(${scale})`,
                  zIndex,
                  opacity,
                }}
                className={`absolute flex h-full w-full max-w-[780px] flex-col overflow-hidden rounded-[22px] border bg-[#0e0e0e] transition-[transform,opacity,border-color] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] ${
                  isCurrent
                    ? 'border-[#ff5602]/80 shadow-[0_20px_60px_rgba(255,86,2,0.18)]'
                    : 'cursor-pointer border-[#222222] blur-[2.5px]'
                }`}
              >
                <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#222222] bg-[#0e0e0e] px-5 py-3 font-mono text-[11px] uppercase">
                  <span className="truncate font-bold text-[#eaeaea]">
                    {img.caption || img.alt || `Page ${idx + 1}`}
                  </span>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="text-[#888888]">
                      {copy.pageOf(idx + 1, screenshots.length)}
                    </span>
                    {isCurrent && <span className="text-[#ff5602]">{scrollHint}</span>}
                  </div>
                </div>
                <div
                  ref={isCurrent ? carouselScrollRef : undefined}
                  onWheel={isCurrent ? handleCarouselWheel : undefined}
                  className={`flex-1 bg-[#050505] ${
                    isCurrent ? 'overflow-y-auto overscroll-auto' : 'overflow-hidden'
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.alt}
                    width={1200}
                    height={680}
                    className="block h-auto w-full"
                  />
                </div>
              </div>
            )
          })}

          {/* Right Orange Floating Arrow */}
          {screenshots.length > 1 && (
            <button
              type="button"
              aria-label={copy.next}
              disabled={carouselIndex === screenshots.length - 1}
              onClick={() => {
                setCarouselIndex((p) => Math.min(screenshots.length - 1, p + 1))
                if (carouselScrollRef.current) carouselScrollRef.current.scrollTop = 0
              }}
              className="absolute top-1/2 right-4 z-40 inline-flex h-[50px] w-[50px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#ff5602] text-white shadow-[0_10px_30px_rgba(255,86,2,0.45)] transition-transform duration-200 hover:scale-110 hover:bg-[#e04b00] disabled:cursor-not-allowed disabled:opacity-35 xl:right-6"
            >
              <ChevronRight className="h-6 w-6" strokeWidth={2.6} />
            </button>
          )}
        </div>

        {/* Clean Centered Page Pills Underneath */}
        {screenshots.length > 1 && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {screenshots.map((img, idx) => {
              const isCurrent = idx === carouselIndex
              return (
                <button
                  key={`tab-${idx}`}
                  type="button"
                  onClick={() => {
                    setCarouselIndex(idx)
                    if (carouselScrollRef.current) carouselScrollRef.current.scrollTop = 0
                  }}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase transition-colors ${
                    isCurrent
                      ? 'border-[#ff5602] bg-[#ff5602] font-bold text-white'
                      : 'border-[#222222] bg-[#0e0e0e] text-[#888888] hover:border-[#ff5602] hover:text-[#eaeaea]'
                  }`}
                >
                  {idx + 1}. {(img.caption || img.alt || `Page ${idx + 1}`).slice(0, 18)}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Phone & Tablet (< lg): Existing Side-by-Side / Stacked Scrollable Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:hidden">
        {screenshots.map((img, idx) => (
          <figure
            key={`${img.url}-${idx}`}
            className="group overflow-hidden rounded-[20px] border border-[#222222] bg-[#0e0e0e] transition-colors hover:border-[#ff5602]/60"
          >
            <figcaption className="flex items-center justify-between gap-2 border-b border-[#222222] px-4 py-3 font-mono text-[11px] uppercase">
              <span className="truncate font-semibold text-[#eaeaea]">
                {img.caption || img.alt || `Page ${idx + 1}`}
              </span>
              <span className="shrink-0 text-[#ff5602]">{scrollHint}</span>
            </figcaption>
            <div
              onWheel={handleWheelChain}
              className="h-[360px] w-full overflow-y-auto overscroll-auto bg-[#050505] md:h-[420px]"
            >
              <img
                src={img.url}
                alt={img.alt}
                loading="lazy"
                width={1200}
                height={680}
                className="block h-auto w-full"
              />
            </div>
          </figure>
        ))}
      </div>

      {/* Fullscreen Black + Orange Lightning 3D Showcase Overlay */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={heading}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#050505]/97 px-4 py-6"
        >
          {/* Ambient Orange Glow */}
          <div
            aria-hidden="true"
            className="showcase-glow-orb pointer-events-none absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full bg-[#ff5602]/25 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="showcase-glow-orb pointer-events-none absolute -right-24 -bottom-24 h-[480px] w-[480px] rounded-full bg-[#ff5602]/20 blur-[140px]"
          />

          {/* Subtle Periodic Orange Lightning Bolts */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 700"
            preserveAspectRatio="none"
            className="showcase-lightning-a pointer-events-none absolute inset-0 h-full w-full"
          >
            <path
              d="M210 0 L185 170 L245 205 L165 415 L220 445 L140 700"
              fill="none"
              stroke="#ff5602"
              strokeWidth="2.5"
              strokeLinecap="round"
              filter="drop-shadow(0 0 18px #ff5602)"
            />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 700"
            preserveAspectRatio="none"
            className="showcase-lightning-b pointer-events-none absolute inset-0 h-full w-full"
          >
            <path
              d="M990 0 L950 155 L1020 205 L930 390 L985 430 L905 700"
              fill="none"
              stroke="#ff7a33"
              strokeWidth="2"
              strokeLinecap="round"
              filter="drop-shadow(0 0 16px #ff5602)"
            />
          </svg>

          {/* Top Bar */}
          <div className="relative z-40 mb-4 flex w-full max-w-[1040px] items-center justify-between gap-4">
            <div className="font-mono text-[11px] font-bold tracking-[0.04em] text-[#ff5602] uppercase">
              // {heading} — {copy.pageOf(activeIndex + 1, screenshots.length)}
            </div>
            <button
              type="button"
              onClick={closeShowcase}
              aria-label={copy.cancel}
              className="inline-flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0e0e0e] text-[#eaeaea] transition-colors hover:border-[#ff5602] hover:text-[#ff5602]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* 3D Circular Arc Stage OR Thank You State */}
          {showThankYou ? (
            <div className="relative z-40 flex max-w-[520px] flex-col items-center gap-4 rounded-[26px] border border-[#ff5602]/60 bg-[#0e0e0e]/95 px-8 py-12 text-center shadow-[0_0_80px_rgba(255,86,2,0.28)]">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#ff5602]/15 text-[#ff5602]">
                <Sparkles className="h-7 w-7" />
              </div>
              <h3 className="font-display text-[34px] font-bold leading-tight text-[#eaeaea]">
                {copy.thankYouTitle}
              </h3>
              <p className="font-body text-[15px] leading-[1.6] text-[#cccccc]">
                {copy.thankYouBody}
              </p>
              <button
                type="button"
                onClick={closeShowcase}
                className="mt-2 inline-flex h-[44px] cursor-pointer items-center rounded-full bg-[#ff5602] px-6 font-mono text-[11px] font-bold text-white uppercase hover:bg-[#d94b04]"
              >
                {copy.closeNow}
              </button>
            </div>
          ) : (
            <div className="relative z-30 flex h-[64vh] w-full max-w-[1100px] items-center justify-center sm:h-[68vh]">
              {screenshots.map((img, idx) => {
                const diff = idx - activeIndex
                const isActive = diff === 0
                const stepPx =
                  typeof window !== 'undefined' && window.innerWidth < 640
                    ? 62
                    : typeof window !== 'undefined' && window.innerWidth < 1024
                      ? 125
                      : 205
                const offsetX =
                  diff === 0
                    ? 0
                    : diff < 0
                      ? -Math.min(Math.abs(diff), 2) * stepPx
                      : Math.min(diff, 2) * stepPx
                const scale = isActive ? 1 : Math.max(0.76, 0.88 - Math.abs(diff) * 0.06)
                const rotateY = diff === 0 ? 0 : diff < 0 ? 14 : -14
                const zIndex = isActive ? 30 : 20 - Math.abs(diff)

                return (
                  <div
                    key={`modal-${img.url}-${idx}`}
                    onClick={() => {
                      if (!isActive) {
                        clearTimers()
                        setActiveIndex(idx)
                      }
                    }}
                    style={{
                      transform: `perspective(1100px) translate3d(${offsetX}px, ${isActive ? 0 : 10}px, 0) scale(${scale}) rotateY(${rotateY}deg)`,
                      zIndex,
                      opacity: isActive ? 1 : Math.max(0.26, 0.54 - Math.abs(diff) * 0.14),
                    }}
                    className={`absolute flex h-full w-full max-w-[780px] flex-col overflow-hidden rounded-[22px] border bg-[#0e0e0e] transition-[transform,opacity,border-color] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] ${
                      isActive
                        ? 'border-[#ff5602]/80 shadow-[0_20px_70px_rgba(255,86,2,0.22)]'
                        : 'cursor-pointer border-white/15 md:blur-[2px]'
                    }`}
                  >
                    <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#222222] bg-[#0e0e0e] px-5 py-3 font-mono text-[11px] uppercase">
                      <span className="truncate font-bold text-[#eaeaea]">
                        {img.caption || img.alt || `Page ${idx + 1}`}
                      </span>
                      {isActive && <span className="shrink-0 text-[#ff5602]">{copy.scrollHint}</span>}
                    </div>
                    <div
                      ref={isActive ? activeScrollRef : undefined}
                      onScroll={isActive ? handleActiveScroll : undefined}
                      data-lenis-prevent
                      className={`flex-1 bg-[#050505] ${
                        isActive ? 'overflow-y-auto overscroll-contain' : 'overflow-hidden'
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={img.alt}
                        className="block h-auto w-full"
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Bottom Controls */}
          {!showThankYou && (
            <div className="relative z-40 mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={goPrev}
                disabled={activeIndex === 0}
                className="inline-flex h-[42px] cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-[#0e0e0e] px-4 font-mono text-[11px] text-[#eaeaea] uppercase transition-colors hover:border-[#ff5602] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
                {copy.prev}
              </button>

              <button
                type="button"
                onClick={closeShowcase}
                className="inline-flex h-[42px] cursor-pointer items-center gap-1.5 rounded-full border border-red-500/40 bg-red-500/10 px-5 font-mono text-[11px] font-semibold text-red-300 uppercase transition-colors hover:bg-red-600 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
                {copy.cancel}
              </button>

              <button
                type="button"
                onClick={goNext}
                className="inline-flex h-[42px] cursor-pointer items-center gap-1.5 rounded-full bg-[#ff5602] px-5 font-mono text-[11px] font-bold text-white uppercase transition-colors hover:bg-[#d94b04]"
              >
                {copy.next}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
