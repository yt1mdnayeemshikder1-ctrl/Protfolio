import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() ?? ''
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ?? ''

export const isSupabaseConfigured =
  supabaseUrl.length > 0 &&
  supabaseAnonKey.length > 0 &&
  supabaseUrl.startsWith('https://') &&
  !supabaseUrl.includes('your-project-id')

export const PROJECT_IMAGES_BUCKET = 'project-images'

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null

export function getSupabaseHostLabel(): string {
  if (!isSupabaseConfigured) return 'Not configured'
  try {
    return new URL(supabaseUrl).host
  } catch {
    return supabaseUrl
  }
}

export async function uploadProjectImage(file: File, folder = 'projects'): Promise<string> {
  if (!supabase) {
    throw new Error('Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.')
  }

  const maxBytes = 8 * 1024 * 1024 // 8 MB safety guard
  if (file.size > maxBytes) {
    throw new Error('Image is larger than 8 MB. Please compress it before uploading.')
  }

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']
  if (!allowedTypes.includes(file.type)) {
    throw new Error('Only JPG, PNG, WebP, GIF, or AVIF images are supported.')
  }

  const rawExt = file.name.split('.').pop()?.toLowerCase() ?? 'jpg'
  const safeExt = rawExt.replace(/[^a-z0-9]/g, '') || 'jpg'
  const uniqueName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`

  const { error } = await supabase.storage
    .from(PROJECT_IMAGES_BUCKET)
    .upload(uniqueName, file, {
      cacheControl: '31536000',
      upsert: false,
      contentType: file.type,
    })

  if (error) {
    throw new Error(error.message)
  }

  const { data } = supabase.storage.from(PROJECT_IMAGES_BUCKET).getPublicUrl(uniqueName)
  return data.publicUrl
}
