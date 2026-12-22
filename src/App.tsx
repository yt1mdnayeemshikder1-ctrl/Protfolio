import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Footer } from './components/Footer'
import { GlobalCardSpotlight } from './components/GlobalCardSpotlight'
import { Header } from './components/Header'
import { Preloader } from './components/Preloader'
import { ScrollChoreographer } from './components/ScrollChoreographer'
import { ScrollProgressBar } from './components/ScrollProgressBar'
import { ScrollToTop } from './components/ScrollToTop'
import { SmoothScroll } from './components/SmoothScroll'
import { LanguageProvider } from './context/LanguageContext'
import { ThemeProvider } from './context/ThemeContext'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ServicesPage } from './pages/ServicesPage'

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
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
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App
