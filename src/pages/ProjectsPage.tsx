import { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Badge } from '../components/Badge'
import { Breadcrumb } from '../components/Breadcrumb'
import { ButtonLink } from '../components/Button'
import { ProjectCard } from '../components/ProjectCard'
import { Seo } from '../components/Seo'
import { useLanguage } from '../context/LanguageContext'
import { useProjects } from '../context/ProjectsContext'
import { PROJECT_CATEGORIES, type ProjectCategory } from '../data/projects'
import { SITE_INFO } from '../data/siteData'

export function ProjectsPage() {
  const { t, c } = useLanguage()
  const { projects, hasPlaceholdersOnly } = useProjects()
  const pu = c.projectsUi
  const [selectedCategory, setSelectedCategory] = useState<'All Projects' | ProjectCategory>(
    'All Projects'
  )

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All Projects') return projects
    if (selectedCategory === 'Squarespace') {
      return projects.filter(
        (p) =>
          p.category === 'Squarespace' ||
          p.metadata.stack.toUpperCase().includes('SQUARESPACE')
      )
    }
    return projects.filter((p) => p.category === selectedCategory)
  }, [projects, selectedCategory])

  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_INFO.portfolioUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_INFO.portfolioUrl}/projects` },
    ],
  }

  return (
    <>
      <Seo
        title={`Projects | ${SITE_INFO.fullName}`}
        description="Browse web development portfolio projects and editable case-study templates by MD. Nayeem Shikder across WordPress, Shopify, Webflow, Wix, Squarespace, Framer, and custom development."
        path="/projects"
        schema={breadcrumbSchema}
      />

      <section className="mx-auto w-full max-w-[1360px] px-5 pt-[124px] pb-20 md:px-10 md:pt-[152px] md:pb-[100px]">
        <Breadcrumb items={[{ label: t.nav.home, to: '/' }, { label: t.nav.projects }]} />

        <div className="mb-10 max-w-[740px]">
          <Badge className="mb-5">{t.work.badge}</Badge>
          <h1 className="text-hero-h1 mb-4">{t.work.title}</h1>
          <p className="font-body text-[16px] leading-[1.6] tracking-[-0.02em] text-[#cccccc]">
            {t.work.subtitle}
          </p>
        </div>

        {/* Honest Placeholder Notice (auto-hides once real projects are published) */}
        {hasPlaceholdersOnly && (
          <div className="spotlight-card no-spotlight-tilt mb-8 rounded-[14px] border border-[#222222] bg-[#0e0e0e] px-5 py-4 font-mono text-[12px] leading-[1.6] text-[#cccccc]">
            <span className="font-bold text-[#ff5602]">{pu.transparencyNoteLabel}</span>{' '}
            {pu.transparencyNote}
          </div>
        )}

        {/* Category Filters */}
        <div
          role="group"
          aria-label="Filter projects by platform"
          className="mb-10 flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full border px-4 py-2 font-mono text-[12px] tracking-[-0.02em] uppercase transition-all duration-200 ${
                  active
                    ? 'border-[#ff5602] bg-[#ff5602] font-bold text-white'
                    : 'border-white/20 bg-[#141110]/70 text-[#cccccc] hover:border-[#ff5602] hover:text-white'
                }`}
              >
                {category === 'All Projects' ? pu.allProjects : category}
              </button>
            )
          })}
        </div>

        {/* Grid */}
        {filteredProjects.length > 0 ? (
          <div className="reveal-grid grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="spotlight-card rounded-[20px] border border-[#222222] bg-[#0e0e0e] px-6 py-16 text-center">
            <p className="mb-3 font-mono text-[12px] text-[#ff5602] uppercase">
              {pu.noItemsTag}
            </p>
            <p className="mb-6 font-body text-[15px] text-[#cccccc]">{pu.noItemsDesc}</p>
            <ButtonLink to="/contact" variant="outline">
              {pu.startCategoryPrefix}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        )}
      </section>
    </>
  )
}
