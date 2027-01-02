/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { PROJECTS } from '../data/projects'
import { fetchProjectsFromSupabase, type ManagedProject } from '../lib/projectsApi'
import { isSupabaseConfigured } from '../lib/supabase'

type DataSource = 'fallback' | 'supabase' | 'error'

interface ProjectsContextValue {
  projects: ManagedProject[]
  loading: boolean
  source: DataSource
  error: string | null
  hasPlaceholdersOnly: boolean
  refreshProjects: () => Promise<void>
  getProjectBySlug: (slug: string) => ManagedProject | undefined
  getAdjacentProjects: (slug: string) => {
    prev: ManagedProject | undefined
    next: ManagedProject | undefined
    more: ManagedProject[]
  }
}

const DEFAULT_MANAGED_PROJECTS: ManagedProject[] = PROJECTS.map((p, idx) => ({
  ...p,
  sortOrder: (idx + 1) * 10,
}))

const ProjectsContext = createContext<ProjectsContextValue | null>(null)

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<ManagedProject[]>(DEFAULT_MANAGED_PROJECTS)
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured)
  const [source, setSource] = useState<DataSource>(isSupabaseConfigured ? 'supabase' : 'fallback')
  const [error, setError] = useState<string | null>(null)

  const refreshProjects = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setProjects(DEFAULT_MANAGED_PROJECTS)
      setSource('fallback')
      setError(null)
      setLoading(false)
      return
    }

    setLoading(true)
    try {
      const liveRows = await fetchProjectsFromSupabase()
      if (liveRows.length > 0) {
        setProjects(liveRows.filter((p) => !p.isPlaceholder))
        setSource('supabase')
        setError(null)
      } else {
        // Connected cleanly, table empty so keep clean fallback until admin adds/seeds projects
        setProjects(DEFAULT_MANAGED_PROJECTS)
        setSource('supabase')
        setError(null)
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to reach Supabase.'
      // Smart fallback: keep live site running smoothly even if free-tier DB is paused
      setProjects(DEFAULT_MANAGED_PROJECTS)
      setSource('error')
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!isSupabaseConfigured) return
    let active = true
    fetchProjectsFromSupabase()
      .then((liveRows) => {
        if (!active) return
        if (liveRows.length > 0) {
          setProjects(liveRows.filter((p) => !p.isPlaceholder))
        } else {
          setProjects(DEFAULT_MANAGED_PROJECTS)
        }
        setSource('supabase')
        setError(null)
      })
      .catch((err: unknown) => {
        if (!active) return
        setProjects(DEFAULT_MANAGED_PROJECTS)
        setSource('error')
        setError(err instanceof Error ? err.message : 'Unable to reach Supabase.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const getProjectBySlug = useCallback(
    (slug: string) => projects.find((p) => p.slug === slug),
    [projects]
  )

  const getAdjacentProjects = useCallback(
    (slug: string) => {
      const index = projects.findIndex((p) => p.slug === slug)
      if (index === -1) {
        return { prev: undefined, next: undefined, more: projects.slice(0, 3) }
      }
      const prev = index > 0 ? projects[index - 1] : projects[projects.length - 1]
      const next = index < projects.length - 1 ? projects[index + 1] : projects[0]
      const more = projects.filter((p) => p.slug !== slug).slice(0, 3)
      return { prev, next, more }
    },
    [projects]
  )

  const hasPlaceholdersOnly = useMemo(
    () => projects.length > 0 && projects.every((p) => p.isPlaceholder),
    [projects]
  )

  const value = useMemo<ProjectsContextValue>(
    () => ({
      projects,
      loading,
      source,
      error,
      hasPlaceholdersOnly,
      refreshProjects,
      getProjectBySlug,
      getAdjacentProjects,
    }),
    [
      projects,
      loading,
      source,
      error,
      hasPlaceholdersOnly,
      refreshProjects,
      getProjectBySlug,
      getAdjacentProjects,
    ]
  )

  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>
}

export function useProjects() {
  const ctx = useContext(ProjectsContext)
  if (!ctx) {
    throw new Error('useProjects must be used inside ProjectsProvider')
  }
  return ctx
}
