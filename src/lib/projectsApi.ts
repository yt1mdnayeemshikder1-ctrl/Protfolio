import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/projects'
import { supabase } from './supabase'

export interface ManagedProject extends ProjectItem {
  id?: string
  sortOrder?: number
  updatedAt?: string
}

interface SupabaseProjectRow {
  id: string
  slug: string
  title: string
  category: ProjectCategory
  badge_label: string
  is_placeholder: boolean
  short_description: string
  cover_image: string
  cover_alt: string
  gallery_images: Array<{ url: string; alt: string; caption: string }> | null
  metadata: Partial<ProjectItem['metadata']> | null
  overview: string
  goals: string[] | null
  challenges: string[] | null
  contributions: string[] | null
  approach: string
  approach_quote: string
  key_features: string[] | null
  outcome: string
  live_url: string | null
  sort_order: number
  created_at: string
  updated_at: string
}

const VALID_CATEGORIES = new Set<ProjectCategory>([
  'Business Website',
  'Corporate Website',
  'Landing Page',
  'Portfolio Website',
  'Blog & News',
  'Education & LMS',
  'Real Estate',
  'Booking Website',
  'Service-Based',
  'Online Store',
])

const LEGACY_CATEGORY_MAP: Record<string, ProjectCategory> = {
  WordPress: 'Business Website',
  Shopify: 'Online Store',
  Webflow: 'Corporate Website',
  Wix: 'Service-Based',
  Squarespace: 'Service-Based',
  Framer: 'Landing Page',
  'Custom Development': 'Portfolio Website',
}

export function slugifyProjectTitle(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export function sanitizeUrl(raw: string | null | undefined): string {
  const value = (raw ?? '').trim()
  if (!value) return ''
  if (value.startsWith('/')) return value
  const candidate = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(value) ? value : `https://${value}`
  try {
    const parsed = new URL(candidate)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : ''
  } catch {
    return ''
  }
}

function rowToProject(row: SupabaseProjectRow): ManagedProject {
  const category = VALID_CATEGORIES.has(row.category)
    ? row.category
    : (LEGACY_CATEGORY_MAP[row.category] ?? 'Business Website')
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category,
    badgeLabel: row.badge_label || category.toUpperCase(),
    isPlaceholder: Boolean(row.is_placeholder),
    shortDescription: row.short_description || '',
    coverImage: sanitizeUrl(row.cover_image),
    coverAlt: row.cover_alt || row.title,
    galleryImages: Array.isArray(row.gallery_images)
      ? row.gallery_images
          .map((g) => ({ ...g, url: sanitizeUrl(g.url) }))
          .filter((g) => g.url.length > 0)
      : [],
    metadata: {
      client: row.metadata?.client ?? '',
      role: row.metadata?.role ?? '',
      year: row.metadata?.year ?? String(new Date().getFullYear()),
      stack: row.metadata?.stack ?? category.toUpperCase(),
      status: row.metadata?.status ?? (row.is_placeholder ? 'PLACEHOLDER' : 'COMPLETED'),
    },
    overview: row.overview || '',
    goals: Array.isArray(row.goals) ? row.goals : [],
    challenges: Array.isArray(row.challenges) ? row.challenges : [],
    contributions: Array.isArray(row.contributions) ? row.contributions : [],
    approach: row.approach || '',
    approachQuote: row.approach_quote || '',
    keyFeatures: Array.isArray(row.key_features) ? row.key_features : [],
    outcome: row.outcome || '',
    liveUrl: sanitizeUrl(row.live_url) || undefined,
    sortOrder: row.sort_order ?? 0,
    updatedAt: row.updated_at,
  }
}

