import { useCallback, useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import type { Session } from '@supabase/supabase-js'
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Copy,
  Database,
  Download,
  ExternalLink,
  FolderKanban,
  GripVertical,
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  Menu,
  MessageSquare,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { InboxPanel } from '../components/admin/InboxPanel'
import { ProjectEditorForm } from '../components/admin/ProjectEditorForm'
import { TestimonialsPanel } from '../components/admin/TestimonialsPanel'
import { ThemeToggle } from '../components/ThemeToggle'
import { useLanguage } from '../context/LanguageContext'
import { useProjects } from '../context/ProjectsContext'
import { ADMIN_TEXT, type AdminLang } from '../data/adminTranslations'
import { PROJECT_CATEGORIES, type ProjectCategory } from '../data/projects'
import { SITE_INFO } from '../data/siteData'
import {
  deleteProjectFromSupabase,
  fetchProjectsFromSupabase,
  importProjectsToSupabase,
  reorderProjectsInSupabase,
  saveProjectToSupabase,
  seedDefaultProjectsToSupabase,
  slugifyProjectTitle,
  type ManagedProject,
} from '../lib/projectsApi'
import { getSupabaseHostLabel, isSupabaseConfigured, supabase } from '../lib/supabase'

type AdminTab = 'projects' | 'editor' | 'testimonials' | 'inbox' | 'settings'

interface ToastState {
  type: 'success' | 'error'
  message: string
}

export function AdminPage() {
  const { refreshProjects } = useProjects()
  const { lang, setLang } = useLanguage()
  const adminLang: AdminLang = lang === 'bn' ? 'bn' : 'en'
  const a = ADMIN_TEXT[adminLang]
  const toggleAdminLang = () => setLang(adminLang === 'bn' ? 'en' : 'bn')

  const [session, setSession] = useState<Session | null>(null)
  const [authChecking, setAuthChecking] = useState<boolean>(isSupabaseConfigured)

  // Login state
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)
  const [loginError, setLoginError] = useState<string | null>(null)

  // Dashboard state
  const [activeTab, setActiveTab] = useState<AdminTab>('projects')
  const [openGroups, setOpenGroups] = useState<
    Record<'projects' | 'testimonials' | 'inbox' | 'settings', boolean>
  >({
    projects: true,
    testimonials: false,
    inbox: false,
    settings: false,
  })
  const toggleGroup = (key: 'projects' | 'testimonials' | 'inbox' | 'settings') =>
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }))
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [projects, setProjects] = useState<ManagedProject[]>([])
  const [dbLoading, setDbLoading] = useState(false)
  const [dbError, setDbError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<'All Projects' | ProjectCategory>(
    'All Projects'
  )
  const [editingProject, setEditingProject] = useState<ManagedProject | null>(null)
  const [draggingProjectId, setDraggingProjectId] = useState<string | null>(null)
  const [dragOverProjectId, setDragOverProjectId] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<ManagedProject | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [seeding, setSeeding] = useState(false)
  const [importing, setImporting] = useState(false)
  const [toast, setToast] = useState<ToastState | null>(null)

  // Prevent indexing of private admin panel
  useEffect(() => {
    document.title = `Admin Dashboard | ${SITE_INFO.fullName}`
    let robotsMeta = document.querySelector('meta[name="robots"]')
    const prevContent = robotsMeta?.getAttribute('content') ?? null
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta')
      robotsMeta.setAttribute('name', 'robots')
      document.head.appendChild(robotsMeta)
    }
    robotsMeta.setAttribute('content', 'noindex, nofollow')
    return () => {
      if (robotsMeta) {
        if (prevContent) {
          robotsMeta.setAttribute('content', prevContent)
        } else {
          robotsMeta.remove()
        }
      }
    }
  }, [])

  const showToast = useCallback((type: 'success' | 'error', message: string) => {
    setToast({ type, message })
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 4500)
    return () => window.clearTimeout(timer)
  }, [toast])

  // Track Supabase Auth session
  useEffect(() => {
    if (!supabase) return

    let active = true
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      setSession(data.session)
      setAuthChecking(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
    })

    return () => {
      active = false
      listener.subscription.unsubscribe()
    }
  }, [])

  const loadAdminProjects = useCallback(async () => {
    if (!supabase) return
    setDbLoading(true)
    setDbError(null)
    try {
      const rows = await fetchProjectsFromSupabase()
      setProjects(rows)
    } catch (err) {
      setDbError(err instanceof Error ? err.message : 'Failed to load projects from Supabase.')
    } finally {
      setDbLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!session || !isSupabaseConfigured) return
    let active = true
    fetchProjectsFromSupabase()
      .then((rows) => {
        if (!active) return
        setProjects(rows)
        setDbError(null)
      })
      .catch((err: unknown) => {
        if (!active) return
        setDbError(err instanceof Error ? err.message : 'Failed to load projects from Supabase.')
      })
      .finally(() => {
        if (active) setDbLoading(false)
      })
    return () => {
      active = false
    }
  }, [session])

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault()
    if (!supabase) return
    setLoginLoading(true)
    setLoginError(null)

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })

    setLoginLoading(false)
    if (error) {
      setLoginError(error.message)
      return
    }
    setPassword('')
    showToast('success', 'Signed in successfully.')
  }

  const handleLogout = async () => {
    if (!supabase) return
    await supabase.auth.signOut()
    setProjects([])
    setEditingProject(null)
    setActiveTab('projects')
    showToast('success', 'Signed out.')
  }

  const handleSaveProject = async (project: ManagedProject, existingId?: string) => {
    try {
      await saveProjectToSupabase(project, existingId)
      await Promise.all([loadAdminProjects(), refreshProjects()])
      setEditingProject(null)
      setActiveTab('projects')
      showToast(
        'success',
        existingId
          ? 'Project updated and live on your website!'
          : 'New project published and live on your website!'
      )
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Could not save project.')
    }
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteProjectFromSupabase({ id: deleteTarget.id, slug: deleteTarget.slug })
      await Promise.all([loadAdminProjects(), refreshProjects()])
      showToast('success', `"${deleteTarget.title}" deleted.`)
      setDeleteTarget(null)
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Delete failed.')
    } finally {
      setDeleting(false)
    }
  }

  const handleDuplicate = (project: ManagedProject) => {
    const copySlug = slugifyProjectTitle(`${project.slug}-copy-${Date.now().toString().slice(-4)}`)
    setEditingProject({
      ...project,
      id: undefined,
      title: `${project.title} (Copy)`,
      slug: copySlug,
      sortOrder: (projects.length + 1) * 10,
    })
    setActiveTab('editor')
  }

  const handleSeedDefaults = async () => {
    setSeeding(true)
    try {
      await seedDefaultProjectsToSupabase()
      await Promise.all([loadAdminProjects(), refreshProjects()])
      showToast('success', '6 starter project templates imported into Supabase!')
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Seed failed.')
    } finally {
      setSeeding(false)
    }
  }

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(projects, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    const dateStamp = new Date().toISOString().slice(0, 10)
    link.href = url
    link.download = `nayeem-portfolio-projects-backup-${dateStamp}.json`
    link.click()
    URL.revokeObjectURL(url)
    showToast('success', 'Projects JSON backup downloaded.')
  }

  const handleImportJson = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    setImporting(true)
    try {
      const text = await file.text()
      const parsed = JSON.parse(text)
      if (!Array.isArray(parsed)) {
        throw new Error('Invalid backup file: expected a JSON array of projects.')
      }
      await importProjectsToSupabase(parsed as ManagedProject[])
      await Promise.all([loadAdminProjects(), refreshProjects()])
      showToast('success', `${parsed.length} project(s) restored from backup!`)
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Import failed.')
    } finally {
      setImporting(false)
    }
  }

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return projects.filter((p) => {
      const matchCat = categoryFilter === 'All Projects' || p.category === categoryFilter
      const matchQuery =
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.slug.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.metadata.stack.toLowerCase().includes(query)
      return matchCat && matchQuery
    })
  }, [projects, searchQuery, categoryFilter])

  const stats = useMemo(() => {
    const realCount = projects.filter((p) => !p.isPlaceholder).length
    const placeholderCount = projects.filter((p) => p.isPlaceholder).length
    const categoriesCount = new Set(projects.map((p) => p.category)).size
    return { total: projects.length, realCount, placeholderCount, categoriesCount }
  }, [projects])

  const nextSortOrder = useMemo(() => {
    if (projects.length === 0) return 10
    const maxOrder = Math.max(...projects.map((p) => p.sortOrder ?? 0))
    return maxOrder + 10
  }, [projects])

  // Loading state while checking auth session
  if (authChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050505] text-[#eaeaea]">
        <div className="flex items-center gap-3 font-mono text-[13px] text-[#cccccc]">
          <Loader2 className="h-5 w-5 animate-spin text-[#ff5602]" />
          Checking admin session...
        </div>
      </div>
    )
  }

  // Screen 1: Setup Guide when env vars are not added yet
  if (!isSupabaseConfigured) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#050505] px-5 py-12 text-[#eaeaea]">
        <div className="w-full max-w-[680px] space-y-6 rounded-[24px] border border-[#222222] bg-[#0e0e0e] p-7 md:p-10">
          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#ff5602]/40 bg-[#ff5602]/10 px-4 py-1.5 font-mono text-[11px] font-bold text-[#ff5602] uppercase">
              <Database className="h-3.5 w-3.5" />
              Admin Setup Required
            </div>
            <ThemeToggle />
          </div>

          <div>
            <h1 className="font-display text-[38px] font-bold leading-tight text-[#eaeaea] md:text-[46px]">
              Connect Supabase to Activate Dashboard
            </h1>
            <p className="mt-2 font-body text-[15px] leading-[1.6] text-[#cccccc]">
              Your WordPress-style Project Admin Dashboard is built and ready. Connect your free
              Supabase project using these 4 quick steps — until then, your live website continues
              running smoothly with the starter portfolio projects.
            </p>
          </div>

          <ol className="space-y-3 rounded-[16px] border border-[#222222] bg-[#050505] p-5 font-body text-[14px] text-[#cccccc]">
            <li className="flex gap-3">
              <span className="font-mono font-bold text-[#ff5602]">01</span>
              <span>
                Create a free project at <strong className="text-[#eaeaea]">supabase.com</strong>.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono font-bold text-[#ff5602]">02</span>
              <span>
                Open <strong className="text-[#eaeaea]">SQL Editor → New Query</strong>, paste the
                contents of <code className="text-[#ff5602]">supabase/schema.sql</code>, and click{' '}
                <strong className="text-[#eaeaea]">Run</strong>.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono font-bold text-[#ff5602]">03</span>
              <span>
                Open <strong className="text-[#eaeaea]">Authentication → Users → Add user</strong>{' '}
                to create your Admin email &amp; password.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono font-bold text-[#ff5602]">04</span>
              <span>
                Copy Project URL &amp; anon public key into Vercel{' '}
                <strong className="text-[#eaeaea]">Settings → Environment Variables</strong> as:
                <code className="mt-1.5 block rounded-[8px] border border-[#222222] bg-[#0e0e0e] px-3 py-2 font-mono text-[12px] text-[#eaeaea]">
                  VITE_SUPABASE_URL=...
                  <br />
                  VITE_SUPABASE_ANON_KEY=...
                </code>
                Then redeploy Vercel once!
              </span>
            </li>
          </ol>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex h-[44px] items-center gap-2 rounded-full border border-[#222222] px-5 font-mono text-[11px] font-medium text-[#eaeaea] uppercase transition-colors hover:border-[#ff5602]"
            >
              Back to Website
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <span className="font-mono text-[11px] text-[#888888]">
              // NAYEEM_SHIKDER · ADMIN CMS
            </span>
          </div>
        </div>
      </div>
    )
  }

  // Screen 2: Login Screen (protected by Supabase Auth)
  if (!session) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#050505] px-5 py-12 text-[#eaeaea]">
        <div className="w-full max-w-[440px] space-y-6 rounded-[24px] border border-[#222222] bg-[#0e0e0e] p-7 md:p-9">
          <div className="flex items-center justify-between gap-2">
            <Link to="/" className="font-mono text-[13px] font-bold tracking-[0.04em] text-[#eaeaea]">
              <span className="text-[#ff5602]">//</span> NAYEEM_SHIKDER
            </Link>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleAdminLang}
                className="inline-flex h-[34px] cursor-pointer items-center rounded-full border border-[#222222] bg-[#050505] px-3 font-mono text-[11px] font-bold text-[#eaeaea] uppercase transition-colors hover:border-[#ff5602] hover:text-[#ff5602]"
              >
                {adminLang === 'bn' ? 'EN' : 'বাংলা'}
              </button>
              <ThemeToggle />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#ff5602]/40 bg-[#ff5602]/10 px-3 py-1 font-mono text-[11px] text-[#ff5602] uppercase">
              <Lock className="h-3 w-3" />
              {a.loginBadge}
            </div>
            <h1 className="font-display text-[36px] font-bold text-[#eaeaea]">{a.loginTitle}</h1>
            <p className="font-body text-[14px] text-[#888888]">{a.loginSubtitle}</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block font-mono text-[11px] text-[#888888] uppercase"
              >
                {a.loginEmail}
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-[12px] border border-[#222222] bg-[#050505] px-4 py-3 font-body text-[14px] text-[#eaeaea] focus:border-[#ff5602] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block font-mono text-[11px] text-[#888888] uppercase"
              >
                {a.loginPassword}
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-[12px] border border-[#222222] bg-[#050505] px-4 py-3 font-body text-[14px] text-[#eaeaea] focus:border-[#ff5602] focus:outline-none"
              />
            </div>

            {loginError && (
              <div className="rounded-[12px] border border-red-500/50 bg-red-500/10 px-4 py-3 font-body text-[13px] text-red-300">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="flex h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#ff5602] font-mono text-[12px] font-bold text-white uppercase transition-colors hover:bg-[#d94b04] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loginLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ShieldCheck className="h-4 w-4" />
              )}
              {loginLoading ? a.loginLoading : a.loginSubmit}
            </button>
          </form>

          <div className="flex items-center justify-between border-t border-[#222222] pt-4">
            <Link
              to="/"
              className="font-mono text-[11px] text-[#888888] uppercase transition-colors hover:text-[#ff5602]"
            >
              ← Back to Website
            </Link>
            <span className="font-mono text-[10px] text-[#666666]">Protected by Supabase Auth</span>
          </div>
        </div>
      </div>
    )
  }

  // Screen 3: Authenticated WordPress-style Admin Dashboard
  const openNewProject = () => {
    setEditingProject(null)
    setActiveTab('editor')
    setSidebarOpen(false)
  }

  const handleProjectDrop = async (targetId: string) => {
    const sourceId = draggingProjectId
    setDraggingProjectId(null)
    setDragOverProjectId(null)
    if (!sourceId || sourceId === targetId) return
    const fromIdx = projects.findIndex((p) => p.id === sourceId)
    const toIdx = projects.findIndex((p) => p.id === targetId)
    if (fromIdx === -1 || toIdx === -1) return

    const prevProjects = projects
    const reordered = [...projects]
    const [moved] = reordered.splice(fromIdx, 1)
    reordered.splice(toIdx, 0, moved)
    const updated = reordered.map((p, idx) => ({ ...p, sortOrder: (idx + 1) * 10 }))
    setProjects(updated)

    try {
      const ids = updated.map((p) => p.id).filter((id): id is string => Boolean(id))
      await reorderProjectsInSupabase(ids)
      await refreshProjects()
      showToast(
        'success',
        adminLang === 'bn'
          ? 'প্রজেক্টের ক্রম আপডেট হয়েছে!'
          : 'Project order updated on your live site!'
      )
    } catch (err) {
      setProjects(prevProjects)
      showToast('error', err instanceof Error ? err.message : 'Reorder failed.')
    }
  }

  const openEditProject = (project: ManagedProject) => {
    setEditingProject(project)
    setActiveTab('editor')
    setSidebarOpen(false)
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-5">
      <div className="space-y-6">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-[13px] font-bold text-[#eaeaea]"
          >
            <span className="text-[#ff5602]">//</span> NAYEEM_SHIKDER
          </Link>
          <p className="mt-1 font-mono text-[10px] tracking-[0.06em] text-[#888888] uppercase">
            {a.cmsLabel}
          </p>
        </div>

        <nav className="space-y-3" aria-label="Admin navigation">
          {/* Collapsible Group: Projects */}
          <div className="rounded-[16px] border border-[#222222] bg-[#050505]/70 p-2">
            <button
              type="button"
              onClick={() => toggleGroup('projects')}
              aria-expanded={openGroups.projects}
              className="flex w-full cursor-pointer items-center justify-between rounded-[10px] px-2.5 py-2 font-mono text-[10px] font-bold tracking-[0.06em] text-[#eaeaea] uppercase transition-colors hover:bg-[#1a1a1a]"
            >
              <span>{a.navProjects}</span>
              <ChevronDown
                className={`h-4 w-4 text-[#ff5602] transition-transform duration-200 ${
                  openGroups.projects ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openGroups.projects && (
              <div className="mt-1 space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('projects')
                    setEditingProject(null)
                    setSidebarOpen(false)
                  }}
                  className={`flex w-full cursor-pointer items-center gap-2.5 rounded-[10px] px-3 py-2.5 font-mono text-[11px] uppercase transition-colors ${
                    activeTab === 'projects'
                      ? 'bg-[#ff5602] font-bold text-white'
                      : 'text-[#cccccc] hover:bg-[#1a1a1a] hover:text-white'
                  }`}
                >
                  <FolderKanban className="h-4 w-4 shrink-0" />
                  {a.navAllProjects}
                  <span
                    className={`ml-auto rounded-full px-2 py-0.5 text-[10px] ${
                      activeTab === 'projects'
                        ? 'bg-white/20 text-white'
                        : 'bg-[#222222] text-[#888888]'
                    }`}
                  >
                    {stats.total}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={openNewProject}
                  className={`flex w-full cursor-pointer items-center gap-2.5 rounded-[10px] px-3 py-2.5 font-mono text-[11px] uppercase transition-colors ${
                    activeTab === 'editor'
                      ? 'bg-[#ff5602] font-bold text-white'
                      : 'text-[#cccccc] hover:bg-[#1a1a1a] hover:text-white'
                  }`}
                >
                  <Plus className="h-4 w-4 shrink-0" />
                  {editingProject?.id ? a.navEditProject : a.navAddProject}
                </button>
              </div>
            )}
          </div>

          {/* Collapsible Group: Testimonials */}
          <div className="rounded-[16px] border border-[#222222] bg-[#050505]/70 p-2">
            <button
              type="button"
              onClick={() => toggleGroup('testimonials')}
              aria-expanded={openGroups.testimonials}
              className="flex w-full cursor-pointer items-center justify-between rounded-[10px] px-2.5 py-2 font-mono text-[10px] font-bold tracking-[0.06em] text-[#eaeaea] uppercase transition-colors hover:bg-[#1a1a1a]"
            >
              <span>{a.navTestimonialsGroup}</span>
              <ChevronDown
                className={`h-4 w-4 text-[#ff5602] transition-transform duration-200 ${
                  openGroups.testimonials ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openGroups.testimonials && (
              <div className="mt-1 space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('testimonials')
                    setSidebarOpen(false)
                  }}
                  className={`flex w-full cursor-pointer items-center gap-2.5 rounded-[10px] px-3 py-2.5 font-mono text-[11px] uppercase transition-colors ${
                    activeTab === 'testimonials'
                      ? 'bg-[#ff5602] font-bold text-white'
                      : 'text-[#cccccc] hover:bg-[#1a1a1a] hover:text-white'
                  }`}
                >
                  <Star className="h-4 w-4 shrink-0" />
                  {a.navTestimonials}
                </button>
              </div>
            )}
          </div>

          {/* Collapsible Group: Form & Inbox */}
          <div className="rounded-[16px] border border-[#222222] bg-[#050505]/70 p-2">
            <button
              type="button"
              onClick={() => toggleGroup('inbox')}
              aria-expanded={openGroups.inbox}
              className="flex w-full cursor-pointer items-center justify-between rounded-[10px] px-2.5 py-2 font-mono text-[10px] font-bold tracking-[0.06em] text-[#eaeaea] uppercase transition-colors hover:bg-[#1a1a1a]"
            >
              <span>{a.navInboxGroup}</span>
              <ChevronDown
                className={`h-4 w-4 text-[#ff5602] transition-transform duration-200 ${
                  openGroups.inbox ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openGroups.inbox && (
              <div className="mt-1 space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('inbox')
                    setSidebarOpen(false)
                  }}
                  className={`flex w-full cursor-pointer items-center gap-2.5 rounded-[10px] px-3 py-2.5 font-mono text-[11px] uppercase transition-colors ${
                    activeTab === 'inbox'
                      ? 'bg-[#ff5602] font-bold text-white'
                      : 'text-[#cccccc] hover:bg-[#1a1a1a] hover:text-white'
                  }`}
                >
                  <MessageSquare className="h-4 w-4 shrink-0" />
                  {a.navInbox}
                </button>
              </div>
            )}
          </div>

          {/* Collapsible Group: Settings */}
          <div className="rounded-[16px] border border-[#222222] bg-[#050505]/70 p-2">
            <button
              type="button"
              onClick={() => toggleGroup('settings')}
              aria-expanded={openGroups.settings}
              className="flex w-full cursor-pointer items-center justify-between rounded-[10px] px-2.5 py-2 font-mono text-[10px] font-bold tracking-[0.06em] text-[#eaeaea] uppercase transition-colors hover:bg-[#1a1a1a]"
            >
              <span>{a.navSettingsGroup}</span>
              <ChevronDown
                className={`h-4 w-4 text-[#ff5602] transition-transform duration-200 ${
                  openGroups.settings ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openGroups.settings && (
              <div className="mt-1 space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('settings')
                    setSidebarOpen(false)
                  }}
                  className={`flex w-full cursor-pointer items-center gap-2.5 rounded-[10px] px-3 py-2.5 font-mono text-[11px] uppercase transition-colors ${
                    activeTab === 'settings'
                      ? 'bg-[#ff5602] font-bold text-white'
                      : 'text-[#cccccc] hover:bg-[#1a1a1a] hover:text-white'
                  }`}
                >
                  <Settings className="h-4 w-4 shrink-0" />
                  {a.navSettings}
                </button>
              </div>
            )}
          </div>
        </nav>
      </div>

      <div className="space-y-3 border-t border-[#222222] pt-5">
        <div className="flex items-center justify-between px-1">
          <span className="font-mono text-[10px] text-[#888888] uppercase">{a.languageLabel}</span>
          <div className="inline-flex rounded-full border border-[#222222] bg-[#050505] p-0.5">
            {(['en', 'bn'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase transition-colors ${
                  adminLang === code
                    ? 'bg-[#ff5602] text-white'
                    : 'text-[#888888] hover:text-[#eaeaea]'
                }`}
              >
                {code === 'en' ? 'EN' : 'বাংলা'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between px-1">
          <span className="font-mono text-[10px] text-[#888888] uppercase">{a.themeLabel}</span>
          <ThemeToggle />
        </div>

        <Link
          to="/projects"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-between rounded-[12px] border border-[#222222] px-4 py-2.5 font-mono text-[11px] text-[#cccccc] uppercase transition-colors hover:border-[#ff5602] hover:text-white"
        >
          {a.viewLiveSite}
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>

        <div className="rounded-[12px] bg-[#050505] px-3.5 py-2.5">
          <p className="font-mono text-[10px] text-[#888888] uppercase">{a.signedInAs}</p>
          <p className="truncate font-body text-[12px] text-[#eaeaea]">{session.user.email}</p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[#222222] px-4 py-2.5 font-mono text-[11px] text-[#cccccc] uppercase transition-colors hover:border-red-500/60 hover:text-red-400"
        >
          <LogOut className="h-3.5 w-3.5" />
          {a.signOut}
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#050505] text-[#eaeaea]">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] border-r border-[#222222] bg-[#0e0e0e] lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile Topbar */}
      <header className="sticky top-0 z-40 flex h-[64px] items-center justify-between border-b border-[#222222] bg-[#0e0e0e]/95 px-4 backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open menu"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#222222] text-[#eaeaea]"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2 font-mono text-[12px] font-bold uppercase">
          <LayoutDashboard className="h-4 w-4 text-[#ff5602]" />
          Admin CMS
        </div>
        <button
          type="button"
          onClick={openNewProject}
          aria-label="Add new project"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#ff5602] text-white"
        >
          <Plus className="h-5 w-5" />
        </button>
      </header>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative h-full w-[270px] border-r border-[#222222] bg-[#0e0e0e]">
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close menu"
              className="absolute top-4 right-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#222222] text-[#cccccc]"
            >
              <X className="h-4 w-4" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className={`fixed right-5 bottom-5 z-50 flex max-w-[380px] items-center gap-2.5 rounded-[14px] border px-4 py-3 font-body text-[13px] shadow-xl ${
            toast.type === 'success'
              ? 'border-emerald-500/50 bg-[#0e1f16] text-emerald-200'
              : 'border-red-500/50 bg-[#261010] text-red-200'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          ) : (
            <AlertTriangle className="h-4 w-4 shrink-0 text-red-400" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Main Content Area */}
      <main className="min-h-screen p-5 md:p-8 lg:ml-[260px]">
        <div className="mx-auto max-w-[1200px]">
          {/* TAB: PROJECTS LIST */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-[36px] font-bold leading-none text-[#eaeaea] md:text-[44px]">
                    {a.projectsTitle}
                  </h1>
                  <p className="mt-1.5 font-body text-[14px] text-[#888888]">
                    {a.projectsSubtitle}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => void loadAdminProjects()}
                    disabled={dbLoading}
                    className="inline-flex h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#222222] bg-[#0e0e0e] px-4 font-mono text-[11px] text-[#cccccc] uppercase transition-colors hover:border-[#ff5602] hover:text-white disabled:opacity-50"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${dbLoading ? 'animate-spin' : ''}`} />
                    {a.refresh}
                  </button>
                  <button
                    type="button"
                    onClick={openNewProject}
                    className="inline-flex h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[#ff5602] px-5 font-mono text-[11px] font-bold text-white uppercase transition-colors hover:bg-[#d94b04]"
                  >
                    <Plus className="h-4 w-4" />
                    {a.navAddProject}
                  </button>
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {[
                  { label: a.statTotal, value: stats.total },
                  { label: a.statReal, value: stats.realCount },
                  { label: a.statPlaceholders, value: stats.placeholderCount },
                  { label: a.statCategories, value: stats.categoriesCount },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[16px] border border-[#222222] bg-[#0e0e0e] p-5"
                  >
                    <p className="font-mono text-[11px] text-[#888888] uppercase">{stat.label}</p>
                    <p className="mt-1.5 font-display text-[38px] font-bold leading-none text-[#eaeaea]">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* DB Error Notice */}
              {dbError && (
                <div className="flex items-start gap-3 rounded-[14px] border border-red-500/40 bg-red-500/10 p-4 font-body text-[14px] text-red-200">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  <div>
                    <p className="font-semibold">Could not load projects from Supabase</p>
                    <p className="mt-0.5 text-[13px] opacity-90">{dbError}</p>
                  </div>
                </div>
              )}

              {/* Search & Filter */}
              <div className="flex flex-col gap-4 rounded-[20px] border border-[#222222] bg-[#0e0e0e] p-4 md:p-5">
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#666666]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={a.searchPlaceholder}
                    className="w-full rounded-full border border-[#222222] bg-[#050505] py-2.5 pr-4 pl-11 font-body text-[14px] text-[#eaeaea] placeholder:text-[#666666] focus:border-[#ff5602] focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {PROJECT_CATEGORIES.map((category) => {
                    const active = categoryFilter === category
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setCategoryFilter(category)}
                        className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase transition-colors ${
                          active
                            ? 'border-[#ff5602] bg-[#ff5602] font-bold text-white'
                            : 'border-[#222222] bg-[#050505] text-[#888888] hover:border-[#ff5602] hover:text-white'
                        }`}
                      >
                        {category}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Project List */}
              {dbLoading ? (
                <div className="flex items-center justify-center rounded-[20px] border border-[#222222] bg-[#0e0e0e] py-20 font-mono text-[12px] text-[#888888]">
                  <Loader2 className="mr-2.5 h-4 w-4 animate-spin text-[#ff5602]" />
                  {a.loadingProjects}
                </div>
              ) : projects.length === 0 ? (
                <div className="rounded-[20px] border border-dashed border-[#222222] bg-[#0e0e0e] px-6 py-16 text-center">
                  <FolderKanban className="mx-auto mb-3 h-10 w-10 text-[#ff5602]" />
                  <h2 className="font-display text-[28px] font-bold text-[#eaeaea]">
                    {a.emptyTitle}
                  </h2>
                  <p className="mx-auto mt-2 max-w-[460px] font-body text-[14px] text-[#888888]">
                    {a.emptyBody}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={openNewProject}
                      className="inline-flex h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#ff5602] px-6 font-mono text-[11px] font-bold text-white uppercase hover:bg-[#d94b04]"
                    >
                      <Plus className="h-4 w-4" />
                      {a.addFirst}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleSeedDefaults()}
                      disabled={seeding}
                      className="inline-flex h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#222222] px-6 font-mono text-[11px] font-medium text-[#eaeaea] uppercase hover:border-[#ff5602] disabled:opacity-50"
                    >
                      {seeding ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Database className="h-4 w-4" />
                      )}
                      {a.importStarter}
                    </button>
                  </div>
                </div>
              ) : filteredProjects.length === 0 ? (
                <div className="rounded-[20px] border border-[#222222] bg-[#0e0e0e] px-6 py-12 text-center font-body text-[14px] text-[#888888]">
                  {a.noMatch}
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="font-mono text-[11px] text-[#888888]">
                    {adminLang === 'bn'
                      ? '⋮⋮ মাউস দিয়ে ধরে টেনে প্রজেক্টগুলোর ক্রম পরিবর্তন করুন — সাথে সাথে লাইভ সাইটে আপডেট হবে।'
                      : '⋮⋮ Drag and drop cards to reorder — changes update instantly on your live site.'}
                  </p>
                  {filteredProjects.map((project) => {
                    const pid = project.id ?? project.slug
                    const canDrag =
                      Boolean(project.id) && !searchQuery.trim() && categoryFilter === 'All Projects'
                    const isOver = dragOverProjectId === pid && draggingProjectId !== pid
                    return (
                    <article
                      key={pid}
                      draggable={canDrag}
                      onDragStart={() => {
                        if (canDrag && project.id) setDraggingProjectId(project.id)
                      }}
                      onDragOver={(e) => {
                        if (!canDrag || !project.id) return
                        e.preventDefault()
                        setDragOverProjectId(project.id)
                      }}
                      onDragLeave={() => {
                        if (dragOverProjectId === pid) setDragOverProjectId(null)
                      }}
                      onDrop={(e) => {
                        e.preventDefault()
                        if (canDrag && project.id) void handleProjectDrop(project.id)
                      }}
                      onDragEnd={() => {
                        setDraggingProjectId(null)
                        setDragOverProjectId(null)
                      }}
                      className={`flex flex-col gap-4 rounded-[18px] border bg-[#0e0e0e] p-4 transition-all md:flex-row md:items-center ${
                        isOver
                          ? 'border-[#ff5602] ring-2 ring-[#ff5602]/30'
                          : 'border-[#222222] hover:border-[#ff5602]/50'
                      } ${draggingProjectId === pid ? 'opacity-50' : ''} ${
                        canDrag ? 'cursor-grab active:cursor-grabbing' : ''
                      }`}
                    >
                      {canDrag && (
                        <div
                          className="hidden shrink-0 items-center text-[#666666] md:flex"
                          aria-hidden="true"
                        >
                          <GripVertical className="h-5 w-5" />
                        </div>
                      )}
                      <div className="aspect-[1.82/1] w-full shrink-0 overflow-hidden rounded-[12px] border border-[#222222] bg-[#050505] md:w-[160px]">
                        {project.coverImage && (
                          <img
                            src={project.coverImage}
                            alt={project.coverAlt}
                            draggable={false}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>

                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-[#ff5602]/40 bg-[#ff5602]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#ff5602] uppercase">
                            {project.category}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase ${
                              project.isPlaceholder
                                ? 'bg-amber-500/15 text-amber-300'
                                : 'bg-emerald-500/15 text-emerald-300'
                            }`}
                          >
                            {project.isPlaceholder ? a.placeholder : a.live}
                          </span>
                        </div>

                        <h3 className="truncate font-display text-[23px] font-semibold text-[#eaeaea]">
                          {project.title}
                        </h3>
                        <p className="truncate font-mono text-[11px] text-[#888888]">
                          /projects/{project.slug}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 md:shrink-0">
                        <Link
                          to={`/projects/${project.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="View on live site"
                          className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#222222] text-[#cccccc] transition-colors hover:border-[#ff5602] hover:text-white"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDuplicate(project)}
                          title="Duplicate project"
                          className="inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full border border-[#222222] text-[#cccccc] transition-colors hover:border-[#ff5602] hover:text-white"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditProject(project)}
                          className="inline-flex h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#222222] px-4 font-mono text-[11px] text-[#eaeaea] uppercase transition-colors hover:border-[#ff5602] hover:text-[#ff5602]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          {a.edit}
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(project)}
                          aria-label={`Delete ${project.title}`}
                          className="inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full border border-[#222222] text-[#888888] transition-colors hover:border-red-500/70 hover:text-red-400"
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
          )}

          {/* TAB: ADD / EDIT EDITOR */}
          {activeTab === 'editor' && (
            <ProjectEditorForm
              key={editingProject?.id ?? editingProject?.slug ?? 'new'}
              initialProject={editingProject}
              nextSortOrder={nextSortOrder}
              onSave={handleSaveProject}
              onCancel={() => {
                setEditingProject(null)
                setActiveTab('projects')
              }}
              onToast={showToast}
              adminLang={adminLang}
            />
          )}

          {/* TAB: TESTIMONIALS */}
          {activeTab === 'testimonials' && (
            <TestimonialsPanel onToast={showToast} adminLang={adminLang} />
          )}

          {/* TAB: INBOX & AUTO-REPLY */}
          {activeTab === 'inbox' && <InboxPanel onToast={showToast} adminLang={adminLang} />}

          {/* TAB: SETTINGS & BACKUP */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-[36px] font-bold leading-none text-[#eaeaea] md:text-[44px]">
                  {a.settingsTitle}
                </h1>
                <p className="mt-1.5 font-body text-[14px] text-[#888888]">
                  {a.settingsSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Connection Card */}
                <div className="space-y-4 rounded-[20px] border border-[#222222] bg-[#0e0e0e] p-6">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-emerald-400 uppercase">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    {a.supabaseConnected}
                  </div>
                  <div className="space-y-2 font-mono text-[12px]">
                    <p className="text-[#888888]">
                      {a.hostLabel}:{' '}
                      <span className="text-[#eaeaea]">{getSupabaseHostLabel()}</span>
                    </p>
                    <p className="text-[#888888]">
                      {a.adminLabel}: <span className="text-[#eaeaea]">{session.user.email}</span>
                    </p>
                    <p className="text-[#888888]">
                      {a.storedProjectsLabel}: <span className="text-[#eaeaea]">{projects.length}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleSeedDefaults()}
                    disabled={seeding}
                    className="inline-flex h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#ff5602] px-5 font-mono text-[11px] font-semibold text-[#ff5602] uppercase transition-colors hover:bg-[#ff5602] hover:text-white disabled:opacity-50"
                  >
                    {seeding ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Database className="h-4 w-4" />
                    )}
                    {a.resetStarter}
                  </button>
                </div>

                {/* Backup Card */}
                <div className="space-y-4 rounded-[20px] border border-[#222222] bg-[#0e0e0e] p-6">
                  <h2 className="font-display text-[24px] font-semibold text-[#eaeaea]">
                    {a.backupTitle}
                  </h2>
                  <p className="font-body text-[13px] leading-[1.6] text-[#888888]">
                    {a.backupBody}
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={handleExportJson}
                      disabled={projects.length === 0}
                      className="inline-flex h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[#ff5602] px-5 font-mono text-[11px] font-bold text-white uppercase transition-colors hover:bg-[#d94b04] disabled:opacity-50"
                    >
                      <Download className="h-4 w-4" />
                      {a.exportJson}
                    </button>

                    <label
                      className={`inline-flex h-[42px] items-center gap-2 rounded-full border border-[#222222] px-5 font-mono text-[11px] font-medium text-[#eaeaea] uppercase transition-colors hover:border-[#ff5602] ${
                        importing ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
                      }`}
                    >
                      {importing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Upload className="h-4 w-4" />
                      )}
                      {a.importJson}
                      <input
                        type="file"
                        accept="application/json"
                        disabled={importing}
                        onChange={handleImportJson}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-5 backdrop-blur-sm">
          <div className="w-full max-w-[420px] space-y-5 rounded-[22px] border border-[#222222] bg-[#0e0e0e] p-6">
            <div className="space-y-2">
              <h2 className="font-display text-[28px] font-bold text-[#eaeaea]">
                {a.deleteTitle}
              </h2>
              <p className="font-body text-[14px] leading-[1.6] text-[#cccccc]">
                {a.deleteBodyPrefix}{' '}
                <strong className="text-[#eaeaea]">{deleteTarget.title}</strong>
                {a.deleteBodySuffix}
              </p>
            </div>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="inline-flex h-[40px] cursor-pointer items-center rounded-full border border-[#222222] px-5 font-mono text-[11px] text-[#cccccc] uppercase hover:text-white"
              >
                {a.cancel}
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={() => void handleConfirmDelete()}
                className="inline-flex h-[40px] cursor-pointer items-center gap-2 rounded-full bg-red-600 px-5 font-mono text-[11px] font-bold text-white uppercase hover:bg-red-700 disabled:opacity-60"
              >
                {deleting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                {a.delete}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
