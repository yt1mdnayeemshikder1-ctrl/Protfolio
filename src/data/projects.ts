export type ProjectCategory =
  | 'Business Website'
  | 'Corporate Website'
  | 'Landing Page'
  | 'Portfolio Website'
  | 'Blog & News'
  | 'Education & LMS'
  | 'Real Estate'
  | 'Booking Website'
  | 'Service-Based'
  | 'Online Store'

export const PROJECT_CATEGORIES: Array<'All Projects' | ProjectCategory> = [
  'All Projects',
  'Business Website',
  'Corporate Website',
  'Landing Page',
  'Portfolio Website',
  'Blog & News',
  'Education & LMS',
  'Real Estate',
  'Booking Website',
  'Service-Based',
  'Online Store',
]

export interface ProjectItem {
  slug: string
  title: string
  category: ProjectCategory
  badgeLabel: string
  isPlaceholder: boolean
  shortDescription: string
  coverImage: string
  coverAlt: string
  galleryImages: Array<{ url: string; alt: string; caption: string }>
  metadata: {
    client: string
    role: string
    year: string
    stack: string
    status: string
  }
  overview: string
  goals: string[]
  challenges: string[]
  contributions: string[]
  approach: string
  approachQuote: string
  keyFeatures: string[]
  outcome: string
  liveUrl?: string
}

/**
 * EDITABLE PORTFOLIO PLACEHOLDERS
 * --------------------------------
 * These entries are intentionally labeled as placeholders so no client names,
 * completed case studies, or statistics are fabricated.
 * Replace any item below with your real project details, screenshots, and live URL.
 * All stock photography below is verified royalty-free Unsplash imagery (HTTP 200).
 */
