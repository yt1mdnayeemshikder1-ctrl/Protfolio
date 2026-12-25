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

        {/* Narrow Centered Editorial Column (800px matching reference) */}
        <div className="mx-auto max-w-[800px] space-y-12">
          {project.isPlaceholder && (
            <div className="rounded-[14px] border border-[#ff5602]/50 bg-[#ff5602]/10 p-5 font-mono text-[12px] leading-[1.6] text-[#eaeaea]">
              <span className="font-bold text-[#ff5602]">{labels.placeholderPrefix}</span>{' '}
              {labels.placeholderSuffix}
            </div>
          )}

          <section className="space-y-4">
            <h2 className="text-case-h3">{pu.overviewHeading}</h2>
            <p className="font-body text-[16px] leading-[1.75] tracking-[-0.01em] text-[#cccccc]">
              {view.overview}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-case-h3">{pu.goalsHeading}</h2>
            <ul className="spotlight-card no-spotlight-tilt space-y-3 rounded-[16px] border border-[#222222] bg-[#0e0e0e] p-6 font-body text-[15px] leading-[1.65] text-[#cccccc]">
              {view.goals.map((goal) => (
                <li key={goal} className="flex items-start gap-3">
                  <span className="font-mono text-[#ff5602]" aria-hidden="true">
                    —
                  </span>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-case-h3">{pu.challengesHeading}</h2>
            <ul className="space-y-3 font-body text-[16px] leading-[1.7] text-[#cccccc]">
              {view.challenges.map((ch) => (
                <li key={ch} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff5602]" aria-hidden="true" />
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-case-h3">{pu.roleHeading}</h2>
            <ul className="space-y-3 font-body text-[16px] leading-[1.7] text-[#cccccc]">
              {view.contributions.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="font-mono text-[#ff5602]" aria-hidden="true">
                    /
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-6">
            <h2 className="text-case-h3">{pu.approachHeading}</h2>
            <p className="font-body text-[16px] leading-[1.75] text-[#cccccc]">
              {view.approach}
            </p>
            <blockquote className="relative pl-6 font-display text-[17px] leading-[1.7] text-[#ff5602]">
              <span
                className="absolute top-0 bottom-0 left-0 w-[2px] rounded-[1px] bg-[#dddddd]"
                aria-hidden="true"
              />
              {view.approachQuote}
            </blockquote>
          </section>

          {/* Cinematic Project Screenshots Showcase + Side-by-Side Scrollable Grid */}
          {view.galleryImages.length > 0 && (
            <ProjectScreenshotsShowcase
              heading={pu.screenshotsHeading}
              screenshots={view.galleryImages}
              lang={lang}
              scrollHint={labels.scrollHint}
            />
          )}

          <section className="space-y-4">
            <h2 className="text-case-h3">{pu.featuresHeading}</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {view.keyFeatures.map((feature) => (
                <div
                  key={feature}
                  className="spotlight-card rounded-[14px] border border-[#222222] bg-[#0e0e0e] px-5 py-4 font-mono text-[12px] text-[#eaeaea]"
                >
                  <span className="mr-2 text-[#ff5602]">+</span>
                  {feature}
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-case-h3">{pu.outcomeHeading}</h2>
            <p className="font-body text-[16px] leading-[1.75] text-[#cccccc]">
              {view.outcome}
            </p>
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
