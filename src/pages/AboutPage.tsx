import { ArrowRight } from 'lucide-react'
import { Badge } from '../components/Badge'
import { Breadcrumb } from '../components/Breadcrumb'
import { ButtonLink } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { useLanguage } from '../context/LanguageContext'
import { PLATFORMS, SITE_INFO } from '../data/siteData'

export function AboutPage() {
  const { t, c } = useLanguage()
  const a = c.aboutPage

  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_INFO.portfolioUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'About Me', item: `${SITE_INFO.portfolioUrl}/about` },
    ],
  }

  return (
    <>
      <Seo
        title={`About Me | ${SITE_INFO.fullName}`}
        description="Learn more about MD. Nayeem Shikder, his approach to modern web development, working process, professional values, and supported website platforms."
        path="/about"
        schema={breadcrumbSchema}
      />

      <section className="mx-auto w-full max-w-[1360px] px-5 pt-[124px] pb-20 md:px-10 md:pt-[152px] md:pb-[100px]">
        <Breadcrumb items={[{ label: t.nav.home, to: '/' }, { label: t.nav.about }]} />

        {/* Intro Split */}
        <div className="flex flex-col items-stretch justify-between gap-10 lg:flex-row lg:items-start lg:gap-12">
          <div className="flex-1 space-y-6">
            <Badge>{a.badge}</Badge>
            <h1 className="text-hero-h1">{SITE_INFO.fullName}</h1>
            <p className="font-mono text-[13px] tracking-[-0.02em] text-[#ff5602] uppercase">
              {t.hero.role}
            </p>

            <div className="space-y-5 pt-2 font-body text-[16px] leading-[1.7] tracking-[-0.02em] text-[#cccccc]">
              {a.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="flex flex-col gap-3 pt-4 sm:flex-row">
              <ButtonLink to="/services" variant="primary">
                {a.exploreServices}
              </ButtonLink>
              <ButtonLink to="/contact" variant="outline">
                {a.contactMe}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          {/* Portrait Cutout Frame */}
          <div
            data-scroll-parallax="-30"
            data-scroll-scale="0.02"
            className="spotlight-card w-full shrink-0 rounded-[22px] border border-[#222222] bg-[#0e0e0e] p-2 lg:w-[440px]"
          >
            <div className="portrait-studio-bg relative aspect-[4/4.6] w-full overflow-hidden rounded-[16px]">
              <img
                src={SITE_INFO.aboutProfileImage}
                alt={SITE_INFO.aboutProfileAlt}
                width={714}
                height={1089}
                className="h-full w-full object-contain object-bottom px-4 pt-6"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/65 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute right-4 bottom-4 left-4 rounded-[14px] border border-[#222222] bg-[#0e0e0e]/95 px-5 py-4 backdrop-blur-sm">
                <p className="font-mono text-[11px] text-[#888888] uppercase">{t.hero.role}</p>
                <p className="mt-1 font-mono text-[12px] text-[#ff5602] uppercase">
                  {SITE_INFO.fullName}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach & Philosophy */}
      <section className="mx-auto w-full max-w-[1360px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <div className="reveal-grid grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="spotlight-card rounded-[20px] border border-[#222222] bg-[#0e0e0e] p-8 md:p-10">
              <p className="mb-3 font-mono text-[12px] text-[#ff5602] uppercase">{a.approachTag}</p>
              <h2 className="text-case-h3 mb-4">{a.approachTitle}</h2>
              <p className="font-body text-[15px] leading-[1.7] text-[#cccccc]">{a.approachBody}</p>
            </div>
            <div className="spotlight-card rounded-[20px] border border-[#222222] bg-[#0e0e0e] p-8 md:p-10">
              <p className="mb-3 font-mono text-[12px] text-[#ff5602] uppercase">
                {a.philosophyTag}
              </p>
              <h2 className="text-case-h3 mb-4">{a.philosophyTitle}</h2>
              <p className="font-body text-[15px] leading-[1.7] text-[#cccccc]">
                {a.philosophyBody}
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Platforms & Technologies */}
      <section className="mx-auto w-full max-w-[1360px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <div className="mb-10">
            <Badge className="mb-5">{a.platformsBadge}</Badge>
            <h2 className="text-section-h2 mb-3">{a.platformsTitle}</h2>
            <p className="max-w-[580px] font-body text-[16px] leading-[1.6] text-[#cccccc]">
              {a.platformsSubtitle}
            </p>
          </div>
          <div className="reveal-grid grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {PLATFORMS.map((platform, idx) => (
              <div
                key={platform}
                className="spotlight-card flex flex-col justify-between gap-4 rounded-[16px] border border-[#222222] bg-[#0e0e0e] p-6 transition-colors hover:border-[#ff5602]/60"
              >
                <span className="font-mono text-[11px] text-[#ff5602]">0{idx + 1}</span>
                <span className="font-display text-[22px] font-semibold tracking-[-0.01em] text-[#eaeaea]">
                  {platform}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Working Process */}
      <section className="mx-auto w-full max-w-[1360px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <div className="mb-10">
            <Badge className="mb-5">{a.processBadge}</Badge>
            <h2 className="text-section-h2 mb-3">{a.processTitle}</h2>
            <p className="max-w-[580px] font-body text-[16px] leading-[1.6] text-[#cccccc]">
              {a.processSubtitle}
            </p>
          </div>

          <div className="spotlight-card no-spotlight-tilt overflow-hidden rounded-[20px] border border-[#222222] bg-[#0e0e0e]">
            {a.processSteps.map((step, idx) => (
              <div
                key={step.title}
                className={`flex flex-col gap-4 p-7 md:flex-row md:items-center md:gap-10 md:p-9 ${
                  idx !== a.processSteps.length - 1 ? 'border-b border-[#222222]' : ''
                }`}
              >
                <span className="shrink-0 font-mono text-[14px] font-bold text-[#ff5602]">
                  0{idx + 1} /
                </span>
                <h3 className="text-card-h4 md:w-[300px] md:shrink-0">{step.title}</h3>
                <p className="font-body text-[15px] leading-[1.6] text-[#cccccc]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Professional Values */}
      <section className="mx-auto w-full max-w-[1360px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Badge className="mb-5">{a.valuesBadge}</Badge>
              <h2 className="text-section-h2">{a.valuesTitle}</h2>
            </div>
            <ButtonLink to="/projects" variant="outline">
              {a.viewProjects}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="reveal-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {a.values.map((val, idx) => (
              <div
                key={val.title}
                className="spotlight-card rounded-[20px] border border-[#222222] bg-[#0e0e0e] p-8"
              >
                <p className="mb-4 font-mono text-[12px] text-[#ff5602]">0{idx + 1} /</p>
                <h3 className="text-card-h4 mb-3">{val.title}</h3>
                <p className="font-body text-[14px] leading-[1.6] text-[#cccccc]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  )
}
