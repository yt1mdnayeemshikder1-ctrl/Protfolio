import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Lightweight, unified 60fps scroll choreography across ALL pages:
 * 1. Smoothly animates `[data-scroll-parallax]` elements (continuous vertical drift
 *    + subtle scale) relative to viewport center, matching the Hero's silky lerp feel.
 * 2. Automatically triggers staggered `.reveal-grid` card cascades as grids enter view.
 * Respects `prefers-reduced-motion` and never breaks `position: sticky`.
 */
export function ScrollChoreographer() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (typeof window === 'undefined') return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const grids = Array.from(document.querySelectorAll<HTMLElement>('.reveal-grid'))
    if (prefersReduced) {
      grids.forEach((g) => g.classList.add('is-visible'))
      return
    }

    // 1. Staggered reveal observer for card grids across every route
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )
    grids.forEach((g) => observer.observe(g))

    // 2. Smooth continuous parallax for `[data-scroll-parallax]` elements
    const isTouchOrCompact =
      window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1024
    const parallaxEls = Array.from(
      document.querySelectorAll<HTMLElement>('[data-scroll-parallax]')
    ).map((el) => ({
      el,
      speed: Number(el.dataset.scrollParallax || '32') * (isTouchOrCompact ? 0.6 : 1),
      scaleBoost: isTouchOrCompact ? 0 : Number(el.dataset.scrollScale || '0'),
      currentY: 0,
      currentScale: 1,
    }))

    let rafId = 0
    const tick = () => {
      const vh = window.innerHeight || 900
      let needsNext = false

      for (const item of parallaxEls) {
        const rect = item.el.getBoundingClientRect()
        if (isTouchOrCompact && (rect.bottom < -120 || rect.top > vh + 120)) continue
        // Progress from -1 (below viewport) to 0 (centered) to +1 (above viewport)
        const progress = Math.max(
          -1.2,
          Math.min(1.2, (rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.9))
        )
        const targetY = progress * item.speed
        const targetScale = item.scaleBoost ? 1 + (1 - Math.abs(progress)) * item.scaleBoost : 1

        if (isTouchOrCompact) {
          item.currentY = targetY
          item.el.style.transform = `translate3d(0, ${item.currentY.toFixed(1)}px, 0)`
          continue
        }

        item.currentY += (targetY - item.currentY) * 0.14
        item.currentScale += (targetScale - item.currentScale) * 0.14

        if (item.scaleBoost) {
          item.el.style.transform = `translate3d(0, ${item.currentY.toFixed(2)}px, 0) scale(${item.currentScale.toFixed(4)})`
        } else {
          item.el.style.transform = `translate3d(0, ${item.currentY.toFixed(2)}px, 0)`
        }

        if (
          Math.abs(targetY - item.currentY) > 0.12 ||
          Math.abs(targetScale - item.currentScale) > 0.0004
        ) {
          needsNext = true
        }
      }

      if (needsNext) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        rafId = 0
      }
    }

    const startTick = () => {
      if (!rafId && parallaxEls.length > 0) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    startTick()
    window.addEventListener('scroll', startTick, { passive: true })
    window.addEventListener('resize', startTick, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', startTick)
      window.removeEventListener('resize', startTick)
      if (rafId) window.cancelAnimationFrame(rafId)
      for (const item of parallaxEls) {
        item.el.style.transform = ''
      }
    }
  }, [pathname])

  return null
}
