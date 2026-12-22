import { useEffect } from 'react'
import { SITE_INFO } from '../data/siteData'

interface SeoProps {
  title: string
  description: string
  path?: string
  type?: 'website' | 'article'
  schema?: Record<string, unknown> | Array<Record<string, unknown>>
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function Seo({ title, description, path = '/', type = 'website', schema }: SeoProps) {
  useEffect(() => {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`
    const canonicalUrl = `${SITE_INFO.portfolioUrl}${normalizedPath === '/' ? '/' : normalizedPath}`

    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', canonicalUrl)
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', canonicalUrl)

    const scriptId = 'page-json-ld'
    const existing = document.getElementById(scriptId)
    if (existing) existing.remove()

    const basePersonSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: SITE_INFO.fullName,
      jobTitle: SITE_INFO.title,
      url: SITE_INFO.portfolioUrl,
      email: `mailto:${SITE_INFO.email}`,
      sameAs: SITE_INFO.socials.map((s) => s.url),
      knowsAbout: [
        'WordPress Website Development',
        'Shopify Website Development',
        'Webflow Website Development',
        'Wix Website Development',
        'Squarespace Website Development',
        'Framer Website Development',
        'E-commerce Website Development',
        'Custom Website Development',
        'Website Redesign',
        'Website Speed Optimization',
        'Basic On-Page SEO',
      ],
    }

    const baseWebSiteSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: `${SITE_INFO.fullName} — Portfolio`,
      url: SITE_INFO.portfolioUrl,
      description: SITE_INFO.heroDescription,
    }

    const graph: Array<Record<string, unknown>> = [basePersonSchema, baseWebSiteSchema]
    if (schema) {
      if (Array.isArray(schema)) {
        graph.push(...schema)
      } else {
        graph.push(schema)
      }
    }

    const script = document.createElement('script')
    script.id = scriptId
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph.map((item) => {
        const copy = { ...item }
        delete copy['@context']
        return copy
      }),
    })
    document.head.appendChild(script)
  }, [title, description, path, type, schema])

  return null
}
