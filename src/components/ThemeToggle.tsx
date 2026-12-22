import { useTheme } from '../context/ThemeContext'

/**
 * Playful yet executive Day / Night Sky Toggle pill:
 * - Night Mode: deep midnight sky, twinkling micro-stars, glowing crescent moon thumb.
 * - Day Mode: warm sunlit amber-sky pill, drifting tiny clouds, radiant sun thumb.
 */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isLight = theme === 'light'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isLight}
      aria-label={isLight ? 'Switch to Night Mode' : 'Switch to Day Mode'}
      title={isLight ? 'Switch to Night Mode' : 'Switch to Day Mode'}
      className={`group relative flex h-[40px] w-[76px] shrink-0 cursor-pointer items-center overflow-hidden rounded-full border p-[3px] transition-all duration-500 ${
        isLight
          ? 'border-[#ff9b5e]/70 bg-gradient-to-r from-[#ffdfb8] via-[#ffe8cc] to-[#9cd5ff] shadow-[inset_0_2px_8px_rgba(255,140,40,0.22)]'
          : 'border-white/20 bg-gradient-to-r from-[#0e0c18] via-[#171222] to-[#261a24] shadow-[inset_0_2px_8px_rgba(0,0,0,0.7)]'
      }`}
    >
      {/* Night Twinkling Stars (visible in dark mode) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-all duration-500 ${
          isLight ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <span className="theme-star absolute top-[10px] right-[14px] h-[3px] w-[3px] rounded-full bg-white" />
        <span className="theme-star theme-star-delay absolute top-[21px] right-[23px] h-[2px] w-[2px] rounded-full bg-[#ffd2b5]" />
        <span className="theme-star absolute top-[13px] right-[31px] h-[2px] w-[2px] rounded-full bg-white/80" />
      </span>

      {/* Day Fluffy Drifting Clouds (visible in light mode) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-all duration-500 ${
          isLight ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
        }`}
      >
        <span className="absolute top-[19px] left-[11px] h-[8px] w-[18px] rounded-full bg-white/90 shadow-sm" />
        <span className="absolute top-[15px] left-[16px] h-[8px] w-[9px] rounded-full bg-white/95" />
        <span className="absolute top-[10px] left-[27px] h-[5px] w-[11px] rounded-full bg-white/75" />
      </span>

      {/* Sliding Sun / Moon Thumb */}
      <span
        aria-hidden="true"
        className={`relative z-10 flex h-[32px] w-[32px] items-center justify-center rounded-full transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isLight
            ? 'translate-x-[36px] rotate-180 bg-gradient-to-br from-[#ffcf56] via-[#ff8a1f] to-[#ff5602] shadow-[0_0_14px_rgba(255,118,24,0.75)]'
            : 'translate-x-0 rotate-0 bg-gradient-to-br from-[#fff3e8] to-[#cfd2e2] shadow-[0_0_12px_rgba(255,220,185,0.45)]'
        }`}
      >
        {isLight ? (
          /* Sun core & tiny rays */
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            className="text-white transition-transform duration-700 group-hover:rotate-45"
          >
            <circle cx="12" cy="12" r="4.5" fill="currentColor" />
            <path
              d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          /* Moon craters for charming tactile touch */
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
            <path
              d="M16.2 12.6A7 7 0 0 1 7.4 3.8a7 7 0 1 0 8.8 8.8Z"
              fill="#171222"
              opacity="0.22"
            />
            <circle cx="7.5" cy="8" r="1.4" fill="#9ea3ba" opacity="0.55" />
            <circle cx="11.5" cy="12.5" r="1.1" fill="#9ea3ba" opacity="0.45" />
          </svg>
        )}
      </span>
    </button>
  )
}
