import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'outline'

interface SharedProps {
  variant?: Variant
  children: ReactNode
  className?: string
  fullWidth?: boolean
  showArrow?: boolean
}

const baseClasses =
  'btn-fx group relative overflow-hidden inline-flex h-[46px] items-center justify-center gap-2.5 rounded-full font-mono text-[12px] font-bold leading-none tracking-[-0.01em] uppercase transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer whitespace-nowrap'

const variantClasses: Record<Variant, string> = {
  primary:
    'btn-fx-primary bg-[#ff5602] text-white border border-[#ff5602] pl-5 pr-[5px] hover:bg-[#e04b00] hover:border-[#ff5602]',
  outline:
    'btn-fx-outline bg-[#141110]/75 text-[#eaeaea] border border-white/20 px-5 backdrop-blur-sm hover:border-[#ff5602] hover:bg-[#ff5602]/10 hover:text-white',
}

function PrimaryContent({ children, showArrow }: { children: ReactNode; showArrow: boolean }) {
  return (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      {showArrow && (
        <span className="relative z-10 flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-white text-[#ff5602] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45 group-hover:scale-105">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      )}
    </>
  )
}

export function ButtonLink({
  to,
  variant = 'primary',
  children,
  className = '',
  fullWidth = false,
  external = false,
  showArrow = variant === 'primary',
}: SharedProps & { to: string; external?: boolean }) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${fullWidth ? 'w-full' : ''} ${
    variant === 'primary' && !showArrow ? 'px-5' : ''
  } ${className}`

  const content =
    variant === 'primary' ? (
      <PrimaryContent showArrow={showArrow}>{children}</PrimaryContent>
    ) : (
      children
    )

  if (external) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    )
  }

  return (
    <Link to={to} className={classes}>
      {content}
    </Link>
  )
}

export function Button({
  variant = 'primary',
  children,
  className = '',
  fullWidth = false,
  showArrow = variant === 'primary',
  ...props
}: SharedProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${fullWidth ? 'w-full' : ''} ${
    variant === 'primary' && !showArrow ? 'px-5' : ''
  } ${className}`

  return (
    <button {...props} className={classes}>
      {variant === 'primary' ? (
        <PrimaryContent showArrow={showArrow}>{children}</PrimaryContent>
      ) : (
        children
      )}
    </button>
  )
}
