import { useEffect, useState, type FormEvent } from 'react'
import { ArrowUpRight, Globe, Mail, MessageCircle, Send } from 'lucide-react'
import { Badge } from '../components/Badge'
import { Breadcrumb } from '../components/Breadcrumb'
import { Button } from '../components/Button'
import { Seo } from '../components/Seo'
import { useLanguage } from '../context/LanguageContext'
import { LOCALIZED_AUTHOR_NAME } from '../data/projectDetailTranslations'
import { SITE_INFO } from '../data/siteData'
import {
  buildWhatsappUrl,
  DEFAULT_SITE_SETTINGS,
  fetchSiteSettings,
  submitInquiry,
  type SiteSettings,
} from '../lib/inquiriesApi'

interface FormState {
  fullName: string
  email: string
  subject: string
  projectType: string
  details: string
}

export function ContactPage() {
  const { lang, t, c } = useLanguage()
  const cp = c.contactPage
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    subject: '',
    projectType: cp.projectTypes[0] ?? 'WordPress Website Development',
    details: '',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submittedNotice, setSubmittedNotice] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [savedToInbox, setSavedToInbox] = useState(false)
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS)

  useEffect(() => {
    let active = true
    fetchSiteSettings().then((loaded) => {
      if (active) setSettings(loaded)
    })
    return () => {
      active = false
    }
  }, [])

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {}
    if (!form.fullName.trim()) next.fullName = cp.errName
    if (!form.email.trim()) {
      next.email = cp.errEmailReq
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = cp.errEmailInvalid
    }
    const rawUrl = form.subject.trim()
    if (rawUrl) {
      const normalized = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`
      try {
        const parsed = new URL(normalized)
        if (!parsed.hostname.includes('.')) next.subject = cp.errSubject
      } catch {
        next.subject = cp.errSubject
      }
    }
    if (!form.projectType.trim()) next.projectType = cp.projectType
    if (!form.details.trim() || form.details.trim().length < 10) {
      next.details = cp.errDetails
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) {
      setSubmittedNotice(false)
      return
    }
    setSubmitting(true)
    const websiteLine = form.subject.trim() ? `\nWebsite URL: ${form.subject.trim()}` : ''
    const result = await submitInquiry({
      ...form,
      subject: form.projectType,
      details: `${form.details.trim()}${websiteLine}`,
    })
    setSubmitting(false)
    setSavedToInbox(result.savedToDb)
    setSubmittedNotice(true)
  }

  const mailtoDraft = `mailto:${settings.contactEmail}?subject=${encodeURIComponent(
    `Project Inquiry: ${form.projectType}`
  )}&body=${encodeURIComponent(
    `Name: ${form.fullName}\nEmail: ${form.email}\nService: ${form.projectType}${
      form.subject.trim() ? `\nWebsite URL: ${form.subject.trim()}` : ''
    }\n\nProject Details:\n${form.details}`
  )}`

  const whatsappDraft = `${buildWhatsappUrl(settings.contactWhatsapp)}?text=${encodeURIComponent(
    `Hi ${SITE_INFO.fullName},\nName: ${form.fullName}\nService: ${form.projectType}${
      form.subject.trim() ? `\nWebsite URL: ${form.subject.trim()}` : ''
    }\n\nDetails: ${form.details}`
  )}`

  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_INFO.portfolioUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_INFO.portfolioUrl}/contact` },
    ],
  }

  return (
    <>
      <Seo
        title={`Contact Me | ${SITE_INFO.fullName}`}
        description="Get in touch with Nayeem Shikder for WordPress, Shopify, Webflow, Wix, Squarespace, Framer, or custom website development projects."
        path="/contact"
        schema={breadcrumbSchema}
      />

      <section className="mx-auto w-full max-w-[1360px] px-5 pt-[124px] pb-20 md:px-10 md:pt-[152px] md:pb-[100px]">
        <Breadcrumb items={[{ label: t.nav.home, to: '/' }, { label: t.nav.contact }]} />

        <div className="mb-12 max-w-[720px] md:mb-16">
          <Badge className="mb-5">{t.nav.contact}</Badge>
          <h1 className="text-hero-h1 mb-4">{t.common.contactTitle}</h1>
          <p className="font-body text-[17px] leading-[1.6] tracking-[-0.02em] text-[#cccccc]">
            {t.common.contactDesc}
          </p>
        </div>

        <div className="reveal-grid grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Direct Contact Panel */}
          <div className="space-y-5 lg:col-span-5">
            <div className="spotlight-card rounded-[20px] border border-[#222222] bg-[#0e0e0e] p-7 md:p-9">
              <p className="mb-6 font-mono text-[12px] tracking-[-0.02em] text-[#ff5602] uppercase">
                {cp.directTag}
              </p>

              <div className="space-y-6">
                <div>
                  <p className="mb-1 font-mono text-[11px] text-[#888888] uppercase">
                    {cp.nameLabel}
                  </p>
                  <p className="font-display text-[20px] font-medium text-[#eaeaea]">
                    {LOCALIZED_AUTHOR_NAME[lang]}
                  </p>
                </div>

                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="group flex items-start gap-3 border-t border-[#222222] pt-5"
                >
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-[#ff5602]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[11px] text-[#888888] uppercase">
                      {cp.emailLabel}
                    </p>
                    <p className="break-all font-mono text-[14px] text-[#eaeaea] group-hover:text-[#ff5602]">
                      {SITE_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 border-t border-[#222222] pt-5"
                >
                  <MessageCircle
                    className="mt-1 h-4 w-4 shrink-0 text-[#ff5602]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[11px] text-[#888888] uppercase">WhatsApp</p>
                    <p className="font-mono text-[14px] text-[#eaeaea] group-hover:text-[#ff5602]">
                      {SITE_INFO.whatsappDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE_INFO.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 border-t border-[#222222] pt-5"
                >
                  <Globe className="mt-1 h-4 w-4 shrink-0 text-[#ff5602]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[11px] text-[#888888] uppercase">
                      {cp.portfolioLabel}
                    </p>
                    <p className="font-mono text-[14px] text-[#eaeaea] group-hover:text-[#ff5602]">
                      {SITE_INFO.portfolioUrl}/
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="spotlight-card rounded-[20px] border border-[#222222] bg-[#0e0e0e] p-7 md:p-9">
              <p className="mb-5 font-mono text-[12px] tracking-[-0.02em] text-[#ff5602] uppercase">
                {cp.socialTag}
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SITE_INFO.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="spotlight-card flex items-center justify-between rounded-[12px] border border-[#222222] bg-[#050505] px-4 py-3 font-mono text-[13px] text-[#cccccc] transition-colors hover:border-[#ff5602] hover:text-[#eaeaea]"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#ff5602]" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="spotlight-card no-spotlight-tilt rounded-[20px] border border-[#222222] bg-[#0e0e0e] p-7 md:p-10 lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[12px] tracking-[-0.02em] text-[#ff5602] uppercase">
                {cp.formTag}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block font-mono text-[12px] text-[#cccccc] uppercase"
                  >
                    {cp.fullName}
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder={cp.fullNamePlaceholder}
                    className="w-full rounded-[12px] border border-[#222222] bg-[#050505] px-4 py-3 font-body text-[14px] text-[#eaeaea] placeholder:text-[#555555] focus:border-[#ff5602] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#ff5602]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-mono text-[12px] text-[#cccccc] uppercase"
                  >
                    {cp.emailAddress}
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-[12px] border border-[#222222] bg-[#050505] px-4 py-3 font-body text-[14px] text-[#eaeaea] placeholder:text-[#555555] focus:border-[#ff5602] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#ff5602]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block font-mono text-[12px] text-[#cccccc] uppercase"
                  >
                    {cp.subject}
                  </label>
                  <input
                    id="subject"
                    type="url"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder={cp.subjectPlaceholder}
                    className="w-full rounded-[12px] border border-[#222222] bg-[#050505] px-4 py-3 font-body text-[14px] text-[#eaeaea] placeholder:text-[#555555] focus:border-[#ff5602] focus:outline-none"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#ff5602]">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="projectType"
                    className="mb-2 block font-mono text-[12px] text-[#cccccc] uppercase"
                  >
                    {cp.projectType}
                  </label>
                  <select
                    id="projectType"
                    required
                    value={form.projectType}
                    onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                    className="w-full rounded-[12px] border border-[#222222] bg-[#050505] px-4 py-3 font-body text-[14px] text-[#eaeaea] focus:border-[#ff5602] focus:outline-none"
                  >
                    {cp.projectTypes.map((type) => (
                      <option key={type} value={type} className="bg-[#050505] text-[#eaeaea]">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="details"
                  className="mb-2 block font-mono text-[12px] text-[#cccccc] uppercase"
                >
                  {cp.projectDetails}
                </label>
                <textarea
                  id="details"
                  rows={5}
                  required
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  placeholder={cp.projectDetailsPlaceholder}
                  className="w-full resize-y rounded-[12px] border border-[#222222] bg-[#050505] px-4 py-3 font-body text-[14px] text-[#eaeaea] placeholder:text-[#555555] focus:border-[#ff5602] focus:outline-none"
                />
                {errors.details && (
                  <p className="mt-1.5 font-mono text-[11px] text-[#ff5602]">{errors.details}</p>
                )}
              </div>

              <Button type="submit" variant="primary" fullWidth disabled={submitting}>
                <Send className="h-4 w-4" aria-hidden="true" />
                {submitting ? 'Sending...' : t.common.sendInquiry}
              </Button>
            </form>

            {submittedNotice && (
              <div
                role="status"
                className="mt-6 space-y-4 rounded-[16px] border border-[#ff5602] bg-[#ff5602]/10 p-5"
              >
                <p className="font-mono text-[12px] font-bold text-[#ff5602] uppercase">
                  {savedToInbox ? '[ INQUIRY RECEIVED ]' : cp.validatedTag}
                </p>
                <p className="font-body text-[14px] leading-[1.6] text-[#eaeaea]">
                  {savedToInbox ? settings.autoReplyMessage : cp.validatedBody}
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={mailtoDraft}
                    className="btn-fx btn-fx-primary relative inline-flex h-[46px] items-center justify-center gap-2 overflow-hidden rounded-full border border-[#ff5602] bg-[#ff5602] px-5 font-mono text-[12px] font-bold text-white uppercase transition-all duration-300 hover:bg-[#e04b00]"
                  >
                    <Mail className="relative z-10 h-4 w-4" aria-hidden="true" />
                    <span className="relative z-10">{cp.sendEmailBtn}</span>
                  </a>
                  <a
                    href={whatsappDraft}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-fx btn-fx-outline relative inline-flex h-[46px] items-center justify-center gap-2 overflow-hidden rounded-full border border-white/20 bg-[#141110]/75 px-5 font-mono text-[12px] font-bold text-[#eaeaea] uppercase transition-all duration-300 hover:border-[#ff5602] hover:bg-[#ff5602]/10 hover:text-white"
                  >
                    <MessageCircle className="relative z-10 h-4 w-4" aria-hidden="true" />
                    <span className="relative z-10">{cp.sendWhatsappBtn}</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
