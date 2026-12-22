import { useLanguage } from '../context/LanguageContext'

export function Marquee() {
  const { c } = useLanguage()
  const repeated = [...c.marquee, ...c.marquee]

  return (
    <div
      className="marquee-wrapper w-full overflow-x-clip border-y border-[#d94b04] bg-[#ff5602] py-6 md:py-7"
      aria-hidden="true"
    >
      <div className="animate-marquee flex items-center gap-10 md:gap-14">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10 md:gap-14">
            <span className="font-display text-[34px] font-semibold leading-none tracking-[-0.01em] whitespace-nowrap text-[#050505] uppercase md:text-[48px]">
              {item}
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-[#050505]" />
          </div>
        ))}
      </div>
    </div>
  )
}
