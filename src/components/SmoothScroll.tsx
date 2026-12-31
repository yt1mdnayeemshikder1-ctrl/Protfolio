import { useEffect } from 'react'
import Lenis from 'lenis'
import { setLenisInstance } from '../lib/lenis'

export function SmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isDesktopMouse =
      window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 1024
    // Let phones & tablets use native hardware-accelerated inertia scrolling
    if (prefersReduced || !isDesktopMouse) return

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    })

    setLenisInstance(lenis)

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = window.requestAnimationFrame(raf)
    }
    rafId = window.requestAnimationFrame(raf)

    return () => {
      window.cancelAnimationFrame(rafId)
      lenis.destroy()
      setLenisInstance(null)
    }
  }, [])

  return null
}
