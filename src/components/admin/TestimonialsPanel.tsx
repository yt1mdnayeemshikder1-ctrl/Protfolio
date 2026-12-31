import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import {
  AlertTriangle,
  GripVertical,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { ADMIN_TEXT, type AdminLang } from '../../data/adminTranslations'
import { isSupabaseConfigured, uploadProjectImage } from '../../lib/supabase'
import {
  deleteTestimonial,
  fetchTestimonials,
  reorderTestimonials,
  saveTestimonial,
  type ManagedTestimonial,
} from '../../lib/testimonialsApi'
import { StarRating } from '../StarRating'

interface TestimonialsPanelProps {
  onToast: (type: 'success' | 'error', message: string) => void
  adminLang?: AdminLang
}

const EMPTY_FORM: ManagedTestimonial = {
  clientName: '',
  businessName: '',
  rating: 5,
  avatarUrl: '',
  reviewText: '',
  sortOrder: 10,
}

export function TestimonialsPanel({ onToast, adminLang = 'en' }: TestimonialsPanelProps) {
  const tx = ADMIN_TEXT[adminLang]
  const tr = tx.testimonials

  const [items, setItems] = useState<ManagedTestimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | undefined>(undefined)
  const [form, setForm] = useState<ManagedTestimonial>(EMPTY_FORM)
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [dragOverId, setDragOverId] = useState<string | null>(null)

  const handleDrop = async (targetId: string) => {
    const sourceId = draggingId
    setDraggingId(null)
    setDragOverId(null)
    if (!sourceId || sourceId === targetId) return
    const fromIdx = items.findIndex((i) => i.id === sourceId)
    const toIdx = items.findIndex((i) => i.id === targetId)
    if (fromIdx === -1 || toIdx === -1) return

    const prevItems = items
    const reordered = [...items]
    const [moved] = reordered.splice(fromIdx, 1)
    reordered.splice(toIdx, 0, moved)
    const updated = reordered.map((item, idx) => ({ ...item, sortOrder: (idx + 1) * 10 }))
    setItems(updated)

    try {
      const ids = updated.map((i) => i.id).filter((id): id is string => Boolean(id))
      await reorderTestimonials(ids)
      onToast(
        'success',
        adminLang === 'bn'
          ? 'রিভিউয়ের ক্রম আপডেট হয়েছে!'
          : 'Review order updated on your live site!'
      )
    } catch (err) {
      setItems(prevItems)
      onToast('error', err instanceof Error ? err.message : 'Reorder failed.')
    }
  }

  const loadData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const rows = await fetchTestimonials()
      setItems(rows)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not load testimonials. Make sure public.testimonials table exists.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    fetchTestimonials()
      .then((rows) => {
        if (!active) return
        setItems(rows)
        setError(null)
      })
      .catch((err: unknown) => {
        if (!active) return
        setError(err instanceof Error ? err.message : 'Could not load testimonials.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const resetForm = () => {
    setEditingId(undefined)
    setForm({ ...EMPTY_FORM, sortOrder: (items.length + 1) * 10 })
  }

  const handleEdit = (item: ManagedTestimonial) => {
    setEditingId(item.id)
    setForm({ ...item })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAvatarUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setUploading(true)
    try {
      const url = await uploadProjectImage(file, 'testimonials')
      setForm((prev) => ({ ...prev, avatarUrl: url }))
      onToast('success', 'Client image uploaded.')
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Image upload failed.')
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!form.clientName.trim() || !form.reviewText.trim()) {
      onToast('error', 'Client name and review text are required.')
      return
    }
    setSaving(true)
    try {
      await saveTestimonial(form, editingId)
      await loadData()
      onToast('success', editingId ? 'Review updated!' : 'Review published live!')
      resetForm()
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Could not save review.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (item: ManagedTestimonial) => {
    if (!item.id) return
    if (!window.confirm(`Delete review from "${item.clientName}"?`)) return
    try {
      await deleteTestimonial(item.id)
      await loadData()
      if (editingId === item.id) resetForm()
      onToast('success', 'Review deleted.')
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Delete failed.')
    }
  }

  const inputClass =
    'w-full rounded-[12px] border border-[#222222] bg-[#050505] px-4 py-2.5 font-body text-[14px] text-[#eaeaea] placeholder:text-[#666666] focus:border-[#ff5602] focus:outline-none'
  const labelClass = 'mb-1.5 block font-mono text-[11px] text-[#888888] uppercase'

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-[36px] font-bold leading-none text-[#eaeaea] md:text-[44px]">
            {tr.title}
          </h1>
          <p className="mt-1.5 font-body text-[14px] text-[#888888]">{tr.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => void loadData()}
          disabled={loading}
          className="inline-flex h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#222222] bg-[#0e0e0e] px-4 font-mono text-[11px] text-[#cccccc] uppercase transition-colors hover:border-[#ff5602] hover:text-white disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          {tx.refresh}
        </button>
      </div>

      {/* Add / Edit Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-[20px] border border-[#222222] bg-[#0e0e0e] p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-[24px] font-semibold text-[#eaeaea]">
            {editingId ? tr.editHeading : tr.addHeading}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-[#222222] px-3.5 font-mono text-[10px] text-[#cccccc] uppercase hover:border-[#ff5602]"
            >
              <X className="h-3.5 w-3.5" />
              {tx.cancel}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="rev-name" className={labelClass}>
              {tr.clientNameLabel}
            </label>
            <input
              id="rev-name"
              type="text"
              required
              value={form.clientName}
              onChange={(e) => setForm({ ...form, clientName: e.target.value })}
              placeholder="e.g. Sarah Johnson"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="rev-business" className={labelClass}>
              {tr.businessLabel}
            </label>
            <input
              id="rev-business"
              type="text"
              value={form.businessName}
              onChange={(e) => setForm({ ...form, businessName: e.target.value })}
              placeholder="e.g. Studio North"
              className={inputClass}
            />
          </div>

          {/* Clickable Half-Star Rating */}
          <div className="md:col-span-2">
            <span className={labelClass}>{tr.ratingLabel}</span>
            <div className="flex h-[46px] items-center gap-3 rounded-[12px] border border-[#222222] bg-[#050505] px-4">
              <StarRating
                rating={form.rating}
                size="md"
                interactive
                onChange={(next) => setForm({ ...form, rating: next })}
              />
              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      rating: Math.max(0.5, Math.round((form.rating - 0.5) * 2) / 2),
                    })
                  }
                  aria-label="Decrease rating by 0.5"
                  className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#222222] font-mono text-[12px] text-[#cccccc] hover:border-[#eab308] hover:text-[#eab308]"
                >
                  -
                </button>
                <span className="min-w-[54px] text-center font-mono text-[12px] font-bold text-[#eab308]">
                  {form.rating.toFixed(1)} / 5
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      rating: Math.min(5, Math.round((form.rating + 0.5) * 2) / 2),
                    })
                  }
                  aria-label="Increase rating by 0.5"
                  className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#222222] font-mono text-[12px] text-[#cccccc] hover:border-[#eab308] hover:text-[#eab308]"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Client Avatar Upload + URL */}
          <div className="md:col-span-2">
            <span className={labelClass}>{tr.imageLabel}</span>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#222222] bg-[#050505] font-display text-[22px] font-bold text-[#ff5602]">
                {form.avatarUrl ? (
                  <img
                    src={form.avatarUrl}
                    alt="Client preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  (form.clientName.trim().charAt(0) || 'C').toUpperCase()
                )}
              </div>
              <input
                type="url"
                value={form.avatarUrl}
                onChange={(e) => setForm({ ...form, avatarUrl: e.target.value })}
                placeholder="https://... (optional)"
                className={`${inputClass} flex-1 font-mono text-[12px]`}
              />
              <label
                className={`inline-flex h-[42px] shrink-0 items-center justify-center gap-2 rounded-full border border-[#ff5602] px-4 font-mono text-[11px] font-semibold text-[#ff5602] uppercase transition-colors hover:bg-[#ff5602] hover:text-white ${
                  uploading || !isSupabaseConfigured
                    ? 'cursor-not-allowed opacity-50'
                    : 'cursor-pointer'
                }`}
              >
                {uploading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Upload className="h-3.5 w-3.5" />
                )}
                {tr.uploadPhoto}
                <input
                  type="file"
                  accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp"
                  disabled={uploading || !isSupabaseConfigured}
                  onChange={handleAvatarUpload}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="rev-text" className={labelClass}>
              {tr.reviewLabel}
            </label>
            <textarea
              id="rev-text"
              rows={3}
              required
              value={form.reviewText}
              onChange={(e) => setForm({ ...form, reviewText: e.target.value })}
              placeholder="Write the client's genuine feedback..."
              className={inputClass}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving || uploading}
            className="inline-flex h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[#ff5602] px-6 font-mono text-[11px] font-bold text-white uppercase transition-colors hover:bg-[#d94b04] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : editingId ? (
              <Save className="h-4 w-4" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            {editingId ? tr.updateBtn : tr.publishBtn}
          </button>
        </div>
      </form>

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

      {/* List */}
      {loading ? (
        <div className="flex items-center justify-center rounded-[20px] border border-[#222222] bg-[#0e0e0e] py-14 font-mono text-[12px] text-[#888888]">
          <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#ff5602]" />
          {tr.loading}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-[20px] border border-dashed border-[#222222] bg-[#0e0e0e] px-6 py-12 text-center font-body text-[14px] text-[#888888]">
          {tr.empty}
        </div>
      ) : (
        <div className="space-y-3">
          <p className="font-mono text-[11px] text-[#888888]">
            {adminLang === 'bn'
              ? '⋮⋮ মাউস দিয়ে ধরে টেনে রিভিউগুলোর ক্রম পরিবর্তন করুন — সাথে সাথে লাইভ সাইটে আপডেট হবে।'
              : '⋮⋮ Drag and drop cards to reorder — changes update instantly on your live site.'}
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {items.map((item) => {
            const tid = item.id ?? item.clientName
            const isOver = dragOverId === tid && draggingId !== tid
            return (
            <article
              key={tid}
              draggable={Boolean(item.id)}
              onDragStart={() => {
                if (item.id) setDraggingId(item.id)
              }}
              onDragOver={(e) => {
                if (!item.id) return
                e.preventDefault()
                setDragOverId(item.id)
              }}
              onDragLeave={() => {
                if (dragOverId === tid) setDragOverId(null)
              }}
              onDrop={(e) => {
                e.preventDefault()
                if (item.id) void handleDrop(item.id)
              }}
              onDragEnd={() => {
                setDraggingId(null)
                setDragOverId(null)
              }}
              className={`flex h-[240px] min-w-0 flex-col justify-between gap-4 overflow-hidden rounded-[20px] border bg-[#0e0e0e] p-5 transition-all ${
                isOver
                  ? 'border-[#ff5602] ring-2 ring-[#ff5602]/30'
                  : 'border-[#222222] hover:border-[#ff5602]/50'
              } ${draggingId === tid ? 'opacity-50' : ''} ${
                item.id ? 'cursor-grab active:cursor-grabbing' : ''
              }`}
            >
              <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-3">
                <div className="flex shrink-0 items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <StarRating rating={item.rating} size="sm" />
                    <span className="font-mono text-[11px] font-semibold text-[#eab308]">
                      {item.rating.toFixed(1)}
                    </span>
                  </div>
                  <GripVertical className="h-4 w-4 text-[#666666]" aria-hidden="true" />
                </div>
                <div className="min-h-0 flex-1 overflow-y-auto pr-1.5">
                  <p className="font-body text-[14px] leading-[1.6] whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-[#cccccc]">
                    &ldquo;{item.reviewText}&rdquo;
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#222222] pt-4">
                <div className="flex min-w-0 items-center gap-3">
                  {item.avatarUrl ? (
                    <img
                      src={item.avatarUrl}
                      alt={item.clientName}
                      className="h-10 w-10 shrink-0 rounded-full border border-[#ff5602]/40 object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#ff5602]/40 bg-[#ff5602]/15 font-display text-[18px] font-bold text-[#ff5602]">
                      {(item.clientName.trim().charAt(0) || 'C').toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-display text-[18px] font-semibold text-[#eaeaea]">
                      {item.clientName}
                    </p>
                    <p className="truncate font-mono text-[11px] text-[#888888] uppercase">
                      {item.businessName}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(item)}
                    className="inline-flex h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-[#222222] px-3.5 font-mono text-[10px] text-[#eaeaea] uppercase hover:border-[#ff5602]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    {tx.edit}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(item)}
                    aria-label={tx.delete}
                    className="inline-flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-full border border-[#222222] text-[#888888] hover:border-red-500/70 hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
            )
          })}
          </div>
        </div>
      )}
    </div>
  )
}
