import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getLenisInstance } from '../lib/lenis'

export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const lenis = getLenisInstance()

    if (hash) {
      const targetId = hash.replace('#', '')
      let cancelled = false
      const timers: number[] = []

      const cancel = () => {
        cancelled = true
        timers.forEach((id) => window.clearTimeout(id))
      }

      window.addEventListener('wheel', cancel, { passive: true, once: true })
      window.addEventListener('touchstart', cancel, { passive: true, once: true })

      const doScroll = (duration: number) => {
        if (cancelled) return false
        const el = document.getElementById(targetId)
        if (!el) return false
        const activeLenis = getLenisInstance()
        if (activeLenis) {
          activeLenis.resize()
          activeLenis.scrollTo(el, { offset: -78, duration })
        } else {
          const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 78)
          window.scrollTo({ top, behavior: duration > 0 ? 'smooth' : 'instant' as ScrollBehavior })
        }
        return true
      }

      const waitAndScroll = (attempts = 0) => {
        if (cancelled) return
        if (doScroll(0.85)) {
          // Re-align once async content/images finish shifting layout height
          timers.push(window.setTimeout(() => doScroll(0.35), 280))
          timers.push(window.setTimeout(() => doScroll(0.25), 750))
        } else if (attempts < 24) {
          timers.push(window.setTimeout(() => waitAndScroll(attempts + 1), 50))
        }
      }

      timers.push(window.setTimeout(() => waitAndScroll(0), 40))

      return () => {
        cancel()
        window.removeEventListener('wheel', cancel)
        window.removeEventListener('touchstart', cancel)
      }
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  }, [pathname, hash])

  return null
}
