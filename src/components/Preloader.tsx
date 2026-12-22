import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { SITE_INFO } from '../data/siteData'
import { getLenisInstance } from '../lib/lenis'

export function Preloader() {
  const { t } = useLanguage()
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)
  const [done, setDone] = useState(() => {
    if (typeof window === 'undefined') return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (done) return

    // Temporarily pause scrolling while the preloader curtain is visible
    document.body.style.overflow = 'hidden'
    getLenisInstance()?.stop()

    let pageLoaded = document.readyState === 'complete'
    const onLoad = () => {
      pageLoaded = true
    }
    if (!pageLoaded) {
      window.addEventListener('load', onLoad, { once: true })
    }

    const startTime = performance.now()
    const minDuration = 1050 // brisk, premium intro (~1.05s)
    const hardCap = 2200 // never trap visitor on slow external assets
    let rafId = 0
    let exitTimer: number | undefined
    let unmountTimer: number | undefined

    const tick = (now: number) => {
      const elapsed = now - startTime
      const rawT = Math.min(1, elapsed / minDuration)
      // Smooth easeOutCubic progression
      const eased = 1 - Math.pow(1 - rawT, 3)

      let target = Math.round(eased * 100)
      if (!pageLoaded && elapsed < hardCap && target > 92) {
        target = 92
      }
      setProgress(target)

      const readyToFinish = (elapsed >= minDuration && pageLoaded) || elapsed >= hardCap
      if (!readyToFinish) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        setProgress(100)
        exitTimer = window.setTimeout(() => {
          setExiting(true)
          document.body.style.overflow = ''
          getLenisInstance()?.start()
          unmountTimer = window.setTimeout(() => setDone(true), 760)
        }, 180)
      }
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('load', onLoad)
      if (exitTimer) window.clearTimeout(exitTimer)
      if (unmountTimer) window.clearTimeout(unmountTimer)
      document.body.style.overflow = ''
      getLenisInstance()?.start()
    }
  }, [done])

  if (done) return null

  const formatted = String(progress).padStart(2, '0')

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-[#050505] px-6 py-8 md:px-12 md:py-10 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
    >
      {/* Subtle warm orange ambient glow matching Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 48% at 50% 52%, rgba(255, 86, 2, 0.28) 0%, rgba(120, 32, 4, 0.14) 48%, transparent 78%)',
        }}
      />

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[13px] tracking-[-0.02em]">
        <span className="font-medium text-[#ff5602]">//&nbsp;&nbsp;{SITE_INFO.logoText}</span>
        <span className="hidden text-[#888888] uppercase sm:inline">
          INITIALIZING EXPERIENCE
        </span>
      </div>

      {/* Center Brand Reveal */}
      <div className="relative z-10 mx-auto flex flex-col items-center text-center">
        <p className="mb-3 font-mono text-[11px] tracking-[0.22em] text-[#ff5602] uppercase">
          {SITE_INFO.title}
        </p>
        <p className="font-condensed text-[clamp(3rem,9vw,6.8rem)] font-bold leading-[0.9] tracking-[-0.02em] text-white uppercase select-none">
          NAYEEM <span className="text-[#ff5602]">SHIKDER</span>
        </p>
      </div>

      {/* Bottom Progress Bar & Percentage */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px]">
        <div className="mb-3 flex items-end justify-between gap-4">
          <span className="font-mono text-[11px] tracking-[0.12em] text-[#888888] uppercase">
            {t.common.loading}
          </span>
          <span className="font-condensed text-[clamp(2.4rem,4.5vw,3.5rem)] font-bold leading-none tabular-nums text-[#eaeaea]">
            {formatted}
            <span className="ml-0.5 text-[#ff5602]">%</span>
          </span>
        </div>

        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-[#ff5602] transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}
