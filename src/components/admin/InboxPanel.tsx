import { useCallback, useEffect, useState, type FormEvent } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  RefreshCw,
  Save,
  Trash2,
} from 'lucide-react'
import {
  DEFAULT_SITE_SETTINGS,
  deleteInquiry,
  fetchInquiries,
  fetchSiteSettings,
  saveSiteSettings,
  updateInquiryStatus,
  type InquiryItem,
  type InquiryStatus,
  type SiteSettings,
} from '../../lib/inquiriesApi'

interface InboxPanelProps {
  onToast: (type: 'success' | 'error', message: string) => void
}

const STATUS_BADGE: Record<InquiryStatus, string> = {
  new: 'bg-[#ff5602]/15 text-[#ff5602] border-[#ff5602]/40',
  read: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  replied: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
}

export function InboxPanel({ onToast }: InboxPanelProps) {
  const [inquiries, setInquiries] = useState<InquiryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filter, setFilter] = useState<'all' | InquiryStatus>('all')

  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS)
  const [savingSettings, setSavingSettings] = useState(false)

  const loadData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [rows, loadedSettings] = await Promise.all([fetchInquiries(), fetchSiteSettings()])
      setInquiries(rows)
      setSettings(loadedSettings)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not load inbox. Make sure you ran the updated supabase/schema.sql.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadData()
  }, [loadData])

  const handleStatusChange = async (id: string, status: InquiryStatus) => {
    try {
      await updateInquiryStatus(id, status)
      setInquiries((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)))
      onToast('success', `Marked as ${status}.`)
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Status update failed.')
    }
  }

  const handleDelete = async (item: InquiryItem) => {
    if (!window.confirm(`Delete inquiry from "${item.fullName}"?`)) return
    try {
      await deleteInquiry(item.id)
      setInquiries((prev) => prev.filter((row) => row.id !== item.id))
      onToast('success', 'Inquiry deleted.')
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Delete failed.')
    }
  }

  const handleSaveSettings = async (event: FormEvent) => {
    event.preventDefault()
    setSavingSettings(true)
    try {
      const saved = await saveSiteSettings(settings)
      setSettings(saved)
      onToast('success', 'Contact & Auto-Reply settings saved!')
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Could not save settings.')
    } finally {
      setSavingSettings(false)
    }
  }

  const filtered = filter === 'all' ? inquiries : inquiries.filter((i) => i.status === filter)
  const newCount = inquiries.filter((i) => i.status === 'new').length

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-[36px] font-bold leading-none text-[#eaeaea] md:text-[44px]">
            Client Inbox &amp; Auto-Reply
          </h1>
          <p className="mt-1.5 font-body text-[14px] text-[#888888]">
            Manage inquiries, reply via Email or WhatsApp, and customize your auto-reply message.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadData()}
          disabled={loading}
          className="inline-flex h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#222222] bg-[#0e0e0e] px-4 font-mono text-[11px] text-[#cccccc] uppercase transition-colors hover:border-[#ff5602] hover:text-white disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Contact & Auto-Reply Settings Form */}
      <form
        onSubmit={handleSaveSettings}
        className="space-y-4 rounded-[20px] border border-[#222222] bg-[#0e0e0e] p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-[24px] font-semibold text-[#eaeaea]">
            Contact &amp; Auto-Reply Settings
          </h2>
          <span className="font-mono text-[11px] text-[#ff5602] uppercase">
            Live on /contact
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label
              htmlFor="setting-email"
              className="mb-1.5 block font-mono text-[11px] text-[#888888] uppercase"
            >
              Notification Email
            </label>
            <input
              id="setting-email"
              type="email"
              required
              value={settings.contactEmail}
              onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
              className="w-full rounded-[12px] border border-[#222222] bg-[#050505] px-4 py-2.5 font-body text-[14px] text-[#eaeaea] focus:border-[#ff5602] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="setting-whatsapp"
              className="mb-1.5 block font-mono text-[11px] text-[#888888] uppercase"
            >
              WhatsApp Number (with country code)
            </label>
            <input
              id="setting-whatsapp"
              type="text"
              required
              value={settings.contactWhatsapp}
              onChange={(e) => setSettings({ ...settings, contactWhatsapp: e.target.value })}
              placeholder="8801630380805"
              className="w-full rounded-[12px] border border-[#222222] bg-[#050505] px-4 py-2.5 font-mono text-[13px] text-[#eaeaea] focus:border-[#ff5602] focus:outline-none"
            />
          </div>
          <div className="md:col-span-2">
            <label
              htmlFor="setting-auto-reply"
              className="mb-1.5 block font-mono text-[11px] text-[#888888] uppercase"
            >
              Auto-Reply Message (shown instantly to every client after submitting the form)
            </label>
            <textarea
              id="setting-auto-reply"
              rows={3}
              required
              value={settings.autoReplyMessage}
              onChange={(e) => setSettings({ ...settings, autoReplyMessage: e.target.value })}
              className="w-full rounded-[12px] border border-[#222222] bg-[#050505] px-4 py-3 font-body text-[14px] text-[#eaeaea] focus:border-[#ff5602] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="max-w-[600px] font-mono text-[11px] leading-[1.5] text-[#888888]">
            Note: Inquiries save here immediately and display your auto-reply message to clients.
            Background Email/WhatsApp SMS auto-sending requires connecting an external API (e.g.
            Resend / WhatsApp Cloud API).
          </p>
          <button
            type="submit"
            disabled={savingSettings}
            className="inline-flex h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[#ff5602] px-5 font-mono text-[11px] font-bold text-white uppercase transition-colors hover:bg-[#d94b04] disabled:opacity-60"
          >
            {savingSettings ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            Save Settings
          </button>
        </div>
      </form>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {(['all', 'new', 'read', 'replied'] as const).map((st) => {
          const active = filter === st
          const label =
            st === 'all'
              ? `All (${inquiries.length})`
              : st === 'new'
                ? `New (${newCount})`
                : st.toUpperCase()
          return (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`cursor-pointer rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase transition-colors ${
                active
                  ? 'border-[#ff5602] bg-[#ff5602] font-bold text-white'
                  : 'border-[#222222] bg-[#0e0e0e] text-[#888888] hover:border-[#ff5602] hover:text-white'
              }`}
            >
              {label}
            </button>
          )
        })}
      </div>

      {/* Error Notice */}
      {error && (
        <div className="flex items-start gap-3 rounded-[14px] border border-red-500/40 bg-red-500/10 p-4 font-body text-[14px] text-red-200">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
          <div>
            <p className="font-semibold">Database table setup needed</p>
            <p className="mt-0.5 text-[13px] opacity-90">{error}</p>
          </div>
        </div>
      )}

      {/* Inquiries List */}
      {loading ? (
        <div className="flex items-center justify-center rounded-[20px] border border-[#222222] bg-[#0e0e0e] py-16 font-mono text-[12px] text-[#888888]">
          <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#ff5602]" />
          Loading messages...
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-[20px] border border-dashed border-[#222222] bg-[#0e0e0e] px-6 py-14 text-center font-body text-[14px] text-[#888888]">
          No client inquiries yet.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const replyMailto = `mailto:${encodeURIComponent(item.email)}?subject=${encodeURIComponent(
              `Re: ${item.subject}`
            )}&body=${encodeURIComponent(
              `Hi ${item.fullName},\n\n${settings.autoReplyMessage}\n\nBest regards,\nMD. Nayeem Shikder`
            )}`
            const replyWhatsapp = `https://wa.me/${settings.contactWhatsapp}?text=${encodeURIComponent(
              `New Lead Follow-up — ${item.fullName} (${item.email})\nSubject: ${item.subject}\n\n${item.details}`
            )}`

            return (
              <article
                key={item.id}
                className="space-y-4 rounded-[20px] border border-[#222222] bg-[#0e0e0e] p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${STATUS_BADGE[item.status]}`}
                      >
                        {item.status}
                      </span>
                      {item.projectType && (
                        <span className="font-mono text-[11px] text-[#888888]">
                          {item.projectType}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-[24px] font-semibold text-[#eaeaea]">
                      {item.subject}
                    </h3>
                    <p className="font-mono text-[12px] text-[#cccccc]">
                      {item.fullName} ·{' '}
                      <a href={`mailto:${item.email}`} className="text-[#ff5602] hover:underline">
                        {item.email}
                      </a>
                    </p>
                  </div>

                  <span className="font-mono text-[11px] text-[#888888]">
                    {item.createdAt ? new Date(item.createdAt).toLocaleString() : ''}
                  </span>
                </div>

                <p className="rounded-[12px] border border-[#222222] bg-[#050505] p-4 font-body text-[14px] leading-[1.65] whitespace-pre-wrap text-[#cccccc]">
                  {item.details}
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={replyMailto}
                    onClick={() => void handleStatusChange(item.id, 'replied')}
                    className="inline-flex h-[38px] items-center gap-2 rounded-full bg-[#ff5602] px-4 font-mono text-[11px] font-bold text-white uppercase hover:bg-[#d94b04]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Reply via Email
                  </a>
                  <a
                    href={replyWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-[38px] items-center gap-2 rounded-full border border-[#222222] px-4 font-mono text-[11px] text-[#eaeaea] uppercase hover:border-[#ff5602]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Forward to WhatsApp
                  </a>
                  {item.status !== 'replied' && (
                    <button
                      type="button"
                      onClick={() => void handleStatusChange(item.id, 'replied')}
                      className="inline-flex h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 font-mono text-[11px] text-emerald-300 uppercase hover:bg-emerald-600 hover:text-white"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Mark Replied
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => void handleDelete(item)}
                    aria-label="Delete inquiry"
                    className="ml-auto inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full border border-[#222222] text-[#888888] hover:border-red-500/70 hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