export const PROJECTS: ProjectItem[] = [
  {
    slug: 'wordpress-business-placeholder',
    title: 'WordPress Business Website',
    category: 'Business Website',
    badgeLabel: 'WORDPRESS · PLACEHOLDER',
    isPlaceholder: true,
    shortDescription:
      'Editable portfolio slot prepared for a real WordPress business or corporate website project.',
    coverImage:
      'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1200&q=80',
    coverAlt: 'Web design layout on a dark screen — placeholder preview for a WordPress project',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        alt: 'Laptop displaying structured website analytics and dashboard layout',
        caption: 'Replace with desktop homepage or inner-page screenshot.',
      },
      {
        url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
        alt: 'Developer laptop workspace in clean dark lighting',
        caption: 'Replace with mobile responsive view or CMS backend preview.',
      },
    ],
    metadata: {
      client: 'TO BE UPDATED',
      role: 'WORDPRESS DEVELOPER',
      year: 'TEMPLATE',
      stack: 'WORDPRESS, CMS',
      status: 'PLACEHOLDER SLOT',
    },
    overview:
      'This is an editable case-study placeholder reserved for a real WordPress website project. Replace this paragraph with a concise summary of the actual client, industry, and website purpose once ready.',
    goals: [
      'Replace with the primary business objective of this WordPress project.',
      'Document the target audience and key actions visitors needed to take.',
      'Outline content management or scalability requirements agreed upon.',
    ],
    challenges: [
      'Add the real challenges the client faced before starting the project.',
      'Note any migration, layout, responsiveness, or plugin integration requirements.',
    ],
    contributions: [
      'Website architecture and WordPress theme setup / customization',
      'Responsive page building for desktop, tablet, and mobile screens',
      'Basic on-page SEO structure and performance awareness checks',
      'Contact forms and essential third-party plugin integration',
    ],
    approach:
      'Describe how you evaluated the project requirements, selected the right theme or builder approach, structured reusable sections, and verified responsiveness before launch.',
    approachQuote:
      'Replace this callout with a real project insight, design decision, or development takeaway.',
    keyFeatures: [
      'Editable feature slot (e.g., Custom Service Pages)',
      'Editable feature slot (e.g., CMS Blog / News Setup)',
      'Editable feature slot (e.g., Responsive Header & Navigation)',
      'Editable feature slot (e.g., Inquiry Form Integration)',
    ],
    outcome:
      'Replace this placeholder with the factual outcome after project delivery — without inventing unverified metrics or client feedback.',
  },
  {
    slug: 'shopify-store-placeholder',
    title: 'Shopify E-commerce Store',
    category: 'Online Store',
    badgeLabel: 'SHOPIFY · PLACEHOLDER',
    isPlaceholder: true,
    shortDescription:
      'Editable portfolio slot prepared for a real Shopify online store and product catalog build.',
    coverImage:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    coverAlt: 'Laptop displaying e-commerce analytics and storefront layout — placeholder preview for a Shopify project',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80',
        alt: 'Laptop workspace for online store management',
        caption: 'Replace with real collection or product detail page screenshot.',
      },
      {
        url: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1200&q=80',
        alt: 'Minimal dark laptop hardware photo',
        caption: 'Replace with mobile cart and checkout experience preview.',
      },
    ],
    metadata: {
      client: 'TO BE UPDATED',
      role: 'SHOPIFY DEVELOPER',
      year: 'TEMPLATE',
      stack: 'SHOPIFY, E-COMMERCE',
      status: 'PLACEHOLDER SLOT',
    },
    overview:
      'This editable placeholder is structured for a real Shopify or e-commerce store project. Swap in the actual brand context, product range, and storefront goals when publishing.',
    goals: [
      'Replace with the store’s real merchandising and catalog organization goals.',
      'List the required customer journey from collection page to checkout.',
      'Note any specific shipping, tax, or payment gateway needs.',
    ],
    challenges: [
      'Document real storefront usability or product structure challenges.',
      'Include any custom theme adjustments or third-party app requirements.',
    ],
    contributions: [
      'Shopify storefront setup and theme customization',
      'Product, collection, and navigation architecture',
      'Mobile-friendly shopping layout and product page structuring',
      'Essential store functionality review and launch checklist',
    ],
    approach:
      'Explain your process for organizing products clearly, configuring collections, refining section layouts, and testing mobile browsing across screens.',
    approachQuote:
      'Replace with a genuine note about how the storefront structure simplified browsing or store management.',
    keyFeatures: [
      'Editable feature slot (e.g., Organized Product Collections)',
      'Editable feature slot (e.g., Responsive Product Detail Pages)',
      'Editable feature slot (e.g., Storefront Navigation & Filters)',
      'Editable feature slot (e.g., Checkout & Essential Apps Setup)',
    ],
    outcome:
      'Update with the real delivered storefront summary once the project is completed.',
  },
  {
    slug: 'webflow-brand-placeholder',
    title: 'Webflow Marketing Website',
    category: 'Corporate Website',
    badgeLabel: 'WEBFLOW · PLACEHOLDER',
    isPlaceholder: true,
    shortDescription:
      'Editable portfolio slot prepared for a real Webflow CMS and responsive marketing website.',
    coverImage:
      'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80',
    coverAlt: 'Minimal web interface wireframing setup — placeholder preview for a Webflow project',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
        alt: 'Laptop showing clean modern web design presentation',
        caption: 'Replace with Webflow landing page screenshot.',
      },
    ],
    metadata: {
      client: 'TO BE UPDATED',
      role: 'WEBFLOW DEVELOPER',
      year: 'TEMPLATE',
      stack: 'WEBFLOW, CMS',
      status: 'PLACEHOLDER SLOT',
    },
    overview:
      'Reserved case-study template for a real Webflow website. Replace with details about the actual brand, visual direction, and CMS collections used.',
    goals: [
      'Insert real visual identity and brand storytelling objectives.',
      'List pages and dynamic CMS collections required for the client team.',
    ],
    challenges: [
      'Document responsive layout or subtle interaction requirements.',
      'Explain how content editors needed to update pages easily.',
    ],
    contributions: [
      'Webflow style guide, typography scale, and reusable components',
      'CMS collection modeling and dynamic page templates',
      'Cross-device responsiveness and basic on-page SEO fields',
    ],
    approach:
      'Outline how the Webflow project was structured with clean class naming, reusable components, and balanced whitespace across breakpoints.',
    approachQuote:
      'Replace with a real takeaway from building or handing off the Webflow site.',
    keyFeatures: [
      'Editable feature slot (e.g., Reusable Component System)',
      'Editable feature slot (e.g., Dynamic CMS Collections)',
      'Editable feature slot (e.g., Subtle Scroll Interactions)',
      'Editable feature slot (e.g., Responsive Breakpoint Tuning)',
    ],
    outcome:
      'Add the real post-launch summary here once the Webflow project is complete.',
  },
  {
    slug: 'framer-portfolio-placeholder',
    title: 'Framer Landing Page',
    category: 'Landing Page',
    badgeLabel: 'FRAMER · PLACEHOLDER',
    isPlaceholder: true,
    shortDescription:
      'Editable portfolio slot prepared for a real Framer website, landing page, or portfolio build.',
    coverImage:
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    coverAlt: 'Modern minimal web layout preview — placeholder for a Framer project',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
        alt: 'Team laptops showing modern web design tools',
        caption: 'Replace with real Framer page capture.',
      },
    ],
    metadata: {
      client: 'TO BE UPDATED',
      role: 'FRAMER DEVELOPER',
      year: 'TEMPLATE',
      stack: 'FRAMER, RESPONSIVE UI',
      status: 'PLACEHOLDER SLOT',
    },
    overview:
      'Placeholder case study for a real Framer website or interactive landing page. Swap this text with actual project scope and deliverables.',
    goals: [
      'Define the launch goal or portfolio presentation need.',
      'Document key call-to-action flows and content hierarchy.',
    ],
    challenges: [
      'Capture any layout precision or motion-balance requirements.',
      'Note responsiveness goals across desktop, tablet, and mobile.',
    ],
    contributions: [
      'Framer layout architecture and responsive stacks',
      'Typography system and dark/light surface styling',
      'Subtle hover transitions and mobile menu setup',
    ],
    approach:
      'Detail how visual hierarchy, clean spacing, and restrained interactions were combined inside Framer for a polished browsing experience.',
    approachQuote:
      'Replace with a real reflection on the Framer design-to-publish workflow.',
    keyFeatures: [
      'Editable feature slot (e.g., Responsive Multi-Breakpoint Layout)',
      'Editable feature slot (e.g., Interactive Section Transitions)',
      'Editable feature slot (e.g., SEO Meta & Open Graph Setup)',
      'Editable feature slot (e.g., Fast Launch Workflow)',
    ],
    outcome:
      'Replace with the verified delivery summary once a real Framer project is added.',
  },
  {
    slug: 'custom-web-app-placeholder',
    title: 'Custom Web Solution',
    category: 'Portfolio Website',
    badgeLabel: 'CUSTOM DEV · PLACEHOLDER',
    isPlaceholder: true,
    shortDescription:
      'Editable portfolio slot prepared for a custom React, TypeScript, or HTML/CSS/JS web project.',
    coverImage:
      'https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&w=1200&q=80',
    coverAlt: 'Code workspace on dark monitor — placeholder preview for a custom development project',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
        alt: 'Dark technology code backdrop',
        caption: 'Replace with real application UI screenshot.',
      },
    ],
    metadata: {
      client: 'TO BE UPDATED',
      role: 'WEB DEVELOPER',
      year: 'TEMPLATE',
      stack: 'REACT, TYPESCRIPT, TAILWIND',
      status: 'PLACEHOLDER SLOT',
    },
    overview:
      'Editable placeholder intended for a real custom-coded website or web solution built with modern frontend technologies.',
    goals: [
      'Outline the specific functional requirements that called for custom code.',
      'List performance, maintainability, and accessibility objectives.',
    ],
    challenges: [
      'Add real architectural, routing, or UI state challenges encountered.',
      'Note any API or third-party integration requirements.',
    ],
    contributions: [
      'Component architecture and reusable UI design tokens',
      'Client-side routing and responsive grid layouts',
      'Semantic HTML, accessibility, and technical SEO foundation',
    ],
    approach:
      'Summarize how the codebase was organized into modular components, styled consistently, and tested across screen sizes.',
    approachQuote:
      'Replace with a genuine engineering decision or lesson learned from the build.',
    keyFeatures: [
      'Editable feature slot (e.g., Modular Component Architecture)',
      'Editable feature slot (e.g., Semantic HTML & Structured Data)',
      'Editable feature slot (e.g., Clean Routing & Navigation)',
      'Editable feature slot (e.g., Responsive & Accessible UI)',
    ],
    outcome:
      'Replace with the factual outcome and live URL when the real project is published.',
  },
  {
    slug: 'wix-service-site-placeholder',
    title: 'Wix / Squarespace Service Site',
    category: 'Service-Based',
    badgeLabel: 'WIX · PLACEHOLDER',
    isPlaceholder: true,
    shortDescription:
      'Editable portfolio slot prepared for a real Wix or Squarespace service-based website project.',
    coverImage:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
    coverAlt: 'Minimal collaborative workspace with laptops — placeholder for a Wix or Squarespace project',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
        alt: 'Laptop desk displaying web workspace',
        caption: 'Replace with real service site screenshot.',
      },
    ],
    metadata: {
      client: 'TO BE UPDATED',
      role: 'WEB SOLUTIONS SPECIALIST',
      year: 'TEMPLATE',
      stack: 'WIX / SQUARESPACE',
      status: 'PLACEHOLDER SLOT',
    },
    overview:
      'Editable placeholder reserved for a real Wix or Squarespace project — ideal for small businesses, consultants, bookings, or service providers who want straightforward editing.',
    goals: [
      'Record the actual client goals and service presentation needs.',
      'Document booking, inquiry, or contact workflow requirements.',
    ],
    challenges: [
      'Note any template limitations that required thoughtful customization.',
      'Mention mobile editing or layout consistency priorities.',
    ],
    contributions: [
      'Page structure, service highlights, and clear contact pathways',
      'Mobile layout adjustments and readability refinement',
      'Basic on-page SEO settings and domain/hosting connection',
    ],
    approach:
      'Explain why Wix or Squarespace suited the client’s editing workflow and how the site was kept clean, consistent, and simple to update.',
    approachQuote:
      'Replace with a real note explaining why this platform fit the client’s needs.',
    keyFeatures: [
      'Editable feature slot (e.g., Clear Service Breakdown)',
      'Editable feature slot (e.g., Easy Client Self-Editing)',
      'Editable feature slot (e.g., Booking or Inquiry Form)',
      'Editable feature slot (e.g., Mobile-Optimized Layout)',
    ],
    outcome:
      'Replace with the verified delivery summary after launching the real website.',
  },
]

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}

export function getAdjacentProjects(slug: string) {
  const index = PROJECTS.findIndex((p) => p.slug === slug)
  if (index === -1) return { prev: undefined, next: undefined, more: PROJECTS.slice(0, 3) }
  const prev = index > 0 ? PROJECTS[index - 1] : PROJECTS[PROJECTS.length - 1]
  const next = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : PROJECTS[0]
  const more = PROJECTS.filter((p) => p.slug !== slug).slice(0, 3)
  return { prev, next, more }
}
