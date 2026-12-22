import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'accent' | 'neutral'
  className?: string
}

export function Badge({ children, variant = 'accent', className = '' }: BadgeProps) {
  const styles =
    variant === 'accent'
      ? 'border-[#ff5602] text-[#ff5602] bg-transparent'
      : 'border-[#222222] text-[#cccccc] bg-[#0e0e0e]'

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[12px] font-medium leading-[1.6] tracking-[-0.02em] uppercase ${styles} ${className}`}
    >
      {children}
    </span>
  )
}
