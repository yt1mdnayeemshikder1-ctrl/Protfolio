import { useEffect, useRef } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Layers,
  Layout,
  MessageSquare,
  MonitorSmartphone,
  Sparkles,
  Target,
  Wrench,
  Zap,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../components/Badge'
import { ButtonLink } from '../components/Button'
import { FaqSection } from '../components/FaqSection'
import { Marquee } from '../components/Marquee'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { WindowDots } from '../components/WindowDots'
import { useLanguage } from '../context/LanguageContext'
import { useProjects } from '../context/ProjectsContext'
import { LOCALIZED_AUTHOR_NAME } from '../data/projectDetailTranslations'
import {
  BENEFITS,
  FAQ_ITEMS,
  SITE_INFO,
  TESTIMONIALS,
  type BenefitItem,
} from '../data/siteData'

function BenefitIcon({ type }: { type: BenefitItem['icon'] }) {
  const cls = 'h-5 w-5 text-[#ff5602]'
  switch (type) {
    case 'target':
      return <Target className={cls} aria-hidden="true" />
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />
    case 'monitor':
      return <MonitorSmartphone className={cls} aria-hidden="true" />
    case 'layout':
      return <Layout className={cls} aria-hidden="true" />
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />
    case 'message':
      return <MessageSquare className={cls} aria-hidden="true" />
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />
  }
}

