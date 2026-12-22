import { useEffect, useRef } from 'react'

/**
 * Razor-thin 2.5px orange scroll progress ribbon at the top edge of the viewport.
 * Runs directly via GPU transform (scaleX) in a single rAF loop.
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    let rafId = 0
    let targetP = 0
    let currentP = 0

    const update = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      targetP = Math.max(0, Math.min(1, window.scrollY / maxScroll))
      currentP += (targetP - currentP) * 0.2

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${currentP.toFixed(4)})`
      }

      if (Math.abs(targetP - currentP) > 0.0005) {
        rafId = window.requestAnimationFrame(update)
      } else {
        rafId = 0
      }
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[80] h-[2.5px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#ff5602] via-[#ff853d] to-[#ff5602] shadow-[0_0_10px_rgba(255,86,2,0.65)]"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  )
}
