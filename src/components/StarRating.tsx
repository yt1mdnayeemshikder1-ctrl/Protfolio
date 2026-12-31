import { Star } from 'lucide-react'

interface StarRatingProps {
  rating: number
  size?: 'sm' | 'md'
  interactive?: boolean
  onChange?: (next: number) => void
}

export function StarRating({
  rating,
  size = 'sm',
  interactive = false,
  onChange,
}: StarRatingProps) {
  const safeRating = Math.min(5, Math.max(0.5, Math.round(rating * 2) / 2))
  const iconClass = size === 'md' ? 'h-5 w-5' : 'h-4 w-4'

  return (
    <div
      className="inline-flex items-center gap-1"
      aria-label={`${safeRating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const isFull = safeRating >= starIndex
        const isHalf = !isFull && safeRating >= starIndex - 0.5

        return (
          <div key={starIndex} className={`relative inline-flex ${iconClass}`}>
            {/* Base empty star */}
            <Star
              className={`${iconClass} text-[#555555]`}
              aria-hidden="true"
            />

            {/* Full or Half Yellow Star Overlay */}
            {(isFull || isHalf) && (
              <div
                className={`pointer-events-none absolute inset-y-0 left-0 overflow-hidden ${
                  isFull ? 'w-full' : 'w-1/2'
                }`}
              >
                <Star
                  className={`${iconClass} fill-[#facc15] text-[#eab308]`}
                  aria-hidden="true"
                />
              </div>
            )}

            {/* Interactive left-half (n - 0.5) and right-half (n) click zones */}
            {interactive && onChange && (
              <>
                <button
                  type="button"
                  onClick={() => onChange(starIndex - 0.5)}
                  aria-label={`${starIndex - 0.5} stars`}
                  title={`${starIndex - 0.5} stars`}
                  className="absolute inset-y-0 left-0 z-10 w-1/2 cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => onChange(starIndex)}
                  aria-label={`${starIndex} stars`}
                  title={`${starIndex} stars`}
                  className="absolute inset-y-0 right-0 z-10 w-1/2 cursor-pointer"
                />
              </>
            )}
          </div>
        )
      })}
    </div>
  )
}
