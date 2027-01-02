import { useEffect, useRef, useState, type MouseEvent, type WheelEvent } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Badge } from '../components/Badge'
import { Breadcrumb } from '../components/Breadcrumb'
import { ButtonLink } from '../components/Button'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectScreenshotsShowcase } from '../components/ProjectScreenshotsShowcase'
import { Seo } from '../components/Seo'
import { useLanguage } from '../context/LanguageContext'
import { useProjects } from '../context/ProjectsContext'
import { PROJECT_DETAIL_TRANSLATIONS } from '../data/projectDetailTranslations'
import { SITE_INFO } from '../data/siteData'
import { useTranslatedStrings } from '../lib/autoTranslate'
import { NotFoundPage } from './NotFoundPage'

export function ProjectDetailPage() {
  const { lang, t, c } = useLanguage()
  const { loading, getProjectBySlug, getAdjacentProjects } = useProjects()
  const pu = c.projectsUi
  const { slug } = useParams<{ slug: string }>()
  const project = slug ? getProjectBySlug(slug) : undefined

  // Floating "Scroll Now" cursor badge state for main cover image
  const coverBoxRef = useRef<HTMLDivElement | null>(null)
  const scrollIdleTimerRef = useRef<number | null>(null)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [cursorInside, setCursorInside] = useState(false)
  const [isScrollingCover, setIsScrollingCover] = useState(false)

  useEffect(() => {
    return () => {
      if (scrollIdleTimerRef.current) {
        window.clearTimeout(scrollIdleTimerRef.current)
      }
    }
  }, [])

  const labels = {
    en: {
      liveWebsite: 'LIVE WEBSITE',
      client: 'CLIENT',
      role: 'ROLE',
      year: 'YEAR',
      stack: 'STACK',
      status: 'STATUS',
      placeholderPrefix: 'EDITABLE PLACEHOLDER:',
      placeholderSuffix: 'Replace this slot from /admin with your real project details when ready.',
      scrollHint: 'Scroll to view full page',
      scrollNow: 'Scroll Now ↓',
      overviewHeading: 'Project Overview',
      challengeHeading: 'Project Challenge',
      solutionHeading: 'The Solution',
      resultLabel: 'Result',
      servicesHeading: 'Services Provided',
      techHeading: 'Technologies Used',
      ctaHeading: 'Need a similar website?',
      ctaDesc: "Let's discuss your goals and build a clean, fast website tailored to your business.",
    },
    bn: {
      liveWebsite: 'লাইভ ওয়েবসাইট',
      client: 'ক্লায়েন্ট',
      role: 'ভূমিকা',
      year: 'সাল',
      stack: 'প্রযুক্তি',
      status: 'স্ট্যাটাস',
      placeholderPrefix: 'এডিটেবল প্লেসহোল্ডার:',
      placeholderSuffix: 'প্রস্তুত হলে /admin ড্যাশবোর্ড থেকে আপনার আসল প্রজেক্টের তথ্য দিয়ে পরিবর্তন করুন।',
      scrollHint: 'পুরো পেজ দেখতে স্ক্রল করুন',
      scrollNow: 'স্ক্রল করুন ↓',
      overviewHeading: 'প্রজেক্ট পরিচিতি',
      challengeHeading: 'প্রজেক্টের চ্যালেঞ্জ',
      solutionHeading: 'সমাধান',
      resultLabel: 'ফলাফল',
      servicesHeading: 'প্রদত্ত সার্ভিসসমূহ',
      techHeading: 'ব্যবহৃত প্রযুক্তি',
      ctaHeading: 'এরকম একটি ওয়েবসাইট দরকার?',
      ctaDesc: 'চলুন আপনার প্রয়োজন নিয়ে আলোচনা করি এবং ব্যবসার জন্য একটি আধুনিক ও দ্রুত ওয়েবসাইট তৈরি করি।',
    },
    es: {
      liveWebsite: 'SITIO EN VIVO',
      client: 'CLIENTE',
      role: 'ROL',
      year: 'AÑO',
      stack: 'TECNOLOGÍA',
      status: 'ESTADO',
      placeholderPrefix: 'PLANTILLA EDITABLE:',
      placeholderSuffix: 'Reemplaza este espacio desde /admin con los datos reales de tu proyecto.',
      scrollHint: 'Desplázate para ver la página completa',
      scrollNow: 'Desliza Ahora ↓',
      overviewHeading: 'Resumen del Proyecto',
      challengeHeading: 'El Desafío',
      solutionHeading: 'La Solución',
      resultLabel: 'Resultado',
      servicesHeading: 'Servicios Realizados',
      techHeading: 'Tecnologías Utilizadas',
      ctaHeading: '¿Necesitas un sitio web similar?',
      ctaDesc: 'Hablemos de tus objetivos y construyamos un sitio limpio y rápido para tu negocio.',
    },
    fr: {
      liveWebsite: 'SITE EN LIGNE',
      client: 'CLIENT',
      role: 'RÔLE',
      year: 'ANNÉE',
      stack: 'TECHNOLOGIE',
      status: 'STATUT',
      placeholderPrefix: 'MODÈLE MODIFIABLE :',
      placeholderSuffix: 'Remplacez cet emplacement depuis /admin par les détails de votre vrai projet.',
      scrollHint: 'Faites défiler pour voir toute la page',
      scrollNow: 'Faites Défiler ↓',
      overviewHeading: 'Aperçu du Projet',
      challengeHeading: 'Le Défi',
      solutionHeading: 'La Solution',
      resultLabel: 'Résultat',
      servicesHeading: 'Services Fournis',
      techHeading: 'Technologies Utilisées',
      ctaHeading: 'Besoin d’un site similaire ?',
      ctaDesc: 'Discutons de vos objectifs pour créer un site moderne, rapide et adapté à votre activité.',
    },
  }[lang]

  // Auto-translate dynamic admin-created (non-placeholder) projects from BN/EN into the selected language
  const shouldAutoTranslate = Boolean(project && !project.isPlaceholder)
  const rawList = project
    ? [
        project.title,
        project.badgeLabel,
        project.shortDescription,
        project.metadata.client,
        project.metadata.role,
        project.metadata.year,
        project.metadata.stack,
        project.metadata.status,
        project.overview,
        project.approach,
        project.approachQuote,
        project.outcome,
        ...project.goals,
        ...project.challenges,
        ...project.contributions,
        ...project.keyFeatures,
        ...project.galleryImages.map((g) => g.caption),
      ]
    : []
  const translatedList = useTranslatedStrings(rawList, lang, shouldAutoTranslate)

  const { prev, next, more } = project
    ? getAdjacentProjects(project.slug)
    : { prev: undefined, next: undefined, more: [] }
  const adjTitles = useTranslatedStrings(
    [prev?.title ?? '', next?.title ?? ''],
    lang,
    Boolean(project && ((prev && !prev.isPlaceholder) || (next && !next.isPlaceholder)))
  )

  if (!project && loading) {
    return (
      <section className="mx-auto flex min-h-[60vh] w-full max-w-[1360px] items-center justify-center px-5 pt-[124px] pb-20 md:px-10">
        <p className="font-mono text-[13px] tracking-[-0.02em] text-[#888888] uppercase">
          {t.common.loading}...
        </p>
      </section>
    )
  }

  if (!project) {
    return <NotFoundPage />
  }

  const localizedDetail =
    project.isPlaceholder && lang !== 'en'
      ? PROJECT_DETAIL_TRANSLATIONS[lang]?.[project.slug]
      : undefined

  let view = {
    title: localizedDetail?.title ?? project.title,
    badgeLabel: localizedDetail?.badgeLabel ?? project.badgeLabel,
    shortDescription: localizedDetail?.shortDescription ?? project.shortDescription,
    metadata: localizedDetail?.metadata ?? project.metadata,
    overview: localizedDetail?.overview ?? project.overview,
    goals: localizedDetail?.goals ?? project.goals,
    challenges: localizedDetail?.challenges ?? project.challenges,
    contributions: localizedDetail?.contributions ?? project.contributions,
    approach: localizedDetail?.approach ?? project.approach,
    approachQuote: localizedDetail?.approachQuote ?? project.approachQuote,
    keyFeatures: localizedDetail?.keyFeatures ?? project.keyFeatures,
    outcome: localizedDetail?.outcome ?? project.outcome,
    galleryImages: project.galleryImages.map((img, idx) => ({
      ...img,
      caption: localizedDetail?.galleryCaptions[idx] ?? img.caption,
    })),
  }

  if (shouldAutoTranslate && translatedList.length === rawList.length) {
    const goalsStart = 12
    const challengesStart = goalsStart + project.goals.length
    const contributionsStart = challengesStart + project.challenges.length
    const featuresStart = contributionsStart + project.contributions.length
    const captionsStart = featuresStart + project.keyFeatures.length

    view = {
      title: translatedList[0] ?? project.title,
      badgeLabel: translatedList[1] ?? project.badgeLabel,
      shortDescription: translatedList[2] ?? project.shortDescription,
      metadata: {
        client: translatedList[3] ?? project.metadata.client,
        role: translatedList[4] ?? project.metadata.role,
        year: translatedList[5] ?? project.metadata.year,
        stack: translatedList[6] ?? project.metadata.stack,
        status: translatedList[7] ?? project.metadata.status,
      },
      overview: translatedList[8] ?? project.overview,
      approach: translatedList[9] ?? project.approach,
      approachQuote: translatedList[10] ?? project.approachQuote,
      outcome: translatedList[11] ?? project.outcome,
      goals: translatedList.slice(goalsStart, challengesStart),
      challenges: translatedList.slice(challengesStart, contributionsStart),
      contributions: translatedList.slice(contributionsStart, featuresStart),
      keyFeatures: translatedList.slice(featuresStart, captionsStart),
      galleryImages: project.galleryImages.map((img, idx) => ({
        ...img,
        caption: translatedList[captionsStart + idx] ?? img.caption,
      })),
    }
  }

  const getAdjacentTitle = (
    item: { slug: string; title: string; isPlaceholder: boolean },
    index: 0 | 1
  ) => {
    if (item.isPlaceholder && lang !== 'en') {
      return (
        PROJECT_DETAIL_TRANSLATIONS[lang]?.[item.slug]?.title ??
        c.projectCards[item.slug]?.title ??
        item.title
      )
    }
    if (!item.isPlaceholder && adjTitles[index]) {
      return adjTitles[index]
    }
    return item.title
  }

  const handleCoverMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = coverBoxRef.current?.getBoundingClientRect()
    if (!rect) return
    setCursorPos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  const handleCoverWheel = (e: WheelEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const maxScroll = el.scrollHeight - el.clientHeight
    if (maxScroll <= 2) return
    const scrollingDown = e.deltaY > 0
    const atBottom = el.scrollTop >= maxScroll - 2
    const atTop = el.scrollTop <= 2
    // Keep scroll inside cover image only while it can still scroll in that direction
    if ((scrollingDown && !atBottom) || (!scrollingDown && !atTop)) {
      e.stopPropagation()
    }
  }

  const handleCoverScroll = () => {
    setIsScrollingCover(true)
    if (scrollIdleTimerRef.current) {
      window.clearTimeout(scrollIdleTimerRef.current)
    }
    scrollIdleTimerRef.current = window.setTimeout(() => {
      setIsScrollingCover(false)
    }, 850)
  }

  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_INFO.portfolioUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_INFO.portfolioUrl}/projects` },
      {
        '@type': 'ListItem',
        position: 3,
        name: view.title,
        item: `${SITE_INFO.portfolioUrl}/projects/${project.slug}`,
      },
    ],
  }

  const workSchema = {
    '@type': 'CreativeWork',
    name: view.title,
    description: view.shortDescription,
    url: `${SITE_INFO.portfolioUrl}/projects/${project.slug}`,
    author: {
      '@type': 'Person',
      name: SITE_INFO.fullName,
    },
  }

  const metadataRows = [
    { label: labels.client, value: view.metadata.client },
    { label: labels.role, value: view.metadata.role },
    { label: labels.year, value: view.metadata.year },
    { label: labels.stack, value: view.metadata.stack },
    { label: labels.status, value: view.metadata.status },
  ]

  return (
    <>
      <Seo
        title={`${view.title} | ${SITE_INFO.fullName}`}
        description={view.shortDescription}
        path={`/projects/${project.slug}`}
        type="article"
        schema={[breadcrumbSchema, workSchema]}
      />

      {/* Exact Framer Project Detail Hero Split */}
      <article className="mx-auto w-full max-w-[1360px] px-5 pt-[124px] pb-16 md:px-10 md:pt-[152px]">
        <Breadcrumb
          items={[
            { label: t.nav.home, to: '/' },
            { label: t.nav.projects, to: '/projects' },
            { label: view.title },
          ]}
        />

        <div className="mb-10 flex flex-col justify-between gap-10 lg:mb-14 lg:flex-row lg:items-end">
          <div className="max-w-[700px] space-y-5">
            <Badge>{view.badgeLabel}</Badge>
            <h1 className="text-hero-h1">{view.title}</h1>
            <p className="font-body text-[17px] leading-[1.6] tracking-[-0.02em] text-[#cccccc]">
              {view.shortDescription}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {project.liveUrl && (
                <ButtonLink to={project.liveUrl} variant="primary" external>
                  {labels.liveWebsite}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              )}
              <ButtonLink to="/projects" variant="outline">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {t.common.backToProjects}
              </ButtonLink>
            </div>
          </div>

          {/* 5-Row Hairline Metadata Table (matching reference) */}
          <dl className="w-full shrink-0 lg:w-[360px]">
            {metadataRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 border-b border-[#222222] py-3.5 font-mono text-[12px] tracking-[-0.02em] uppercase"
              >
                <dt className="text-[#888888]">{row.label}</dt>
                <dd className="text-right text-[#eaeaea]">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Large Isolated-Scroll Full-Page Cover Showcase with floating "Scroll Now" cursor badge */}
        <div
          data-scroll-parallax="-22"
          className="mb-14 overflow-hidden rounded-[20px] border border-[#222222] bg-[#0e0e0e] md:mb-20"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#222222] px-5 py-2.5 font-mono text-[11px] text-[#888888] uppercase">
            <span className="truncate">// {view.title}</span>
            <div className="flex items-center gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#eaeaea] transition-colors hover:text-[#ff5602]"
                >
                  {labels.liveWebsite}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <span className="text-[#ff5602]">{labels.scrollHint}</span>
            </div>
          </div>

          <div
            ref={coverBoxRef}
            onMouseEnter={() => setCursorInside(true)}
            onMouseLeave={() => {
              setCursorInside(false)
              setIsScrollingCover(false)
            }}
            onMouseMove={handleCoverMouseMove}
            className="relative"
          >
            {/* Floating Mouse-Follower "Scroll Now" Badge (hidden while actively scrolling) */}
            {cursorInside && !isScrollingCover && (
              <div
                aria-hidden="true"
                style={{
                  transform: `translate3d(${cursorPos.x + 14}px, ${cursorPos.y - 36}px, 0)`,
                }}
                className="pointer-events-none absolute top-0 left-0 z-20 hidden rounded-full border border-[#ff5602]/70 bg-[#0e0e0e]/90 px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.02em] text-[#ff5602] uppercase shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md md:block"
              >
                {labels.scrollNow}
              </div>
            )}

            <div
              onWheel={handleCoverWheel}
              onScroll={handleCoverScroll}
              className="max-h-[520px] w-full overflow-y-auto overscroll-auto bg-[#050505] md:max-h-[680px]"
            >
              <img
                src={project.coverImage}
                alt={project.coverAlt}
                width={1200}
                height={700}
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>

        {/* Simple, Client-Friendly Editorial Column */}
        <div className="mx-auto max-w-[800px] space-y-12">
          {/* 1. Project Overview */}
          <section className="space-y-3">
            <h2 className="text-case-h3">{labels.overviewHeading}</h2>
            <p className="font-body text-[16px] leading-[1.75] tracking-[-0.01em] text-[#cccccc]">
              {view.overview}
            </p>
          </section>

          {/* 2. Project Challenge */}
          {view.challenges.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-case-h3">{labels.challengeHeading}</h2>
              <ul className="spotlight-card no-spotlight-tilt space-y-3 rounded-[16px] border border-[#222222] bg-[#0e0e0e] p-6 font-body text-[15px] leading-[1.65] text-[#cccccc]">
                {view.challenges.map((ch) => (
                  <li key={ch} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff5602]"
                      aria-hidden="true"
                    />
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 3. The Solution (+ compact Result highlight) */}
          <section className="space-y-5">
            <h2 className="text-case-h3">{labels.solutionHeading}</h2>
            <p className="font-body text-[16px] leading-[1.75] text-[#cccccc]">
              {view.approach}
            </p>
            {view.outcome && (
              <div className="rounded-[14px] border border-[#ff5602]/35 bg-[#ff5602]/10 px-5 py-4">
                <p className="mb-1 font-mono text-[11px] font-bold tracking-[0.04em] text-[#ff5602] uppercase">
                  {labels.resultLabel}
                </p>
                <p className="font-body text-[14px] leading-[1.65] text-[#eaeaea]">
                  {view.outcome}
                </p>
              </div>
            )}
          </section>

          {/* 4 & 5. Services Provided & Technologies Used (compact 2-column cards) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <section className="spotlight-card no-spotlight-tilt space-y-4 rounded-[18px] border border-[#222222] bg-[#0e0e0e] p-6">
              <h2 className="font-display text-[22px] font-semibold text-[#eaeaea]">
                {labels.servicesHeading}
              </h2>
              <ul className="space-y-2.5 font-body text-[14px] leading-[1.55] text-[#cccccc]">
                {(view.contributions.length > 0 ? view.contributions : view.keyFeatures).map(
                  (item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="font-mono text-[#ff5602]" aria-hidden="true">
                        +
                      </span>
                      <span>{item}</span>
                    </li>
                  )
                )}
              </ul>
            </section>

            <section className="spotlight-card no-spotlight-tilt space-y-4 rounded-[18px] border border-[#222222] bg-[#0e0e0e] p-6">
              <h2 className="font-display text-[22px] font-semibold text-[#eaeaea]">
                {labels.techHeading}
              </h2>
              <div className="flex flex-wrap gap-2">
                {view.metadata.stack
                  .split(/[,|·]+/)
                  .map((tech: string) => tech.trim())
                  .filter(Boolean)
                  .map((tech: string) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#222222] bg-[#050505] px-3.5 py-1.5 font-mono text-[12px] text-[#eaeaea]"
                    >
                      {tech}
                    </span>
                  ))}
              </div>
            </section>
          </div>

          {/* Cinematic Project Screenshots Showcase + Side-by-Side Scrollable Grid */}
          {view.galleryImages.length > 0 && (
            <ProjectScreenshotsShowcase
              heading={pu.screenshotsHeading}
              screenshots={view.galleryImages}
              lang={lang}
              scrollHint={labels.scrollHint}
            />
          )}

          {/* Compact CTA Box */}
          <section className="spotlight-card no-spotlight-tilt flex flex-col items-start justify-between gap-5 rounded-[20px] border border-[#ff5602]/40 bg-[#0e0e0e] p-7 sm:flex-row sm:items-center md:p-8">
            <div className="space-y-1.5">
              <h2 className="font-display text-[26px] font-semibold leading-tight text-[#eaeaea]">
                {labels.ctaHeading}
              </h2>
              <p className="max-w-[440px] font-body text-[14px] leading-[1.6] text-[#cccccc]">
                {labels.ctaDesc}
              </p>
            </div>
            <ButtonLink to="/contact" variant="primary" className="shrink-0">
              {t.nav.startProject}
            </ButtonLink>
          </section>

          {/* Prev / Next Navigation */}
          <div className="grid grid-cols-1 gap-4 border-t border-[#222222] pt-10 sm:grid-cols-2">
            {prev && (
              <Link
                to={`/projects/${prev.slug}`}
                className="spotlight-card group rounded-[16px] border border-[#222222] bg-[#0e0e0e] p-5 transition-colors hover:border-[#ff5602]"
              >
                <span className="mb-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#888888] uppercase">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  {pu.prevProject}
                </span>
                <p className="font-display text-[17px] font-medium text-[#eaeaea] group-hover:text-[#ff5602]">
                  {getAdjacentTitle(prev, 0)}
                </p>
              </Link>
            )}
            {next && (
              <Link
                to={`/projects/${next.slug}`}
                className="spotlight-card group rounded-[16px] border border-[#222222] bg-[#0e0e0e] p-5 text-left transition-colors hover:border-[#ff5602] sm:text-right"
              >
                <span className="mb-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#888888] uppercase">
                  {pu.nextProject}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <p className="font-display text-[17px] font-medium text-[#eaeaea] group-hover:text-[#ff5602]">
                  {getAdjacentTitle(next, 1)}
                </p>
              </Link>
            )}
          </div>
        </div>

        {/* More Works */}
        <section className="mt-20 border-t border-[#222222] pt-16">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-section-h2">{pu.moreWorks}</h2>
            <ButtonLink to="/projects" variant="outline">
              {t.work.viewAll}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="reveal-grid grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {more.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </section>
      </article>
    </>
  )
}
