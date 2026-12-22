import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from './components/Footer'
import { GlobalCardSpotlight } from './components/GlobalCardSpotlight'
import { Header } from './components/Header'
import { Preloader } from './components/Preloader'
import { ScrollChoreographer } from './components/ScrollChoreographer'
import { ScrollProgressBar } from './components/ScrollProgressBar'
import { ScrollToTop } from './components/ScrollToTop'
import { SmoothScroll } from './components/SmoothScroll'
import { LanguageProvider } from './context/LanguageContext'
import { ProjectsProvider } from './context/ProjectsContext'
import { ThemeProvider } from './context/ThemeContext'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ServicesPage } from './pages/ServicesPage'

const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((mod) => ({ default: mod.AdminPage }))
)

function AppShell() {
  const location = useLocation()
  const isAdminRoute = location.pathname === '/admin' || location.pathname.startsWith('/admin/')

  if (isAdminRoute) {
    return (
      <>
        <ScrollToTop />
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center bg-[#050505] font-mono text-[13px] text-[#888888] uppercase">
              Loading dashboard...
            </div>
          }
        >
          <Routes>
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/admin/*" element={<AdminPage />} />
          </Routes>
        </Suspense>
      </>
    )
  }

  return (
    <>
      <GlobalCardSpotlight />
      <SmoothScroll />
      <ScrollProgressBar />
      <ScrollChoreographer />
      <Preloader />
      <ScrollToTop />
      <div className="relative min-h-screen bg-[#050505] text-[#eaeaea] transition-colors duration-300">
        {/* Full-page subtle grid background matching Framer reference */}
        <div className="bg-page-grid pointer-events-none fixed inset-0 z-0 opacity-60" aria-hidden="true" />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </>
  )
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ProjectsProvider>
          <BrowserRouter>
            <AppShell />
          </BrowserRouter>
        </ProjectsProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App
