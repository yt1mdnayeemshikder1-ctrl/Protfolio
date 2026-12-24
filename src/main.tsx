import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Lightweight client-side deterrent for public pages (real security lives in CSP headers + Supabase RLS)
if (import.meta.env.PROD && typeof window !== 'undefined') {
  const isPublicPage = () => !window.location.pathname.startsWith('/admin')

  document.addEventListener('contextmenu', (e) => {
    if (!isPublicPage()) return
    const target = e.target as HTMLElement | null
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return
    e.preventDefault()
  })

  document.addEventListener('keydown', (e) => {
    if (!isPublicPage()) return
    const key = e.key.toLowerCase()
    const mod = e.ctrlKey || e.metaKey
    if (
      key === 'f12' ||
      (mod && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) ||
      (mod && key === 'u')
    ) {
      e.preventDefault()
    }
  })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
