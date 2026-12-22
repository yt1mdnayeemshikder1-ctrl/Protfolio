import { ArrowRight, Check } from 'lucide-react'
import { Badge } from '../components/Badge'
import { Breadcrumb } from '../components/Breadcrumb'
import { ButtonLink } from '../components/Button'
import { FaqSection } from '../components/FaqSection'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { useLanguage } from '../context/LanguageContext'
import { DETAILED_SERVICES, SITE_INFO } from '../data/siteData'

export function ServicesPage() {
  const { t, c } = useLanguage()
  const sp = c.servicesPage

  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_INFO.portfolioUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_INFO.portfolioUrl}/services` },
    ],
  }

  const servicesSchema = DETAILED_SERVICES.map((service) => ({
    '@type': 'Service',
    name: service.title,
    description: service.shortDescription,
    provider: {
      '@type': 'Person',
      name: SITE_INFO.fullName,
      url: SITE_INFO.portfolioUrl,
    },
  }))

  return (
    <>
      <Seo
        title={`Services & Solutions | ${SITE_INFO.fullName}`}
        description="Explore web development services by MD. Nayeem Shikder including WordPress, Shopify, Webflow, Wix, Squarespace, Framer, e-commerce, custom websites, redesign, speed optimization, and basic on-page SEO."
        path="/services"
        schema={[breadcrumbSchema, ...servicesSchema]}
      />

      <section className="mx-auto w-full max-w-[1360px] px-5 pt-[124px] pb-16 md:px-10 md:pt-[152px] md:pb-24">
        <Breadcrumb items={[{ label: t.nav.home, to: '/' }, { label: t.nav.services }]} />

        <div className="mb-14 max-w-[760px] md:mb-20">
          <Badge className="mb-5">{sp.badge}</Badge>
          <h1 className="text-hero-h1 mb-5">{sp.title}</h1>
          <p className="font-body text-[17px] leading-[1.65] tracking-[-0.02em] text-[#cccccc]">
            {sp.subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {DETAILED_SERVICES.map((service, idx) => {
            const loc = sp.items[idx] ?? service
            return (
              <Reveal key={service.id}>
                <article
                  id={service.id}
                  className="spotlight-card no-spotlight-tilt scroll-mt-[100px] overflow-hidden rounded-[20px] border border-[#222222] bg-[#0e0e0e] transition-colors hover:border-[#ff5602]/70"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Left Summary */}
                    <div className="flex flex-col justify-between gap-8 border-b border-[#222222] p-7 md:p-10 lg:col-span-5 lg:border-r lg:border-b-0">
                      <div>
                        <p className="mb-4 font-mono text-[13px] font-bold text-[#ff5602]">
                          {service.number} /
                        </p>
                        <h2 className="text-case-h3 mb-4">{loc.title}</h2>
                        <p className="mb-4 font-body text-[15px] leading-[1.65] text-[#eaeaea]">
                          {loc.shortDescription}
                        </p>
                        <p className="font-body text-[14px] leading-[1.65] text-[#cccccc]">
                          {loc.detailedDescription}
                        </p>
                      </div>

                      <div className="space-y-5">
                        <div className="flex flex-wrap gap-2">
                          {service.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-[#222222] bg-[#050505] px-3 py-1 font-mono text-[11px] text-[#cccccc] uppercase"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <ButtonLink to="/contact" variant="outline">
                          {sp.discussBtn}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </ButtonLink>
                      </div>
                    </div>

                    {/* Right Features List */}
                    <div className="p-7 md:p-10 lg:col-span-7">
                      <p className="mb-6 font-mono text-[12px] tracking-[-0.02em] text-[#888888] uppercase">
                        {sp.includedLabel}
                      </p>
                      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {loc.features.map((feature) => (
                          <li
                            key={feature}
                            className="spotlight-card flex items-start gap-3 rounded-[14px] border border-[#222222] bg-[#050505] p-4"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#ff5602]/40 bg-[#ff5602]/20">
                              <Check className="h-3 w-3 text-[#ff5602]" aria-hidden="true" />
                            </span>
                            <span className="font-body text-[14px] leading-[1.5] text-[#eaeaea]">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>

      <FaqSection />
    </>
  )
}
