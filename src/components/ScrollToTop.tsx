import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getLenisInstance } from '../lib/lenis'

export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const lenis = getLenisInstance()

    if (hash) {
      const targetId = hash.replace('#', '')
      const scrollToTarget = (attempts = 0) => {
        const el = document.getElementById(targetId)
        if (el) {
          const activeLenis = getLenisInstance()
          if (activeLenis) {
            activeLenis.scrollTo(el, { offset: -78, duration: 1.0 })
          } else {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
        } else if (attempts < 10) {
          setTimeout(() => scrollToTarget(attempts + 1), 60)
        }
      }
      const timer = setTimeout(() => scrollToTarget(0), 60)
      return () => clearTimeout(timer)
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
