interface WindowDotsProps {
  size?: 'sm' | 'md'
  heightClass?: string
  label?: string
}

export function WindowDots({ size = 'sm', heightClass = 'h-[37px]', label }: WindowDotsProps) {
  const dotSize = size === 'md' ? 'h-[10px] w-[10px] rounded-[5px]' : 'h-[8px] w-[8px] rounded-[4px]'
  const dotGap = size === 'md' ? 'gap-[6px]' : 'gap-[6px]'

  return (
    <div
      className={`window-dots-bar flex ${heightClass} w-full items-center justify-between border-b border-[#222222] bg-[#0e0e0e] px-[15px]`}
      aria-hidden="true"
    >
      <div className={`flex items-center ${dotGap}`}>
        <span className={`window-dots-dot ${dotSize} bg-[#242323]`} />
        <span className={`window-dots-dot ${dotSize} bg-[#242323]`} />
        <span className={`window-dots-dot ${dotSize} bg-[#242323]`} />
      </div>
      {label && (
        <span className="window-dots-label font-mono text-[10px] tracking-[-0.01em] text-[#666666] uppercase">
          {label}
        </span>
      )}
    </div>
  )
}
