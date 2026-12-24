import { useState, type ChangeEvent, type FormEvent } from 'react'
import {
  ArrowLeft,
  ExternalLink,
  ImagePlus,
  Loader2,
  Plus,
  Save,
  Trash2,
  Upload,
} from 'lucide-react'
import type { ProjectCategory } from '../../data/projects'
import { slugifyProjectTitle, type ManagedProject } from '../../lib/projectsApi'
import { isSupabaseConfigured, uploadProjectImage } from '../../lib/supabase'

const CATEGORIES: ProjectCategory[] = [
  'WordPress',
  'Shopify',
  'Webflow',
  'Wix',
  'Squarespace',
  'Framer',
  'Custom Development',
]

interface ProjectEditorFormProps {
  initialProject: ManagedProject | null
  nextSortOrder: number
  onSave: (project: ManagedProject, existingId?: string) => Promise<void>
  onCancel: () => void
  onToast: (type: 'success' | 'error', message: string) => void
}

function linesToArray(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}

function arrayToLines(items: string[]): string {
  return items.join('\n')
}

export function ProjectEditorForm({
  initialProject,
  nextSortOrder,
  onSave,
  onCancel,
  onToast,
}: ProjectEditorFormProps) {
  const isEditing = Boolean(initialProject?.id)

  const [title, setTitle] = useState(initialProject?.title ?? '')
  const [slug, setSlug] = useState(initialProject?.slug ?? '')
  const [slugTouched, setSlugTouched] = useState(Boolean(initialProject?.slug))
  const [category, setCategory] = useState<ProjectCategory>(initialProject?.category ?? 'WordPress')
  const [badgeLabel, setBadgeLabel] = useState(initialProject?.badgeLabel ?? 'WORDPRESS · LIVE')
  const [isPlaceholder, setIsPlaceholder] = useState(initialProject?.isPlaceholder ?? false)
  const [sortOrder, setSortOrder] = useState(initialProject?.sortOrder ?? nextSortOrder)
  const [liveUrl, setLiveUrl] = useState(initialProject?.liveUrl ?? '')
  const [shortDescription, setShortDescription] = useState(initialProject?.shortDescription ?? '')

  const [coverImage, setCoverImage] = useState(initialProject?.coverImage ?? '')
  const [coverAlt, setCoverAlt] = useState(initialProject?.coverAlt ?? '')
  const [galleryImages, setGalleryImages] = useState<
    Array<{ url: string; alt: string; caption: string }>
  >(initialProject?.galleryImages ?? [])

  const [client, setClient] = useState(initialProject?.metadata.client ?? '')
  const [role, setRole] = useState(initialProject?.metadata.role ?? 'WEB DEVELOPER')
  const [year, setYear] = useState(
    () => initialProject?.metadata.year ?? String(new Date().getFullYear())
  )
  const [stack, setStack] = useState(initialProject?.metadata.stack ?? 'WORDPRESS, CMS')
  const [status, setStatus] = useState(initialProject?.metadata.status ?? 'COMPLETED')

  const [overview, setOverview] = useState(initialProject?.overview ?? '')
  const [goalsText, setGoalsText] = useState(arrayToLines(initialProject?.goals ?? []))
  const [challengesText, setChallengesText] = useState(
    arrayToLines(initialProject?.challenges ?? [])
  )
  const [contributionsText, setContributionsText] = useState(
    arrayToLines(initialProject?.contributions ?? [])
  )
  const [approach, setApproach] = useState(initialProject?.approach ?? '')
  const [approachQuote, setApproachQuote] = useState(initialProject?.approachQuote ?? '')
  const [featuresText, setFeaturesText] = useState(arrayToLines(initialProject?.keyFeatures ?? []))
  const [outcome, setOutcome] = useState(initialProject?.outcome ?? '')

  const [uploadingCover, setUploadingCover] = useState(false)
  const [uploadingGallery, setUploadingGallery] = useState(false)
  const [saving, setSaving] = useState(false)

  const handleTitleChange = (value: string) => {
    setTitle(value)
    if (!slugTouched) {
      setSlug(slugifyProjectTitle(value))
    }
  }

  const handleCategoryChange = (value: ProjectCategory) => {
    setCategory(value)
    if (!isEditing) {
      setBadgeLabel(`${value.toUpperCase()} · ${isPlaceholder ? 'PLACEHOLDER' : 'LIVE'}`)
      setStack(value.toUpperCase())
    }
  }

  const handleCoverUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    setUploadingCover(true)
    try {
      const publicUrl = await uploadProjectImage(file, 'covers')
      setCoverImage(publicUrl)
      if (!coverAlt.trim() && title.trim()) {
        setCoverAlt(`${title.trim()} preview screenshot`)
      }
      onToast('success', 'Cover image uploaded successfully.')
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Cover upload failed.')
    } finally {
      setUploadingCover(false)
    }
  }

  const handleGalleryUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? [])
    event.target.value = ''
    if (files.length === 0) return

    setUploadingGallery(true)
    try {
      const uploaded: Array<{ url: string; alt: string; caption: string }> = []
      for (const file of files) {
        const publicUrl = await uploadProjectImage(file, 'gallery')
        uploaded.push({
          url: publicUrl,
          alt: `${title.trim() || 'Project'} screenshot`,
          caption: '',
        })
      }
      setGalleryImages((prev) => [...prev, ...uploaded])
      onToast('success', `${uploaded.length} gallery image(s) uploaded.`)
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Gallery upload failed.')
    } finally {
      setUploadingGallery(false)
    }
  }

  const updateGalleryItem = (
    index: number,
    field: 'url' | 'alt' | 'caption',
    value: string
  ) => {
    setGalleryImages((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    )
  }

  const removeGalleryItem = (index: number) => {
    setGalleryImages((prev) => prev.filter((_, idx) => idx !== index))
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()

    const cleanTitle = title.trim()
    const cleanSlug = slugifyProjectTitle(slug || cleanTitle)

    if (!cleanTitle) {
      onToast('error', 'Project title is required.')
      return
    }
    if (!cleanSlug) {
      onToast('error', 'A valid URL slug is required (letters, numbers, hyphens).')
      return
    }
    if (!coverImage.trim()) {
      onToast('error', 'Please upload a cover image or paste an image URL.')
      return
    }

    const payload: ManagedProject = {
      id: initialProject?.id,
      slug: cleanSlug,
      title: cleanTitle,
      category,
      badgeLabel: badgeLabel.trim() || `${category.toUpperCase()} · ${isPlaceholder ? 'PLACEHOLDER' : 'LIVE'}`,
      isPlaceholder,
      shortDescription: shortDescription.trim(),
      coverImage: coverImage.trim(),
      coverAlt: coverAlt.trim() || cleanTitle,
      galleryImages: galleryImages.filter((img) => img.url.trim().length > 0),
      metadata: {
        client: client.trim() || 'CONFIDENTIAL',
        role: role.trim() || 'WEB DEVELOPER',
        year: year.trim() || String(new Date().getFullYear()),
        stack: stack.trim() || category.toUpperCase(),
        status: status.trim() || (isPlaceholder ? 'PLACEHOLDER' : 'COMPLETED'),
      },
      overview: overview.trim(),
      goals: linesToArray(goalsText),
      challenges: linesToArray(challengesText),
      contributions: linesToArray(contributionsText),
      approach: approach.trim(),
      approachQuote: approachQuote.trim(),
      keyFeatures: linesToArray(featuresText),
      outcome: outcome.trim(),
      liveUrl: liveUrl.trim() || undefined,
      sortOrder: Number.isFinite(Number(sortOrder)) ? Number(sortOrder) : nextSortOrder,
    }

    setSaving(true)
    try {
      await onSave(payload, initialProject?.id)
    } finally {
      setSaving(false)
    }
  }

  const labelClass = 'mb-1.5 block font-mono text-[11px] font-medium tracking-[0.02em] text-[#888888] uppercase'
  const inputClass =
    'w-full rounded-[12px] border border-[#222222] bg-[#050505] px-4 py-3 font-body text-[14px] text-[#eaeaea] placeholder:text-[#666666] transition-colors focus:border-[#ff5602] focus:outline-none'
  const sectionCardClass = 'rounded-[20px] border border-[#222222] bg-[#0e0e0e] p-5 md:p-6 space-y-5'

  return (
    <form onSubmit={handleSubmit} className="space-y-6 pb-24">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[#222222] bg-[#0e0e0e] px-4 font-mono text-[11px] text-[#cccccc] uppercase transition-colors hover:border-[#ff5602] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back
          </button>
          <div>
            <h1 className="font-display text-[28px] font-bold leading-none text-[#eaeaea] md:text-[34px]">
              {isEditing ? 'Edit Project' : 'Add New Project'}
            </h1>
            <p className="mt-1 font-mono text-[11px] text-[#888888]">
              URL preview: /projects/{slug || 'your-project-slug'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isEditing && slug && (
            <a
              href={`/projects/${slug}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-[42px] items-center gap-2 rounded-full border border-[#222222] bg-[#0e0e0e] px-5 font-mono text-[11px] font-medium text-[#eaeaea] uppercase transition-colors hover:border-[#ff5602]"
            >
              Preview
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          <button
            type="submit"
            disabled={saving || uploadingCover || uploadingGallery}
            className="inline-flex h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[#ff5602] px-6 font-mono text-[11px] font-bold text-white uppercase transition-colors hover:bg-[#d94b04] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Save className="h-4 w-4" aria-hidden="true" />
            )}
            {saving ? 'Saving...' : isEditing ? 'Update Project' : 'Publish Project'}
          </button>
        </div>
      </div>

      {/* Main 2-column WordPress Editor Layout */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Left Main Content (2 cols) */}
        <div className="space-y-6 xl:col-span-2">
          {/* Basic Details */}
          <div className={sectionCardClass}>
            <h2 className="font-display text-[22px] font-semibold text-[#eaeaea]">
              Project Details
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <label htmlFor="proj-title" className={labelClass}>
                  Project Title *
                </label>
                <input
                  id="proj-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g. Modern Shopify Fashion Store"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="proj-slug" className={labelClass}>
                  URL Slug *
                </label>
                <input
                  id="proj-slug"
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true)
                    setSlug(slugifyProjectTitle(e.target.value))
                  }}
                  placeholder="modern-shopify-fashion-store"
                  className={`${inputClass} font-mono text-[13px]`}
                />
              </div>

              <div>
                <label htmlFor="proj-live-url" className={labelClass}>
                  Live Website URL (opens in new tab)
                </label>
                <input
                  id="proj-live-url"
                  type="text"
                  inputMode="url"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  placeholder="https://example.com or example.com"
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="proj-short-desc" className={labelClass}>
                  Short Description (shown on project cards)
                </label>
                <textarea
                  id="proj-short-desc"
                  rows={2}
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="One or two crisp sentences describing this project..."
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="proj-overview" className={labelClass}>
                  Project Overview (shown on case-study page)
                </label>
                <textarea
                  id="proj-overview"
                  rows={4}
                  value={overview}
                  onChange={(e) => setOverview(e.target.value)}
                  placeholder="Explain the client goal, project scope, and how the site was planned..."
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Case Study Details */}
          <div className={sectionCardClass}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-[22px] font-semibold text-[#eaeaea]">
                Case Study Sections
              </h2>
              <span className="font-mono text-[11px] text-[#888888]">
                List fields: 1 item per line
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="proj-goals" className={labelClass}>
                  Project Goals
                </label>
                <textarea
                  id="proj-goals"
                  rows={4}
                  value={goalsText}
                  onChange={(e) => setGoalsText(e.target.value)}
                  placeholder={'Build fast mobile-first storefront\nSimplify checkout experience'}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="proj-challenges" className={labelClass}>
                  Challenges &amp; Requirements
                </label>
                <textarea
                  id="proj-challenges"
                  rows={4}
                  value={challengesText}
                  onChange={(e) => setChallengesText(e.target.value)}
                  placeholder={'Complex product variations\nMulti-language content structure'}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="proj-contributions" className={labelClass}>
                  My Role &amp; Contributions
                </label>
                <textarea
                  id="proj-contributions"
                  rows={4}
                  value={contributionsText}
                  onChange={(e) => setContributionsText(e.target.value)}
                  placeholder={'UI implementation & responsive QA\nTheme customization & speed tuning'}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="proj-features" className={labelClass}>
                  Key Features
                </label>
                <textarea
                  id="proj-features"
                  rows={4}
                  value={featuresText}
                  onChange={(e) => setFeaturesText(e.target.value)}
                  placeholder={'Responsive navigation\nSEO-ready page structure\nFast image loading'}
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="proj-approach" className={labelClass}>
                  Development Approach
                </label>
                <textarea
                  id="proj-approach"
                  rows={3}
                  value={approach}
                  onChange={(e) => setApproach(e.target.value)}
                  placeholder="Describe how you executed the design and development..."
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="proj-quote" className={labelClass}>
                  Highlight Quote (optional)
                </label>
                <input
                  id="proj-quote"
                  type="text"
                  value={approachQuote}
                  onChange={(e) => setApproachQuote(e.target.value)}
                  placeholder="Clean structure and responsive performance first."
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="proj-outcome" className={labelClass}>
                  Final Outcome
                </label>
                <textarea
                  id="proj-outcome"
                  rows={3}
                  value={outcome}
                  onChange={(e) => setOutcome(e.target.value)}
                  placeholder="Summarize the delivered result factually..."
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Gallery Screenshots */}
          <div className={sectionCardClass}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-[22px] font-semibold text-[#eaeaea]">
                  Project Screenshots (Full-Page Views)
                </h2>
                <p className="font-body text-[13px] text-[#888888]">
                  Add a short Page Title (e.g. Home Page, About Page) and full-page screenshot (PNG,
                  JPG, WebP · 1200–1440px wide · Max 8 MB).
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <label
                  className={`inline-flex h-[38px] items-center gap-2 rounded-full border border-[#ff5602] px-4 font-mono text-[11px] font-semibold text-[#ff5602] uppercase transition-colors hover:bg-[#ff5602] hover:text-white ${
                    uploadingGallery || !isSupabaseConfigured
                      ? 'cursor-not-allowed opacity-50'
                      : 'cursor-pointer'
                  }`}
                >
                  {uploadingGallery ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Upload className="h-3.5 w-3.5" />
                  )}
                  Upload Images
                  <input
                    type="file"
                    accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp"
                    multiple
                    disabled={uploadingGallery || !isSupabaseConfigured}
                    onChange={handleGalleryUpload}
                    className="sr-only"
                  />
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setGalleryImages((prev) => [...prev, { url: '', alt: '', caption: '' }])
                  }
                  className="inline-flex h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#222222] px-4 font-mono text-[11px] text-[#cccccc] uppercase transition-colors hover:border-[#ff5602] hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add URL
                </button>
              </div>
            </div>

            {galleryImages.length === 0 ? (
              <p className="rounded-[12px] border border-dashed border-[#222222] px-4 py-8 text-center font-mono text-[12px] text-[#888888]">
                No gallery screenshots yet. Upload images or add a URL above.
              </p>
            ) : (
              <div className="space-y-4">
                {galleryImages.map((img, idx) => (
                  <div
                    key={`${idx}-${img.url.slice(0, 20)}`}
                    className="grid grid-cols-1 gap-3 rounded-[14px] border border-[#222222] bg-[#050505] p-4 sm:grid-cols-[110px_1fr_auto] sm:items-center"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[#222222] bg-[#0e0e0e]">
                      {img.url ? (
                        <img
                          src={img.url}
                          alt={img.alt || `Gallery ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-[#555555]">
                          <ImagePlus className="h-5 w-5" />
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <input
                        type="url"
                        value={img.url}
                        onChange={(e) => updateGalleryItem(idx, 'url', e.target.value)}
                        placeholder="Image URL (https://...)"
                        className="w-full rounded-[10px] border border-[#222222] bg-[#0e0e0e] px-3 py-2 font-mono text-[12px] text-[#eaeaea] focus:border-[#ff5602] focus:outline-none"
                      />
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <input
                          type="text"
                          value={img.alt}
                          onChange={(e) => updateGalleryItem(idx, 'alt', e.target.value)}
                          placeholder="Alt text (for SEO)"
                          className="w-full rounded-[10px] border border-[#222222] bg-[#0e0e0e] px-3 py-2 font-body text-[12px] text-[#eaeaea] focus:border-[#ff5602] focus:outline-none"
                        />
                        <input
                          type="text"
                          value={img.caption}
                          onChange={(e) => updateGalleryItem(idx, 'caption', e.target.value)}
                          placeholder="Page Title (e.g. Home Page, About Page)"
                          className="w-full rounded-[10px] border border-[#222222] bg-[#0e0e0e] px-3 py-2 font-body text-[12px] text-[#eaeaea] focus:border-[#ff5602] focus:outline-none"
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeGalleryItem(idx)}
                      aria-label="Remove screenshot"
                      className="inline-flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-full border border-[#222222] text-[#888888] transition-colors hover:border-red-500/70 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar (1 col) */}
        <div className="space-y-6">
          {/* Publishing Box */}
          <div className={sectionCardClass}>
            <h2 className="font-display text-[22px] font-semibold text-[#eaeaea]">
              Publishing
            </h2>

            <div>
              <label htmlFor="proj-category" className={labelClass}>
                Platform / Category *
              </label>
              <select
                id="proj-category"
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value as ProjectCategory)}
                className={inputClass}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="proj-badge" className={labelClass}>
                Card Badge Label
              </label>
              <input
                id="proj-badge"
                type="text"
                value={badgeLabel}
                onChange={(e) => setBadgeLabel(e.target.value)}
                placeholder="WORDPRESS · LIVE"
                className={`${inputClass} font-mono text-[12px] uppercase`}
              />
            </div>

            <div>
              <label htmlFor="proj-order" className={labelClass}>
                Display Order (lower shows first)
              </label>
              <input
                id="proj-order"
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
                className={`${inputClass} font-mono text-[13px]`}
              />
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-[12px] border border-[#222222] bg-[#050505] p-3.5">
              <input
                type="checkbox"
                checked={isPlaceholder}
                onChange={(e) => setIsPlaceholder(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#ff5602]"
              />
              <div>
                <p className="font-mono text-[12px] font-semibold text-[#eaeaea]">
                  Mark as Placeholder Template
                </p>
                <p className="mt-0.5 font-body text-[12px] text-[#888888]">
                  Uncheck this when publishing a real client project.
                </p>
              </div>
            </label>
          </div>

          {/* Cover Image Box */}
          <div className={sectionCardClass}>
            <div>
              <h2 className="font-display text-[22px] font-semibold text-[#eaeaea]">
                Cover Image (Full-Page Home) *
              </h2>
              <p className="mt-1 font-mono text-[11px] text-[#888888]">
                PNG, JPG, WebP · 1200–1440px wide, full height · Max 8 MB
              </p>
            </div>

            <div className="relative aspect-[1.82/1] w-full overflow-hidden rounded-[14px] border border-[#222222] bg-[#050505]">
              {coverImage ? (
                <img
                  src={coverImage}
                  alt={coverAlt || title || 'Cover preview'}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-[#666666]">
                  <ImagePlus className="h-8 w-8" />
                  <span className="font-mono text-[11px] uppercase">1200–1440px wide · Full Page</span>
                </div>
              )}
            </div>

            <label
              className={`flex h-[42px] w-full items-center justify-center gap-2 rounded-full border border-[#ff5602] bg-[#ff5602]/10 font-mono text-[11px] font-bold text-[#ff5602] uppercase transition-colors hover:bg-[#ff5602] hover:text-white ${
                uploadingCover || !isSupabaseConfigured
                  ? 'cursor-not-allowed opacity-50'
                  : 'cursor-pointer'
              }`}
            >
              {uploadingCover ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              {uploadingCover ? 'Uploading...' : 'Upload Cover Image'}
              <input
                type="file"
                accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp"
                disabled={uploadingCover || !isSupabaseConfigured}
                onChange={handleCoverUpload}
                className="sr-only"
              />
            </label>

            <div>
              <label htmlFor="proj-cover-url" className={labelClass}>
                Or paste Cover Image URL
              </label>
              <input
                id="proj-cover-url"
                type="url"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="https://..."
                className={`${inputClass} font-mono text-[12px]`}
              />
            </div>

            <div>
              <label htmlFor="proj-cover-alt" className={labelClass}>
                Cover Alt Text (SEO)
              </label>
              <input
                id="proj-cover-alt"
                type="text"
                value={coverAlt}
                onChange={(e) => setCoverAlt(e.target.value)}
                placeholder="Describe the screenshot clearly"
                className={inputClass}
              />
            </div>
          </div>

          {/* Metadata Box */}
          <div className={sectionCardClass}>
            <h2 className="font-display text-[22px] font-semibold text-[#eaeaea]">
              Project Metadata
            </h2>

            <div className="space-y-4">
              <div>
                <label htmlFor="meta-client" className={labelClass}>
                  Client Name
                </label>
                <input
                  id="meta-client"
                  type="text"
                  value={client}
                  onChange={(e) => setClient(e.target.value)}
                  placeholder="e.g. Acme Studio"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="meta-role" className={labelClass}>
                  Role
                </label>
                <input
                  id="meta-role"
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="WORDPRESS DEVELOPER"
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="meta-year" className={labelClass}>
                    Year
                  </label>
                  <input
                    id="meta-year"
                    type="text"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    placeholder="2026"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="meta-status" className={labelClass}>
                    Status
                  </label>
                  <input
                    id="meta-status"
                    type="text"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    placeholder="COMPLETED"
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="meta-stack" className={labelClass}>
                  Tech Stack
                </label>
                <input
                  id="meta-stack"
                  type="text"
                  value={stack}
                  onChange={(e) => setStack(e.target.value)}
                  placeholder="WORDPRESS, ELEMENTOR, SEO"
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Save Bar */}
      <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#222222] bg-[#0e0e0e]/95 px-5 py-3.5 backdrop-blur-md lg:left-[260px]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[#222222] px-4 font-mono text-[11px] text-[#cccccc] uppercase transition-colors hover:border-[#ff5602] hover:text-white"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving || uploadingCover || uploadingGallery}
            className="inline-flex h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[#ff5602] px-6 font-mono text-[11px] font-bold text-white uppercase transition-colors hover:bg-[#d94b04] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {saving ? 'Saving...' : isEditing ? 'Update Project' : 'Publish Project'}
          </button>
        </div>
      </div>
    </form>
  )
}
