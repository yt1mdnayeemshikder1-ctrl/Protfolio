import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, SlidersHorizontal, X } from 'lucide-react'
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
  const { projects } = useProjects()
  const pu = c.projectsUi
  const [selectedCategory, setSelectedCategory] = useState<'All Projects' | ProjectCategory>(
    'All Projects'
  )
  const [filterOpen, setFilterOpen] = useState(false)
  const filterWrapRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!filterOpen) return
    const onPointerDown = (e: PointerEvent) => {
      if (filterWrapRef.current && !filterWrapRef.current.contains(e.target as Node)) {
        setFilterOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFilterOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [filterOpen])

  const selectCategory = (category: 'All Projects' | ProjectCategory) => {
    setSelectedCategory(category)
    setFilterOpen(false)
  }

  const availableCategories = useMemo(() => {
    const present = new Set(projects.map((p) => p.category))
    return PROJECT_CATEGORIES.filter((cat) => cat === 'All Projects' || present.has(cat))
  }, [projects])

  const activeCategory = availableCategories.includes(selectedCategory)
    ? selectedCategory
    : 'All Projects'

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All Projects') return projects
    return projects.filter((p) => p.category === activeCategory)
  }, [projects, activeCategory])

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
        description="Browse web development portfolio projects by Nayeem Shikder across WordPress, Shopify, Webflow, Wix, Squarespace, Framer, and custom development."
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

        {/* Category Filters: swipeable row + filter dropdown on phone/tablet, wrapped on desktop */}
        <div ref={filterWrapRef} className="relative mb-8 md:mb-10">
          <div className="flex items-center gap-2 lg:block">
            <div
              role="group"
              aria-label="Filter projects by website type"
              style={{
                maskImage: 'linear-gradient(to right, #000 0%, #000 88%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to right, #000 0%, #000 88%, transparent 100%)',
              }}
              className="no-scrollbar flex min-w-0 flex-1 flex-nowrap gap-2 overflow-x-auto pr-4 lg:flex-wrap lg:overflow-visible lg:pr-0 lg:[mask-image:none] lg:[-webkit-mask-image:none]"
            >
              {availableCategories.map((category) => {
                const active = activeCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => selectCategory(category)}
                    className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 font-mono text-[11px] tracking-[-0.02em] whitespace-nowrap uppercase transition-all duration-200 sm:text-[12px] ${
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

            <button
              type="button"
              onClick={() => setFilterOpen((prev) => !prev)}
              aria-expanded={filterOpen}
              aria-label={filterOpen ? 'Close category menu' : 'View all project categories'}
              className="inline-flex h-[38px] w-[38px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#ff5602] bg-[#ff5602] text-white shadow-sm transition-transform duration-200 hover:bg-[#e04b00] active:scale-95 lg:hidden"
            >
              {filterOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {filterOpen && (
            <div className="absolute right-0 left-0 z-30 mt-3 rounded-[18px] border border-[#222222] bg-[#0e0e0e]/95 p-3 shadow-2xl backdrop-blur-md lg:hidden">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {availableCategories.map((category) => {
                  const active = activeCategory === category
                  return (
                    <button
                      key={`menu-${category}`}
                      type="button"
                      onClick={() => selectCategory(category)}
                      className={`cursor-pointer rounded-full border px-3 py-2.5 text-center font-mono text-[11px] tracking-[-0.02em] uppercase transition-colors ${
                        active
                          ? 'border-[#ff5602] bg-[#ff5602] font-bold text-white'
                          : 'border-[#222222] bg-[#050505] text-[#cccccc] hover:border-[#ff5602] hover:text-white'
                      }`}
                    >
                      {category === 'All Projects' ? pu.allProjects : category}
                    </button>
                  )
                })}
              </div>
            </div>
          )}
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
