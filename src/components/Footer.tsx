import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { LOCALIZED_AUTHOR_NAME } from '../data/projectDetailTranslations'
import { SITE_INFO } from '../data/siteData'
import { ButtonLink } from './Button'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const currentYear = CURRENT_YEAR
  const { lang, t, c } = useLanguage()
  const displayName = LOCALIZED_AUTHOR_NAME[lang]

  return (
    <footer className="relative mt-8 w-full bg-gradient-to-b from-transparent to-black pt-12 md:pt-[80px]">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        {/* Unified Rounded Footer Card Shell */}
        <div
          data-scroll-parallax="-20"
          className="overflow-hidden rounded-[24px] border border-[#222222] bg-[#050505]"
        >
          {/* Final CTA Box */}
          <div className="spotlight-card no-spotlight-tilt border-b border-[#222222] bg-[#0e0e0e] px-6 py-14 text-center md:px-12 md:py-[68px]">
            <h2 className="text-hero-h1 mx-auto mb-4 max-w-[760px]">{t.footer.ctaTitle}</h2>
            <p className="mx-auto mb-8 max-w-[540px] font-body text-[16px] leading-[1.6] tracking-[-0.02em] text-[#cccccc]">
              {t.footer.ctaSubtitle}
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink to="/contact" variant="primary">
                {t.footer.startProject}
              </ButtonLink>
              <ButtonLink to={SITE_INFO.whatsappUrl} variant="outline" external>
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0 fill-current text-[#25D366]"
                  aria-hidden="true"
                >
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.79 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.18-4.96-4.38-.14-.19-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.29-.13.57.17.29.75 1.24 1.61 2 1.1.98 2.04 1.29 2.33 1.43.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.68-.17 1.36Z" />
                </svg>
                {t.footer.contactMe}
              </ButtonLink>
            </div>
          </div>

          {/* Social Links Bar */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 border-b border-[#222222] bg-[#050505] px-6 py-6 md:px-8">
            {SITE_INFO.socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[14px] tracking-[-0.02em] text-[#cccccc] transition-colors hover:text-[#ff5602]"
              >
                {social.label}
                <ArrowUpRight className="h-3.5 w-3.5 text-[#666666]" aria-hidden="true" />
              </a>
            ))}
          </div>

          {/* Structured Footer Columns */}
          <div className="grid grid-cols-1 gap-10 bg-[#050505] px-6 py-12 md:grid-cols-12 md:px-10">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="mb-3 inline-block font-mono text-[15px] font-medium tracking-[-0.02em] text-[#ff5602]"
            >
              //&nbsp;&nbsp;{SITE_INFO.logoText}
            </Link>
            <p className="mb-2 font-display text-[18px] font-medium text-[#eaeaea]">
              {displayName}
            </p>
            <p className="mb-4 font-mono text-[12px] text-[#888888] uppercase">{t.hero.role}</p>
            <p className="max-w-[380px] font-body text-[14px] leading-[1.6] text-[#cccccc]">
              {t.footer.blurb}
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="mb-4 font-mono text-[12px] font-bold tracking-[-0.02em] text-[#ff5602] uppercase">
              {t.footer.navHeading}
            </h3>
            <ul className="space-y-2.5 font-mono text-[13px] text-[#cccccc]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#eaeaea]">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#eaeaea]">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#eaeaea]">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link to="/projects" className="transition-colors hover:text-[#eaeaea]">
                  {t.nav.projects}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#eaeaea]">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="mb-4 font-mono text-[12px] font-bold tracking-[-0.02em] text-[#ff5602] uppercase">
              {t.footer.servicesHeading}
            </h3>
            <ul className="space-y-2.5 font-mono text-[13px] text-[#cccccc]">
              <li>
                <Link
                  to="/services#cms-development"
                  className="transition-colors hover:text-[#eaeaea]"
                >
                  {c.footerServices.cms}
                </Link>
              </li>
              <li>
                <Link
                  to="/services#ecommerce-development"
                  className="transition-colors hover:text-[#eaeaea]"
                >
                  {c.footerServices.ecommerce}
                </Link>
              </li>
              <li>
                <Link
                  to="/services#custom-development"
                  className="transition-colors hover:text-[#eaeaea]"
                >
                  {c.footerServices.custom}
                </Link>
              </li>
              <li>
                <Link
                  to="/services#additional-services"
                  className="transition-colors hover:text-[#eaeaea]"
                >
                  {c.footerServices.optimization}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="mb-4 font-mono text-[12px] font-bold tracking-[-0.02em] text-[#ff5602] uppercase">
              {t.footer.contactHeading}
            </h3>
            <ul className="space-y-2.5 font-mono text-[13px] text-[#cccccc]">
              <li>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="break-words transition-colors hover:text-[#ff5602] sm:text-[12px] xl:whitespace-nowrap xl:text-[13px]"
                >
                  {SITE_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#ff5602]"
                >
                  WhatsApp: {SITE_INFO.whatsappDisplay}
                </a>
              </li>
              <li className="pt-2 text-[12px] text-[#888888]">
                © {currentYear} {displayName}. {t.footer.rights}
              </li>
            </ul>
          </div>
          </div>
        </div>
      </div>

      {/* Giant Stroked Wordmark with smooth upward scroll parallax */}
      <div className="mx-auto max-w-[1360px] overflow-hidden px-5 pt-6 text-center md:px-10" aria-hidden="true">
        <div
          data-scroll-parallax="-38"
          data-scroll-scale="0.03"
          className="footer-wordmark whitespace-nowrap text-[clamp(3rem,12.5vw,10.5rem)]"
        >
          NAYEEM SHIKDER
        </div>
      </div>
    </footer>
  )
}
