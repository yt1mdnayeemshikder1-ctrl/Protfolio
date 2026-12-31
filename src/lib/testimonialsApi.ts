import { sanitizeUrl } from './projectsApi'
import { supabase } from './supabase'

export interface ManagedTestimonial {
  id?: string
  clientName: string
  businessName: string
  rating: number
  avatarUrl: string
  reviewText: string
  sortOrder: number
  createdAt?: string
}

interface SupabaseTestimonialRow {
  id: string
  client_name: string
  business_name: string | null
  rating: number | null
  avatar_url: string | null
  review_text: string
  sort_order: number | null
  created_at: string
}

function normalizeHalfRating(raw: unknown): number {
  const num = Number(raw ?? 5)
  if (!Number.isFinite(num)) return 5
  return Math.min(5, Math.max(0.5, Math.round(num * 2) / 2))
}

function rowToTestimonial(row: SupabaseTestimonialRow): ManagedTestimonial {
  const safeRating = normalizeHalfRating(row.rating)
  return {
    id: row.id,
    clientName: String(row.client_name ?? ''),
    businessName: String(row.business_name ?? ''),
    rating: safeRating,
    avatarUrl: sanitizeUrl(row.avatar_url),
    reviewText: String(row.review_text ?? ''),
    sortOrder: Number(row.sort_order ?? 0),
    createdAt: row.created_at,
  }
}

export async function fetchTestimonials(): Promise<ManagedTestimonial[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return (data as SupabaseTestimonialRow[]).map(rowToTestimonial)
}

export async function saveTestimonial(
  item: ManagedTestimonial,
  existingId?: string
): Promise<ManagedTestimonial> {
  if (!supabase) throw new Error('Supabase is not configured.')

  const payload = {
    client_name: item.clientName.trim(),
    business_name: item.businessName.trim(),
    rating: normalizeHalfRating(item.rating),
    avatar_url: sanitizeUrl(item.avatarUrl),
    review_text: item.reviewText.trim(),
    sort_order: Number.isFinite(Number(item.sortOrder)) ? Number(item.sortOrder) : 0,
    updated_at: new Date().toISOString(),
  }

  if (existingId) {
    const { data, error } = await supabase
      .from('testimonials')
      .update(payload)
      .eq('id', existingId)
      .select('*')
      .single()
    if (error) throw new Error(error.message)
    return rowToTestimonial(data as SupabaseTestimonialRow)
  }

  const { data, error } = await supabase
    .from('testimonials')
    .insert(payload)
    .select('*')
    .single()
  if (error) throw new Error(error.message)
  return rowToTestimonial(data as SupabaseTestimonialRow)
}

export async function deleteTestimonial(id: string): Promise<void> {
  if (!supabase) throw new Error('Supabase is not configured.')
  const { error } = await supabase.from('testimonials').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

export async function reorderTestimonials(orderedIds: string[]): Promise<void> {
  if (!supabase) throw new Error('Supabase is not configured.')
  const updates = orderedIds.map((id, idx) =>
    supabase!.from('testimonials').update({ sort_order: (idx + 1) * 10 }).eq('id', id)
  )
  const results = await Promise.all(updates)
  const firstError = results.find((r) => r.error)?.error
  if (firstError) throw new Error(firstError.message)
}
