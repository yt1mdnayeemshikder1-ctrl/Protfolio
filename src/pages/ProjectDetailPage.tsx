import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Badge } from '../components/Badge'
import { Breadcrumb } from '../components/Breadcrumb'
import { ButtonLink } from '../components/Button'
import { ProjectCard } from '../components/ProjectCard'
import { Seo } from '../components/Seo'
import { useLanguage } from '../context/LanguageContext'
import { useProjects } from '../context/ProjectsContext'
import { SITE_INFO } from '../data/siteData'
import { NotFoundPage } from './NotFoundPage'

export function ProjectDetailPage() {
  const { lang, t, c } = useLanguage()
  const { loading, getProjectBySlug, getAdjacentProjects } = useProjects()
  const pu = c.projectsUi
  const { slug } = useParams<{ slug: string }>()
  const project = slug ? getProjectBySlug(slug) : undefined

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
    },
  }[lang]

  if (!project && loading) {
    return (
      <section className="mx-auto flex min-h-[60vh] w-full max-w-[1360px] items-center justify-center px-5 pt-[124px] pb-20 md:px-10">
        <p className="font-mono text-[13px] tracking-[-0.02em] text-[#888888] uppercase">
          Loading project...
        </p>
      </section>
    )
  }

  if (!project) {
    return <NotFoundPage />
  }

  const { prev, next, more } = getAdjacentProjects(project.slug)

  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_INFO.portfolioUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_INFO.portfolioUrl}/projects` },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.title,
        item: `${SITE_INFO.portfolioUrl}/projects/${project.slug}`,
      },
    ],
  }

  const workSchema = {
    '@type': 'CreativeWork',
    name: project.title,
    description: project.shortDescription,
    url: `${SITE_INFO.portfolioUrl}/projects/${project.slug}`,
    author: {
      '@type': 'Person',
      name: SITE_INFO.fullName,
    },
  }

  const metadataRows = [
    { label: labels.client, value: project.metadata.client },
    { label: labels.role, value: project.metadata.role },
    { label: labels.year, value: project.metadata.year },
    { label: labels.stack, value: project.metadata.stack },
    { label: labels.status, value: project.metadata.status },
  ]

  return (
    <>
      <Seo
        title={`${project.title} | ${SITE_INFO.fullName}`}
        description={project.shortDescription}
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
            { label: project.title },
          ]}
        />

        <div className="mb-10 flex flex-col justify-between gap-10 lg:mb-14 lg:flex-row lg:items-end">
          <div className="max-w-[700px] space-y-5">
            <Badge>{project.badgeLabel}</Badge>
            <h1 className="text-hero-h1">{project.title}</h1>
            <p className="font-body text-[17px] leading-[1.6] tracking-[-0.02em] text-[#cccccc]">
              {project.shortDescription}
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

        {/* Large Scrollable Full-Page Cover Showcase */}
        <div
          data-scroll-parallax="-22"
          className="mb-14 overflow-hidden rounded-[20px] border border-[#222222] bg-[#0e0e0e] md:mb-20"
        >
          <div className="flex items-center justify-between border-b border-[#222222] px-5 py-2.5 font-mono text-[11px] text-[#888888] uppercase">
            <span>// {project.title}</span>
            <span className="text-[#ff5602]">{labels.scrollHint}</span>
          </div>
          <div className="max-h-[520px] w-full overflow-y-auto bg-[#050505] md:max-h-[680px]">
            <img
              src={project.coverImage}
              alt={project.coverAlt}
              width={1200}
              height={700}
              className="block h-auto w-full"
            />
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
              {project.overview}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-case-h3">{pu.goalsHeading}</h2>
            <ul className="spotlight-card no-spotlight-tilt space-y-3 rounded-[16px] border border-[#222222] bg-[#0e0e0e] p-6 font-body text-[15px] leading-[1.65] text-[#cccccc]">
              {project.goals.map((goal) => (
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
              {project.challenges.map((ch) => (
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
              {project.contributions.map((item) => (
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
              {project.approach}
            </p>
            {/* Exact Framer Blockquote Callout */}
            <blockquote className="relative pl-6 font-display text-[17px] leading-[1.7] text-[#ff5602]">
              <span
                className="absolute top-0 bottom-0 left-0 w-[2px] rounded-[1px] bg-[#dddddd]"
                aria-hidden="true"
              />
              {project.approachQuote}
            </blockquote>
          </section>

          {/* Gallery Screenshots — Side-by-Side Scrollable Full-Page Previews */}
          {project.galleryImages.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-case-h3">{pu.screenshotsHeading}</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {project.galleryImages.map((img, idx) => (
                  <figure
                    key={`${img.url}-${idx}`}
                    className="group overflow-hidden rounded-[20px] border border-[#222222] bg-[#0e0e0e] transition-colors hover:border-[#ff5602]/60"
                  >
                    <figcaption className="flex items-center justify-between gap-2 border-b border-[#222222] px-4 py-3 font-mono text-[11px] uppercase">
                      <span className="truncate font-semibold text-[#eaeaea]">
                        {img.caption || img.alt || `Page ${idx + 1}`}
                      </span>
                      <span className="shrink-0 text-[#ff5602]">{labels.scrollHint}</span>
                    </figcaption>
                    <div className="h-[360px] w-full overflow-y-auto bg-[#050505] md:h-[420px]">
                      <img
                        src={img.url}
                        alt={img.alt}
                        loading="lazy"
                        width={1200}
                        height={680}
                        className="block h-auto w-full"
                      />
                    </div>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <section className="space-y-4">
            <h2 className="text-case-h3">{pu.featuresHeading}</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.keyFeatures.map((feature) => (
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
              {project.outcome}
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
                  {prev.title}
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
                  {next.title}
                </p>
              </Link>
            )}
          </div>
        </div>

        {/* More Works (matching reference project detail bottom section) */}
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
