import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { Badge } from './Badge'
import { Reveal } from './Reveal'

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const { t, c } = useLanguage()

  return (
    <section className="mx-auto w-full max-w-[1360px] px-5 py-20 md:px-10 md:py-[100px]">
      <Reveal>
        <div className="mb-12 flex flex-col items-center text-center md:mb-[60px]">
          <Badge className="mb-5">{t.faq.badge}</Badge>
          <h2 className="text-section-h2 mb-4">{t.faq.title}</h2>
          <p className="max-w-[580px] font-body text-[16px] leading-[1.6] tracking-[-0.02em] text-[#cccccc]">
            {t.faq.subtitle}
          </p>
        </div>

        <div className="spotlight-card no-spotlight-tilt mx-auto max-w-[860px] overflow-hidden rounded-[20px] border border-[#222222] bg-[#0e0e0e]">
          {c.faq.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.question}
                className={idx !== c.faq.length - 1 ? 'border-b border-[#222222]' : ''}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 px-6 py-5 text-left transition-colors hover:bg-[#141414] md:px-8 md:py-6"
                >
                  <span className="font-display text-[18px] font-medium leading-[1.35] tracking-[-0.02em] text-[#eaeaea] md:text-[20px]">
                    {item.question}
                  </span>
                  <span className="shrink-0 text-[#ff5602]" aria-hidden="true">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-[#222222] px-6 py-5 md:px-8">
                    <p className="font-body text-[15px] leading-[1.65] tracking-[-0.01em] text-[#cccccc]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}
