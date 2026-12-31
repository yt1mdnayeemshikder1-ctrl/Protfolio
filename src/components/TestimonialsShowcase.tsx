import { useEffect, useRef, useState, type WheelEvent } from 'react'
import { ArrowRight, MessageSquare } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { TESTIMONIALS } from '../data/siteData'
import { fetchTestimonials, type ManagedTestimonial } from '../lib/testimonialsApi'
import { ButtonLink } from './Button'
import { StarRating } from './StarRating'
import { WindowDots } from './WindowDots'

function ReviewCard({ item }: { item: ManagedTestimonial }) {
  const initial = (item.clientName.trim().charAt(0) || 'C').toUpperCase()
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const [hasMoreBelow, setHasMoreBelow] = useState(false)

  const syncScrollCue = () => {
    const el = scrollRef.current
    if (!el) return
    const remaining = el.scrollHeight - el.clientHeight - el.scrollTop
    setHasMoreBelow(remaining > 6)
  }

  useEffect(() => {
    syncScrollCue()
    window.addEventListener('resize', syncScrollCue, { passive: true })
    return () => window.removeEventListener('resize', syncScrollCue)
  }, [item.reviewText])

  const handleReviewWheel = (e: WheelEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const maxScroll = el.scrollHeight - el.clientHeight
    if (maxScroll <= 2) return
    const scrollingDown = e.deltaY > 0
    const atBottom = el.scrollTop >= maxScroll - 2
    const atTop = el.scrollTop <= 2
    // Intercept Lenis only while the review text can still scroll in this direction
    if ((scrollingDown && !atBottom) || (!scrollingDown && !atTop)) {
      e.stopPropagation()
    }
  }

  return (
    <article className="review-card spotlight-card flex h-[250px] w-[310px] shrink-0 flex-col justify-between gap-4 rounded-[20px] border border-[#222222] bg-[#0e0e0e] p-6 sm:h-[260px] sm:w-[370px] md:p-7">
      <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-3">
        <div className="flex shrink-0 items-center justify-between gap-2">
          <StarRating rating={item.rating} size="sm" />
          <span className="font-mono text-[11px] font-semibold text-[#eab308]">
            {item.rating.toFixed(1)}
          </span>
        </div>

        <div
          ref={scrollRef}
          onScroll={syncScrollCue}
          onWheel={handleReviewWheel}
          style={
            hasMoreBelow
              ? {
                  maskImage: 'linear-gradient(to bottom, #000 0%, #000 68%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, #000 0%, #000 68%, transparent 100%)',
                }
              : undefined
          }
          className="review-scroll min-h-0 flex-1 overflow-y-auto overscroll-auto pr-2"
        >
          <p className="pb-1 font-body text-[14px] leading-[1.68] whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-[#cccccc]">
            &ldquo;{item.reviewText}&rdquo;
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3.5 border-t border-[#222222] pt-4">
        {item.avatarUrl ? (
          <img
            src={item.avatarUrl}
            alt={item.clientName}
            loading="lazy"
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 rounded-full border border-[#ff5602]/40 object-cover"
          />
        ) : (
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#ff5602]/40 bg-[#ff5602]/15 font-display text-[20px] font-bold text-[#ff5602]">
            {initial}
          </div>
        )}
        <div className="min-w-0">
          <p className="truncate font-display text-[19px] font-semibold leading-tight text-[#eaeaea]">
            {item.clientName}
          </p>
          {item.businessName && (
            <p className="truncate font-mono text-[11px] tracking-[0.01em] text-[#888888] uppercase">
              {item.businessName}
            </p>
          )}
        </div>
      </div>
    </article>
  )
}

export function TestimonialsShowcase() {
  const { t } = useLanguage()
  const [reviews, setReviews] = useState<ManagedTestimonial[]>([])

  useEffect(() => {
    let active = true
    fetchTestimonials()
      .then((rows) => {
        if (active) setReviews(rows)
      })
      .catch(() => {
        // Keep clean honest empty state if table isn't created yet or DB is paused
      })
    return () => {
      active = false
    }
  }, [])

  const fallbackReviews: ManagedTestimonial[] = TESTIMONIALS.map((item, idx) => ({
    id: item.id,
    clientName: item.author,
    businessName: item.role,
    rating: 5,
    avatarUrl: '',
    reviewText: item.quote,
    sortOrder: idx * 10,
  }))

  const activeReviews = reviews.length > 0 ? reviews : fallbackReviews

  if (activeReviews.length === 0) {
    return (
      <div
        data-scroll-parallax="-18"
        className="spotlight-card no-spotlight-tilt overflow-hidden rounded-[20px] border border-[#222222] bg-[#0e0e0e]"
      >
        <WindowDots size="sm" heightClass="h-[37px]" label="CLIENT_FEEDBACK.LOG" />
        <div className="flex flex-col items-center px-6 py-16 text-center md:px-12 md:py-20">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-[12px] border border-[#ff5602]/40 bg-[#ff5602]/20">
            <MessageSquare className="h-5 w-5 text-[#ff5602]" aria-hidden="true" />
          </div>
          <p className="mb-3 font-mono text-[12px] tracking-[-0.02em] text-[#ff5602] uppercase">
            {t.testimonials.awaitingTag}
          </p>
          <h3 className="text-card-h4 mb-3 max-w-[560px]">
            {t.testimonials.placeholderHeading}
          </h3>
          <p className="mb-8 max-w-[520px] font-body text-[14px] leading-[1.6] text-[#888888]">
            {t.testimonials.placeholderNote}
          </p>
          <ButtonLink to="/contact" variant="outline">
            {t.testimonials.startConvo}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>
    )
  }

  // Single review stays centered cleanly; 2+ reviews glide horizontally in a seamless loop
  if (activeReviews.length === 1) {
    return (
      <div className="flex justify-center">
        <ReviewCard item={activeReviews[0]} />
      </div>
    )
  }

  // Duplicate enough copies so the strip always fills wide desktop monitors cleanly
  const minCopies = activeReviews.length < 4 ? 3 : 2
  const baseStrip: ManagedTestimonial[] = []
  for (let i = 0; i < minCopies; i += 1) {
    baseStrip.push(...activeReviews)
  }
  const looped = [...baseStrip, ...baseStrip]
  const durationSec = Math.max(24, baseStrip.length * 6)

  return (
    <div
      className="marquee-wrapper relative overflow-x-clip py-2"
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%)',
      }}
    >
      <div
        className="animate-marquee flex items-stretch gap-5 pr-5"
        style={{ animationDuration: `${durationSec}s` }}
      >
        {looped.map((item, idx) => (
          <ReviewCard key={`${item.id ?? item.clientName}-${idx}`} item={item} />
        ))}
      </div>
    </div>
  )
}