export function HomePage() {
  const { lang, t, c } = useLanguage()
  const { projects } = useProjects()
  const featuredProjects = projects.slice(0, 6)
  const heroRef = useRef<HTMLElement | null>(null)
  const heroBgRef = useRef<HTMLDivElement | null>(null)
  const heroTextRef = useRef<HTMLDivElement | null>(null)
  const heroPortraitRef = useRef<HTMLDivElement | null>(null)
  const heroContentRef = useRef<HTMLDivElement | null>(null)
  const heroSpotRef = useRef<HTMLDivElement | null>(null)
  const wordLeftMouseRef = useRef<HTMLDivElement | null>(null)
  const wordRightMouseRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    // Silky-smooth lerped scroll parallax for Hero (backdrop, name, portrait, CTAs)
    let scrollRafId = 0
    let targetScrollY = window.scrollY
    let smoothScrollY = window.scrollY

    const applyHeroScroll = () => {
      const hero = heroRef.current
      if (!hero) {
        scrollRafId = 0
        return
      }
      smoothScrollY += (targetScrollY - smoothScrollY) * 0.14
      const height = hero.offsetHeight || window.innerHeight
      const p = Math.max(0, Math.min(1, smoothScrollY / height))

      if (heroBgRef.current) {
        heroBgRef.current.style.transform = `translate3d(0, ${(p * 110).toFixed(1)}px, 0) scale(${(1 + p * 0.08).toFixed(3)})`
        heroBgRef.current.style.opacity = `${(1 - p * 0.5).toFixed(3)}`
      }
      if (heroTextRef.current) {
        heroTextRef.current.style.transform = `translate3d(0, ${(p * -88).toFixed(1)}px, 0) scale(${(1 + p * 0.06).toFixed(3)})`
        heroTextRef.current.style.opacity = `${Math.max(0, 1 - p * 1.2).toFixed(3)}`
      }
      if (heroPortraitRef.current) {
        heroPortraitRef.current.style.transform = `translate3d(0, ${(p * 96).toFixed(1)}px, 0) scale(${(1 - p * 0.09).toFixed(3)})`
        heroPortraitRef.current.style.opacity = `${Math.max(0, 1 - p * 0.92).toFixed(3)}`
      }
      if (heroContentRef.current) {
        heroContentRef.current.style.transform = `translate3d(0, ${(p * -48).toFixed(1)}px, 0)`
        heroContentRef.current.style.opacity = `${Math.max(0, 1 - p * 1.4).toFixed(3)}`
      }

      if (Math.abs(targetScrollY - smoothScrollY) > 0.35) {
        scrollRafId = window.requestAnimationFrame(applyHeroScroll)
      } else {
        scrollRafId = 0
      }
    }

    const onScroll = () => {
      targetScrollY = window.scrollY
      if (!scrollRafId) {
        scrollRafId = window.requestAnimationFrame(applyHeroScroll)
      }
    }

    applyHeroScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    // Smooth mouse-follow magnetic + 3D tilt animation for NAYEEM & SHIKDER (pointer: fine only)
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    const heroEl = heroRef.current
    let mouseRafId = 0
    let targetX = 0
    let targetY = 0
    let currX = 0
    let currY = 0
    let spotX = 50
    let spotY = 40
    let targetSpotX = 50
    let targetSpotY = 40
    let hovering = false

    const animateMouse = () => {
      currX += (targetX - currX) * 0.1
      currY += (targetY - currY) * 0.1
      spotX += (targetSpotX - spotX) * 0.12
      spotY += (targetSpotY - spotY) * 0.12

      if (wordLeftMouseRef.current) {
        const tx = currX * 16
        const ty = currY * 11
        const rx = currY * -6
        const ry = currX * 7
        const sc = hovering ? 1.02 : 1
        wordLeftMouseRef.current.style.transform = `perspective(900px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${sc})`
      }

      if (wordRightMouseRef.current) {
        const tx = currX * 20
        const ty = currY * -9
        const rx = currY * -6
        const ry = currX * 7
        const sc = hovering ? 1.02 : 1
        wordRightMouseRef.current.style.transform = `perspective(900px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${sc})`
      }

      if (heroSpotRef.current) {
        heroSpotRef.current.style.background = `radial-gradient(420px circle at ${spotX.toFixed(1)}% ${spotY.toFixed(1)}%, rgba(255, 118, 42, 0.28) 0%, rgba(255, 86, 2, 0.08) 42%, transparent 72%)`
        heroSpotRef.current.style.opacity = hovering ? '1' : '0'
      }

      const settled =
        Math.abs(targetX - currX) < 0.002 &&
        Math.abs(targetY - currY) < 0.002 &&
        Math.abs(targetSpotX - spotX) < 0.05 &&
        Math.abs(targetSpotY - spotY) < 0.05

      if (!settled) {
        mouseRafId = window.requestAnimationFrame(animateMouse)
      } else {
        mouseRafId = 0
      }
    }

    const startMouseLoop = () => {
      if (!mouseRafId) {
        mouseRafId = window.requestAnimationFrame(animateMouse)
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!heroEl) return
      const rect = heroEl.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      targetX = Math.max(-1, Math.min(1, nx))
      targetY = Math.max(-1, Math.min(1, ny))
      targetSpotX = ((e.clientX - rect.left) / rect.width) * 100
      targetSpotY = ((e.clientY - rect.top) / rect.height) * 100
      hovering = true
      startMouseLoop()
    }

    const handleMouseLeave = () => {
      targetX = 0
      targetY = 0
      hovering = false
      startMouseLoop()
    }

    if (isFinePointer && heroEl) {
      heroEl.addEventListener('mousemove', handleMouseMove, { passive: true })
      heroEl.addEventListener('mouseleave', handleMouseLeave)
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (isFinePointer && heroEl) {
        heroEl.removeEventListener('mousemove', handleMouseMove)
        heroEl.removeEventListener('mouseleave', handleMouseLeave)
      }
      if (scrollRafId) window.cancelAnimationFrame(scrollRafId)
      if (mouseRafId) window.cancelAnimationFrame(mouseRafId)
    }
  }, [])

  const faqSchema = {
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  const serviceSchema = {
    '@type': 'ProfessionalService',
    name: `${SITE_INFO.fullName} — ${SITE_INFO.title}`,
    url: SITE_INFO.portfolioUrl,
    email: SITE_INFO.email,
    description: SITE_INFO.heroDescription,
    sameAs: SITE_INFO.socials.map((s) => s.url),
  }

  return (
    <>
      <Seo
        title={`${SITE_INFO.fullName} | ${SITE_INFO.title}`}
        description="Portfolio of MD. Nayeem Shikder, a Web Developer & Web Solutions Specialist building modern, responsive websites with WordPress, Shopify, Webflow, Wix, Squarespace, Framer, and custom development."
        path="/"
        schema={[serviceSchema, faqSchema]}
      />

      {/* A. HERO SECTION — Editorial Full-Width Portrait Composition with Scroll Parallax */}
      <section
        ref={heroRef}
        data-hero-surface="true"
        className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-x-clip overflow-y-hidden bg-[#050505] pt-[84px] sm:h-[min(100svh,880px)] sm:min-h-[760px] md:h-[min(100svh,960px)] md:min-h-[820px] lg:h-[min(100svh,880px)] lg:min-h-[680px]"
      >
        {/* Layered Burnt-Orange Radial Glow & Starry Backdrop */}
        <div
          ref={heroBgRef}
          className="pointer-events-none absolute inset-0 will-change-transform"
          aria-hidden="true"
        >
          <div
            className="hero-backdrop-glow absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 52% 62% at 6% 36%, rgba(255, 92, 10, 0.92) 0%, rgba(168, 48, 4, 0.42) 44%, transparent 78%), radial-gradient(ellipse 52% 64% at 96% 34%, rgba(255, 92, 10, 0.85) 0%, rgba(155, 42, 4, 0.38) 46%, transparent 78%), radial-gradient(ellipse 56% 52% at 50% 42%, rgba(120, 42, 12, 0.42) 0%, transparent 72%)',
            }}
          />
          <div className="hero-stars absolute inset-0 opacity-75" />
          {/* Interactive warm orange spotlight following mouse */}
          <div
            ref={heroSpotRef}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500"
          />
        </div>
        {/* Subtle top vignette for crisp transparent-header legibility */}
        <div
          className="hero-top-vignette pointer-events-none absolute inset-x-0 top-0 h-[120px] bg-gradient-to-b from-[#050505]/40 via-[#050505]/12 to-transparent"
          aria-hidden="true"
        />
        {/* Subtle dark scrim behind Hero text in Day Mode so white headline stays ultra crisp */}
        <div
          className="hero-cta-scrim pointer-events-none absolute inset-x-0 bottom-[60px] z-[21] h-[220px]"
          aria-hidden="true"
        />
        {/* Bottom transition into Selected Works (adapts cleanly to Night or Day mode) */}
        <div
          className="hero-bottom-fade pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[260px] bg-gradient-to-t from-[#050505] via-[#050505]/85 to-transparent md:h-[240px]"
          aria-hidden="true"
        />

        {/* Giant Infinite-Animated Split Name Strictly Inside 1360px Container */}
        <div
          ref={heroTextRef}
          className="pointer-events-none absolute inset-x-0 top-[11.5%] z-10 mx-auto w-full max-w-[1360px] px-5 will-change-transform sm:top-auto sm:bottom-[490px] md:bottom-[565px] md:px-10 lg:top-[23%] lg:bottom-auto"
        >
          <div className="mx-auto flex w-full flex-col items-center lg:items-stretch">
            <p className="hero-hi-label mb-1.5 w-full text-center font-condensed text-[20px] font-medium tracking-[0.04em] text-[#f3f3f3] uppercase sm:text-[24px] md:mb-2 md:text-left md:text-[26px] lg:text-[30px]">
              {t.hero.hiIam}
            </p>

            {/* Mobile (<640px): bold stacked pair above portrait */}
            <div className="flex w-full flex-col items-center gap-0.5 select-none sm:hidden">
              <span className="hero-name-wordmark hero-word-left block whitespace-nowrap text-[clamp(3.6rem,20.5vw,5.2rem)]">
                NAYEEM
              </span>
              <span className="hero-name-wordmark hero-word-right block whitespace-nowrap text-[clamp(3.4rem,19vw,4.9rem)]">
                SHIKDER
              </span>
            </div>

            {/* Tablet, Laptop, Desktop & 1920px+ (>=640px): strictly contained inside max-w-[1360px] */}
            <div className="hidden w-full items-center justify-between select-none sm:flex">
              <div className="flex flex-1 justify-end">
                <div ref={wordLeftMouseRef} className="hero-word-interactive">
                  <span className="hero-name-wordmark hero-word-left block whitespace-nowrap text-right text-[clamp(3.6rem,9.8vw,6.2rem)] md:text-[clamp(4.6rem,10vw,7.6rem)] lg:text-[clamp(5.9rem,10.2vw,10.2rem)]">
                    NAYEEM
                  </span>
                </div>
              </div>
              {/* Dedicated center gap reserved for Nayeem's head/face */}
              <span
                className="shrink-0 sm:w-[140px] md:w-[180px] lg:w-[205px] xl:w-[225px]"
                aria-hidden="true"
              />
              <div className="flex flex-1 justify-start">
                <div ref={wordRightMouseRef} className="hero-word-interactive">
                  <span className="hero-name-wordmark hero-word-right block whitespace-nowrap text-left text-[clamp(3.6rem,9.8vw,6.2rem)] md:text-[clamp(4.6rem,10vw,7.6rem)] lg:text-[clamp(5.9rem,10.2vw,10.2rem)]">
                    SHIKDER
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Centered Cutout Portrait Layer */}
        <div
          ref={heroPortraitRef}
          className="pointer-events-none absolute inset-x-0 bottom-[172px] z-20 flex justify-center will-change-transform sm:bottom-[170px] md:bottom-[165px] lg:bottom-0"
        >
          <img
            src={SITE_INFO.heroVisualImage}
            alt={SITE_INFO.heroVisualAlt}
            width={714}
            height={1089}
            fetchPriority="high"
            className="hero-portrait-mask h-[395px] w-auto max-w-none object-contain object-bottom sm:h-[520px] md:h-[640px] lg:h-[min(88vh,790px)]"
          />
        </div>

        {/* Foreground Content Grid */}
        <div
          ref={heroContentRef}
          className="relative z-30 mx-auto w-full max-w-[1360px] px-5 pb-9 will-change-transform md:px-10 md:pb-12"
        >
          <div className="flex flex-col items-center justify-between gap-7 text-center lg:flex-row lg:items-end lg:gap-8 lg:text-left">
            {/* Mobile-only Platform Icon Strip (mirrors reference mobile avatar row cleanly without fake clients) */}
            <div className="flex items-center justify-center lg:hidden">
              <div className="flex items-center -space-x-2">
                {['WP', 'SH', 'WF', 'FR', 'JS'].map((code) => (
                  <span
                    key={code}
                    className="hero-mobile-chip flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#050505] bg-[#191412] font-mono text-[10px] font-bold text-[#eaeaea]"
                  >
                    {code}
                  </span>
                ))}
                <Link
                  to="/services"
                  aria-label="Explore all web development services"
                  className="hero-glass-arrow flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#050505] bg-white text-[#050505] transition-transform hover:scale-105"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Bottom-Left Headline & CTA */}
            <div className="flex max-w-[580px] flex-col items-center lg:items-start">
              <p className="hero-role-label mb-2 inline-flex items-center gap-2 font-body text-[13px] font-medium tracking-[-0.01em] text-[#eaeaea] sm:text-[14px]">
                <Sparkles className="h-3.5 w-3.5 text-[#ff5602]" aria-hidden="true" />
                {t.hero.role}
              </p>

              <h1
                className={`mb-5 text-white ${
                  lang === 'en'
                    ? 'font-condensed text-[clamp(2.65rem,9vw,4rem)] font-medium leading-[0.94] tracking-[-0.015em] lg:text-[clamp(2.85rem,3.6vw,3.85rem)]'
                    : 'font-display text-[clamp(1.9rem,6vw,2.9rem)] font-semibold leading-[1.18] tracking-[-0.02em] lg:text-[clamp(2rem,2.7vw,2.9rem)]'
                }`}
              >
                {t.hero.headlineLine1}
                <br />
                {t.hero.headlineLine2}
              </h1>

              <div className="flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
                <ButtonLink to="/contact" variant="primary" className="w-full sm:w-auto">
                  {t.hero.startProject}
                </ButtonLink>

                <ButtonLink to="/projects" variant="outline" className="w-full sm:w-auto">
                  {t.hero.viewMyWork}
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>

            {/* Bottom-Right Frosted Glass Card (Desktop — 100% honest platform summary) */}
            <div className="hero-glass-card spotlight-card relative hidden w-full max-w-[330px] overflow-hidden rounded-[18px] border border-white/15 bg-[#120e0c]/75 p-5 text-left backdrop-blur-md lg:block">
              <div
                className="hero-glass-glow pointer-events-none absolute inset-x-0 bottom-0 h-[110px]"
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(ellipse 90% 95% at 50% 110%, rgba(255, 86, 2, 0.72) 0%, rgba(180, 52, 4, 0.25) 55%, transparent 80%)',
                }}
              />
              <div className="relative z-10 flex flex-col gap-4">
                <div className="flex items-center -space-x-2">
                  {['WP', 'SH', 'WF', 'FR', 'JS'].map((code) => (
                    <span
                      key={code}
                      className="hero-glass-chip flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#120e0c] bg-[#1e1a18] font-mono text-[10px] font-bold text-[#eaeaea]"
                    >
                      {code}
                    </span>
                  ))}
                  <Link
                    to="/services"
                    aria-label="Explore all services"
                    className="hero-glass-arrow flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#120e0c] bg-white text-[#050505] transition-transform hover:scale-105"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <p className="font-body text-[13px] leading-[1.5] text-[#f2ece8]">
                  {t.hero.cardDesc}
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="hero-glass-badge rounded-full border border-white/20 bg-white/10 px-3 py-1 font-body text-[11px] font-medium text-white backdrop-blur-sm">
                    {t.hero.badge1}
                  </span>
                  <span className="hero-glass-badge rounded-full border border-white/20 bg-white/10 px-3 py-1 font-body text-[11px] font-medium text-white backdrop-blur-sm">
                    {t.hero.badge2}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. SELECTED WORKS SECTION */}
      <section
        id="work"
        className="mx-auto w-full max-w-[1360px] px-5 py-20 md:px-10 md:py-[100px]"
      >
        <Reveal>
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-[60px] md:flex-row md:items-end">
            <div>
              <Badge className="mb-5">{t.work.badge}</Badge>
              <h2 className="text-section-h2 mb-3">{t.work.title}</h2>
              <p className="max-w-[560px] font-body text-[16px] leading-[1.6] tracking-[-0.02em] text-[#cccccc]">
                {t.work.subtitle}
              </p>
            </div>
            <ButtonLink to="/projects" variant="outline">
              {t.work.viewAll}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mb-6 rounded-[14px] border border-[#222222] bg-[#0e0e0e] px-5 py-3 font-mono text-[12px] text-[#888888]">
            <span className="text-[#ff5602]">{t.work.noteLabel}</span> {t.work.noteText}
          </div>

          <div className="reveal-grid grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* ORANGE MARQUEE BANNER (matching reference) */}
      <Marquee />

      {/* C. ABOUT ME PREVIEW SECTION */}
      <section
        id="about"
        className="mx-auto w-full max-w-[1360px] px-5 py-20 md:px-10 md:py-[100px]"
      >
        <Reveal>
          <div className="flex flex-col items-stretch justify-between gap-10 lg:flex-row lg:items-center">
            <div className="flex max-w-[600px] flex-1 flex-col gap-6">
              <div>
                <Badge className="mb-5">{t.about.badge}</Badge>
                <h2 className="text-section-h2">{t.about.title}</h2>
              </div>

              <div className="space-y-5 font-body text-[16px] leading-[1.65] tracking-[-0.02em] text-[#cccccc]">
                <p>{t.about.p1}</p>
                <p>{t.about.p2}</p>
                <p>{t.about.p3}</p>
              </div>

              {/* 3 Pillar Cards matching reference stat-box layout (no fabricated numbers) */}
              <div className="reveal-grid grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
                {c.focusPillars.map((pillar) => (
                  <div
                    key={pillar.code}
                    className="spotlight-card rounded-[16px] border border-[#222222] bg-[#0e0e0e] px-5 py-4"
                  >
                    <p className="font-display text-[24px] font-semibold tracking-[-0.01em] text-[#eaeaea]">
                      {pillar.code}
                    </p>
                    <p className="mt-1 font-mono text-[11px] leading-[1.4] tracking-[-0.01em] text-[#888888] uppercase">
                      {pillar.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <ButtonLink to="/about" variant="outline">
                  {t.about.moreAbout}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>

            {/* Portrait Cutout Frame with continuous smooth scroll parallax */}
            <div
              data-scroll-parallax="-36"
              data-scroll-scale="0.025"
              className="spotlight-card relative w-full shrink-0 overflow-hidden rounded-[22px] border border-[#222222] bg-[#0e0e0e] p-2 lg:w-[460px] xl:w-[500px]"
            >
              <div className="portrait-studio-bg relative aspect-[4/4.6] w-full overflow-hidden rounded-[16px] lg:h-[580px] lg:aspect-auto">
                <img
                  src={SITE_INFO.aboutProfileImage}
                  alt={SITE_INFO.aboutProfileAlt}
                  loading="lazy"
                  width={714}
                  height={1089}
                  className="h-full w-full object-contain object-bottom px-4 pt-6"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-4 rounded-[14px] border border-[#222222] bg-[#0e0e0e]/95 px-5 py-4 backdrop-blur-sm">
                  <div>
                    <p className="font-mono text-[11px] tracking-[-0.02em] text-[#888888] uppercase">
                      {t.about.statusLabel}
                    </p>
                    <p className="font-display text-[22px] font-semibold tracking-[-0.01em] text-[#ff5602] uppercase">
                      {t.about.openForWork}
                    </p>
                  </div>
                  <div className="text-right font-mono text-[11px] text-[#888888] uppercase">
                    <p>{t.about.roleShort}</p>
                    <p className="text-[#cccccc]">{LOCALIZED_AUTHOR_NAME[lang]}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* D. SERVICES PREVIEW SECTION (Sticky 2-col layout matching reference) */}
      <section
        id="services"
        className="mx-auto w-full max-w-[1360px] px-5 py-20 md:px-10 md:py-[100px]"
      >
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-[60px]">
          {/* Sticky Left Heading */}
          <div className="lg:sticky lg:top-[108px] lg:w-[400px] lg:shrink-0">
            <Badge className="mb-5">{t.services.badge}</Badge>
            <h2 className="text-section-h2 mb-4">{t.services.title}</h2>
            <p className="mb-8 font-body text-[16px] leading-[1.6] tracking-[-0.02em] text-[#cccccc]">
              {t.services.subtitle}
            </p>
            <ButtonLink to="/services" variant="outline">
              {t.services.exploreAll}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          {/* Right Sticky Stacking Deck of Orange-Bordered Service Cards */}
          <div className="flex flex-1 flex-col gap-10 pb-8 md:gap-14 lg:pb-12">
            {c.homeServices.map((service, idx) => (
              <div
                key={service.number}
                style={{
                  top: `${108 + idx * 18}px`,
                  zIndex: idx + 1,
                }}
                className="service-stack-card spotlight-card no-spotlight-tilt sticky rounded-[20px] border border-[#ff5602] bg-[#0e0e0e] p-7 shadow-[0_-18px_40px_rgba(0,0,0,0.72)] transition-transform duration-300 md:p-10"
              >
                <p className="mb-3 font-mono text-[13px] font-medium text-[#ff5602]">
                  {service.number}
                </p>
                <h3 className="text-card-h4 mb-3">{service.title}</h3>
                <p className="mb-6 font-body text-[14px] leading-[1.6] tracking-[-0.02em] text-[#cccccc]">
                  {service.description}
                </p>
                <div className="border-t border-[#222222] pt-5">
                  <ul className="space-y-2 font-mono text-[13px] text-[#cccccc]">
                    {service.bullets.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-[#ff5602]" aria-hidden="true">
                          -
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. BENEFITS SECTION (#benefits) */}
      <section
        id="benefits"
        className="mx-auto w-full max-w-[1360px] scroll-mt-[84px] px-5 py-20 md:px-10 md:py-[100px]"
      >
        <Reveal>
          <div className="mb-12 flex flex-col items-center text-center md:mb-[60px]">
            <Badge className="mb-5">{t.benefits.badge}</Badge>
            <h2 className="text-section-h2 mb-4">{t.benefits.title}</h2>
            <p className="max-w-[580px] font-body text-[16px] leading-[1.6] tracking-[-0.02em] text-[#cccccc]">
              {t.benefits.subtitle}
            </p>
          </div>

          <div className="reveal-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((benefit, idx) => {
              const loc = c.benefits[idx] ?? benefit
              return (
                <div
                  key={benefit.id}
                  className={`spotlight-card flex flex-col justify-between gap-8 rounded-[20px] border border-[#222222] bg-[#0e0e0e] p-8 transition-colors hover:border-[#ff5602]/60 md:p-10 ${
                    idx === BENEFITS.length - 1 ? 'sm:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-[#ff5602]/40 bg-[#ff5602]/20">
                    <BenefitIcon type={benefit.icon} />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-card-h4">{loc.title}</h3>
                    <p className="font-body text-[14px] leading-[1.6] tracking-[-0.02em] text-[#cccccc]">
                      {loc.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </section>

      {/* F. TESTIMONIALS SECTION (#testimonials) — Honesty-First Empty State */}
      <section
        id="testimonials"
        className="mx-auto w-full max-w-[1360px] scroll-mt-[84px] px-5 py-20 md:px-10 md:py-[100px]"
      >
        <Reveal>
          <div className="mb-12 flex flex-col items-center text-center md:mb-[60px]">
            <Badge className="mb-5">{t.testimonials.badge}</Badge>
            <h2 className="text-section-h2 mb-4">{t.testimonials.title}</h2>
            <p className="max-w-[560px] font-body text-[16px] leading-[1.6] tracking-[-0.02em] text-[#cccccc]">
              {t.testimonials.subtitle}
            </p>
          </div>

          {TESTIMONIALS.length === 0 ? (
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
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between gap-8 rounded-[20px] border border-[#222222] bg-[#0e0e0e] p-8"
                >
                  <div className="space-y-4">
                    {item.metricTag && (
                      <p className="font-mono text-[12px] text-[#ff5602] uppercase">
                        [ {item.metricTag} ]
                      </p>
                    )}
                    <p className="font-body text-[14px] leading-[1.65] text-[#cccccc]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="border-t border-[#222222] pt-4">
                    <p className="font-display text-[15px] font-medium text-[#eaeaea]">
                      {item.author}
                    </p>
                    <p className="font-mono text-[12px] text-[#888888]">{item.role}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </Reveal>
      </section>

      {/* AEO FAQ SECTION */}
      <FaqSection />
    </>
  )
}
