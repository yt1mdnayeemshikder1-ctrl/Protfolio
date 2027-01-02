import { useRef, type MouseEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import type { ProjectItem } from '../data/projects'
import { useTranslatedStrings } from '../lib/autoTranslate'
import { WindowDots } from './WindowDots'

interface ProjectCardProps {
  project: ProjectItem
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { lang, t, c } = useLanguage()
  const localized = project.isPlaceholder ? c.projectCards[project.slug] : undefined
  const autoTranslated = useTranslatedStrings(
    [project.title, project.shortDescription, project.badgeLabel, project.metadata.stack],
    lang,
    !project.isPlaceholder
  )
  const displayTitle = localized?.title ?? autoTranslated[0] ?? project.title
  const displayDesc = localized?.description ?? autoTranslated[1] ?? project.shortDescription
  const displayBadge = localized?.badge ?? autoTranslated[2] ?? project.badgeLabel
  const displayStack = project.isPlaceholder
    ? project.metadata.stack
    : autoTranslated[3] ?? project.metadata.stack
  const cardRef = useRef<HTMLAnchorElement | null>(null)
  const glareRef = useRef<HTMLDivElement | null>(null)
  const imgWrapRef = useRef<HTMLDivElement | null>(null)
  const imgRef = useRef<HTMLImageElement | null>(null)

  const handleImageHoverStart = () => {
    const wrap = imgWrapRef.current
    const img = imgRef.current
    if (!wrap || !img) return
    const maxScroll = Math.max(0, img.offsetHeight - wrap.clientHeight)
    if (maxScroll > 12) {
      // Constant comfortable reading speed (~130px/sec) regardless of page height
      const durationSec = Math.max(2.4, maxScroll / 130)
      img.style.transition = `transform ${durationSec.toFixed(2)}s linear, opacity 0.3s ease`
      img.style.transform = `translate3d(0, -${maxScroll}px, 0)`
    } else {
      img.style.transition = 'transform 0.55s ease-out, opacity 0.3s ease'
      img.style.transform = 'scale(1.03)'
    }
  }

  const handleImageHoverEnd = () => {
    const img = imgRef.current
    if (!img) return
    img.style.transition = 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease'
    img.style.transform = 'translate3d(0, 0, 0)'
  }

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const card = cardRef.current
    if (!card || !window.matchMedia('(pointer: fine)').matches) return
    const rect = card.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width
    const ny = (e.clientY - rect.top) / rect.height
    const rx = (0.5 - ny) * 6
    const ry = (nx - 0.5) * 6
    card.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -4px, 0)`
    if (glareRef.current) {
      glareRef.current.style.background = `radial-gradient(280px circle at ${(nx * 100).toFixed(1)}% ${(ny * 100).toFixed(1)}%, rgba(255, 118, 42, 0.16) 0%, transparent 65%)`
      glareRef.current.style.opacity = '1'
    }
  }

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = ''
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0'
    }
  }

  return (
    <Link
      ref={cardRef}
      to={`/projects/${project.slug}`}
      onMouseEnter={handleImageHoverStart}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        handleMouseLeave()
        handleImageHoverEnd()
      }}
      className="project-card-night group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-[#222222] bg-[#0e0e0e] transition-[border-color,transform] duration-200 ease-out will-change-transform hover:border-[#ff5602]/70"
    >
      <div
        ref={glareRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300"
      />
      <WindowDots
        size="sm"
        heightClass="h-[37px]"
        label={project.isPlaceholder ? c.projectsUi.editableSlot : project.category}
      />

      <div
        ref={imgWrapRef}
        className="relative aspect-[1.82/1] w-full overflow-hidden border-b border-[#222222] bg-[#050505]"
      >
        <img
          ref={imgRef}
          src={project.coverImage}
          alt={project.coverAlt}
          loading="lazy"
          width={1200}
          height={660}
          className="block h-auto min-h-full w-full opacity-95 will-change-transform group-hover:opacity-100"
        />
        <div
          className="project-card-img-scrim pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/50 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex flex-col gap-3 p-6 xl:p-7">
          <h3 className="font-display text-[23px] font-semibold leading-[1.16] tracking-[-0.01em] text-[#eaeaea] transition-colors group-hover:text-white xl:text-[26px]">
            {displayTitle}
          </h3>
          <p className="line-clamp-2 font-body text-[14px] leading-[1.6] tracking-[-0.02em] text-[#cccccc]">
            {displayDesc}
          </p>
          {displayStack && (
            <p className="project-card-stack pt-1 font-mono text-[11px] tracking-[-0.01em] text-[#888888] uppercase">
              <span className="font-semibold text-[#ff5602]">STACK : </span>
              {displayStack}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#222222] px-6 py-4 xl:px-7">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[-0.02em] text-[#ff5602] uppercase xl:text-[12px]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#ff5602]" aria-hidden="true" />
            {displayBadge}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] font-medium tracking-[-0.02em] text-[#cccccc] uppercase transition-colors group-hover:text-[#ff5602] xl:text-[12px]">
            {t.common.viewProject}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  )
}