function projectToRowPayload(project: ManagedProject, sortOrder: number) {
  return {
    slug: project.slug.trim(),
    title: project.title.trim(),
    category: project.category,
    badge_label: project.badgeLabel.trim() || project.category.toUpperCase(),
    is_placeholder: Boolean(project.isPlaceholder),
    short_description: project.shortDescription.trim(),
    cover_image: sanitizeUrl(project.coverImage),
    cover_alt: project.coverAlt.trim() || project.title.trim(),
    gallery_images: project.galleryImages
      .map((g) => ({
        url: sanitizeUrl(g.url),
        alt: (g.alt ?? '').trim(),
        caption: (g.caption ?? '').trim(),
      }))
      .filter((g) => g.url.length > 0),
    metadata: {
      client: project.metadata.client.trim(),
      role: project.metadata.role.trim(),
      year: project.metadata.year.trim(),
      stack: project.metadata.stack.trim(),
      status: project.metadata.status.trim(),
    },
    overview: project.overview.trim(),
    goals: project.goals.map((s) => s.trim()).filter(Boolean),
    challenges: project.challenges.map((s) => s.trim()).filter(Boolean),
    contributions: project.contributions.map((s) => s.trim()).filter(Boolean),
    approach: project.approach.trim(),
    approach_quote: project.approachQuote.trim(),
    key_features: project.keyFeatures.map((s) => s.trim()).filter(Boolean),
    outcome: project.outcome.trim(),
    live_url: sanitizeUrl(project.liveUrl) || null,
    sort_order: sortOrder,
  }
}

export async function fetchProjectsFromSupabase(): Promise<ManagedProject[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false })

  if (error) {
    throw new Error(error.message)
  }

  return (data as SupabaseProjectRow[]).map(rowToProject)
}

export async function saveProjectToSupabase(
  project: ManagedProject,
  previousId?: string
): Promise<ManagedProject> {
  if (!supabase) {
    throw new Error('Supabase is not configured.')
  }

  const payload = projectToRowPayload(project, project.sortOrder ?? 0)

  if (previousId) {
    const { data, error } = await supabase
      .from('projects')
      .update(payload)
      .eq('id', previousId)
      .select('*')
      .single()

    if (error) throw new Error(error.message)
    return rowToProject(data as SupabaseProjectRow)
  }

  const { data, error } = await supabase
    .from('projects')
    .insert(payload)
    .select('*')
    .single()

  if (error) throw new Error(error.message)
  return rowToProject(data as SupabaseProjectRow)
}

export async function deleteProjectFromSupabase(idOrSlug: { id?: string; slug: string }): Promise<void> {
  if (!supabase) {
    throw new Error('Supabase is not configured.')
  }

  const query = supabase.from('projects').delete()
  const { error } = idOrSlug.id ? await query.eq('id', idOrSlug.id) : await query.eq('slug', idOrSlug.slug)
  if (error) throw new Error(error.message)
}

export async function seedDefaultProjectsToSupabase(): Promise<ManagedProject[]> {
  if (!supabase) {
    throw new Error('Supabase is not configured.')
  }

  const rows = PROJECTS.map((p, idx) => projectToRowPayload(p, (idx + 1) * 10))
  const { data, error } = await supabase
    .from('projects')
    .upsert(rows, { onConflict: 'slug' })
    .select('*')

  if (error) throw new Error(error.message)
  return (data as SupabaseProjectRow[]).map(rowToProject)
}

export async function importProjectsToSupabase(items: ManagedProject[]): Promise<ManagedProject[]> {
  if (!supabase) {
    throw new Error('Supabase is not configured.')
  }

  const rows = items.map((p, idx) =>
    projectToRowPayload(
      {
        ...p,
        slug: slugifyProjectTitle(p.slug || p.title) || `project-${Date.now()}-${idx}`,
      },
      p.sortOrder ?? (idx + 1) * 10
    )
  )

  const { data, error } = await supabase
    .from('projects')
    .upsert(rows, { onConflict: 'slug' })
    .select('*')

  if (error) throw new Error(error.message)
  return (data as SupabaseProjectRow[]).map(rowToProject)
}

export async function reorderProjectsInSupabase(orderedIds: string[]): Promise<void> {
  if (!supabase) {
    throw new Error('Supabase is not configured.')
  }
  const updates = orderedIds.map((id, idx) =>
    supabase!.from('projects').update({ sort_order: (idx + 1) * 10 }).eq('id', id)
  )
  const results = await Promise.all(updates)
  const firstError = results.find((r) => r.error)?.error
  if (firstError) throw new Error(firstError.message)
}
