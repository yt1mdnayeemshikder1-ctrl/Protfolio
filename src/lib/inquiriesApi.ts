import { SITE_INFO } from '../data/siteData'
import { supabase } from './supabase'

export type InquiryStatus = 'new' | 'read' | 'replied'

export interface InquiryItem {
  id: string
  fullName: string
  email: string
  subject: string
  projectType: string
  details: string
  status: InquiryStatus
  createdAt: string
}

export interface SiteSettings {
  contactEmail: string
  contactWhatsapp: string
  autoReplyMessage: string
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  contactEmail: SITE_INFO.email,
  contactWhatsapp: '8801630380805',
  autoReplyMessage:
    'Thank you for reaching out! I have received your project inquiry and will review it shortly. I typically reply via Email or WhatsApp within 24 hours.',
}

function cleanPhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '')
}

export function buildWhatsappUrl(phone: string): string {
  const digits = cleanPhoneDigits(phone)
  return digits ? `https://wa.me/${digits}` : SITE_INFO.whatsappUrl
}

export async function fetchSiteSettings(): Promise<SiteSettings> {
  if (!supabase) return DEFAULT_SITE_SETTINGS
  try {
    const { data, error } = await supabase
      .from('site_settings')
      .select('contact_email, contact_whatsapp, auto_reply_message')
      .eq('id', 1)
      .maybeSingle()

    if (error || !data) return DEFAULT_SITE_SETTINGS
    return {
      contactEmail: data.contact_email?.trim() || DEFAULT_SITE_SETTINGS.contactEmail,
      contactWhatsapp:
        cleanPhoneDigits(data.contact_whatsapp ?? '') || DEFAULT_SITE_SETTINGS.contactWhatsapp,
      autoReplyMessage: data.auto_reply_message?.trim() || DEFAULT_SITE_SETTINGS.autoReplyMessage,
    }
  } catch {
    return DEFAULT_SITE_SETTINGS
  }
}

export async function saveSiteSettings(settings: SiteSettings): Promise<SiteSettings> {
  if (!supabase) throw new Error('Supabase is not configured.')
  const payload = {
    id: 1,
    contact_email: settings.contactEmail.trim() || DEFAULT_SITE_SETTINGS.contactEmail,
    contact_whatsapp:
      cleanPhoneDigits(settings.contactWhatsapp) || DEFAULT_SITE_SETTINGS.contactWhatsapp,
    auto_reply_message:
      settings.autoReplyMessage.trim() || DEFAULT_SITE_SETTINGS.autoReplyMessage,
    updated_at: new Date().toISOString(),
  }
  const { error } = await supabase.from('site_settings').upsert(payload, { onConflict: 'id' })
  if (error) throw new Error(error.message)
  return {
    contactEmail: payload.contact_email,
    contactWhatsapp: payload.contact_whatsapp,
    autoReplyMessage: payload.auto_reply_message,
  }
}

export async function submitInquiry(input: {
  fullName: string
  email: string
  subject: string
  projectType: string
  details: string
}): Promise<{ savedToDb: boolean; error?: string }> {
  if (!supabase) {
    return { savedToDb: false, error: 'Database not configured yet.' }
  }
  const { error } = await supabase.from('inquiries').insert({
    full_name: input.fullName.trim(),
    email: input.email.trim(),
    subject: input.subject.trim(),
    project_type: input.projectType.trim(),
    details: input.details.trim(),
    status: 'new',
  })
  if (error) {
    return { savedToDb: false, error: error.message }
  }
  return { savedToDb: true }
}

export async function fetchInquiries(): Promise<InquiryItem[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return (data ?? []).map((row) => ({
    id: String(row.id),
    fullName: String(row.full_name ?? ''),
    email: String(row.email ?? ''),
    subject: String(row.subject ?? ''),
    projectType: String(row.project_type ?? ''),
    details: String(row.details ?? ''),
    status: (row.status === 'read' || row.status === 'replied' ? row.status : 'new') as InquiryStatus,
    createdAt: String(row.created_at ?? ''),
  }))
}

export async function updateInquiryStatus(id: string, status: InquiryStatus): Promise<void> {
  if (!supabase) throw new Error('Supabase is not configured.')
  const { error } = await supabase.from('inquiries').update({ status }).eq('id', id)
  if (error) throw new Error(error.message)
}

export async function deleteInquiry(id: string): Promise<void> {
  if (!supabase) throw new Error('Supabase is not configured.')
  const { error } = await supabase.from('inquiries').delete().eq('id', id)
  if (error) throw new Error(error.message)
}
