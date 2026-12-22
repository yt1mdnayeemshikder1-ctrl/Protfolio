import { useEffect } from 'react'

/**
 * Single zero-overhead document-level pointer delegator that drives the soft
 * orange mouse-follow radial glow + border illumination on every `.spotlight-card`
 * across the entire website without any React re-renders.
 */
export function GlobalCardSpotlight() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let activeCard: HTMLElement | null = null

    const onMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null
      const card = target?.closest('.spotlight-card') as HTMLElement | null

      if (activeCard && activeCard !== card) {
        activeCard.style.removeProperty('--spot-opacity')
        activeCard.style.transform = ''
        activeCard = null
      }

      if (!card) return
      activeCard = card

      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const nx = x / rect.width
      const ny = y / rect.height

      card.style.setProperty('--spot-x', `${x.toFixed(1)}px`)
      card.style.setProperty('--spot-y', `${y.toFixed(1)}px`)
      card.style.setProperty('--spot-opacity', '1')

      // Subtle luxury 3D micro-tilt only on cards that opt out of sticky positioning
      if (!card.classList.contains('no-spotlight-tilt')) {
        const rx = (0.5 - ny) * 3.2
        const ry = (nx - 0.5) * 3.2
        card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`
      }
    }

    const onLeaveWindow = () => {
      if (activeCard) {
        activeCard.style.removeProperty('--spot-opacity')
        activeCard.style.transform = ''
        activeCard = null
      }
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeaveWindow)
    return () => {
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeaveWindow)
    }
  }, [])

  return null
}
