import { ArrowRight } from 'lucide-react'
import { Badge } from '../components/Badge'
import { ButtonLink } from '../components/Button'
import { Seo } from '../components/Seo'
import { SITE_INFO } from '../data/siteData'

export function NotFoundPage() {
  return (
    <>
      <Seo
        title={`Page Not Found | ${SITE_INFO.fullName}`}
        description="The requested page could not be found."
        path="/404"
      />
      <section className="mx-auto flex min-h-[70vh] w-full max-w-[1360px] flex-col items-center justify-center px-5 pt-[124px] pb-20 text-center md:px-10">
        <Badge className="mb-5">404 ERROR</Badge>
        <h1 className="text-hero-h1 mb-4">Page Not Found</h1>
        <p className="mb-8 max-w-[460px] font-body text-[16px] leading-[1.6] text-[#cccccc]">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink to="/" variant="primary">
            BACK TO HOME
          </ButtonLink>
          <ButtonLink to="/projects" variant="outline">
            VIEW PROJECTS
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </section>
    </>
  )
}
