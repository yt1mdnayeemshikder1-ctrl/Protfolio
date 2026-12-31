export interface ServiceItem {
  id: string
  number: string
  title: string
  shortDescription: string
  detailedDescription: string
  features: string[]
  technologies: string[]
}

export interface BenefitItem {
  id: string
  icon: 'target' | 'layers' | 'monitor' | 'layout' | 'zap' | 'message' | 'wrench'
  title: string
  description: string
}

export interface ProcessStep {
  number: string
  title: string
  description: string
}

export interface TestimonialItem {
  id: string
  metricTag?: string
  quote: string
  author: string
  role: string
  avatarUrl?: string
}

export interface FaqItem {
  question: string
  answer: string
}

export const SITE_INFO = {
  fullName: 'Nayeem Shikder',
  logoText: 'NAYEEM_SHIKDER',
  title: 'Web Developer & Web Solutions Specialist',
  tagline: 'WordPress | Shopify | Webflow | Wix | Squarespace | Framer | Custom Web Development',
  heroSupportingHeadline: 'Building Modern Websites & Digital Experiences That Help Businesses Grow.',
  heroDescription:
    'I help businesses, startups, and individuals build modern, responsive, and user-friendly websites using the right platforms and technologies.',
  email: 'mdnayeemshikder1419@gmail.com',
  whatsappDisplay: '+8801630380805',
  whatsappUrl: 'https://wa.me/8801630380805',
  portfolioUrl: 'https://mdnayeemshikder.com',
  socials: [
    { label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61596313277050' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/mdnayeemshikder/' },
    { label: 'X / Twitter', url: 'https://x.com/mdnayeemshikder' },
    { label: 'Instagram', url: 'https://www.instagram.com/mdnayeemshikderr/' },
  ],
  heroVisualImage: '/images/nayeem-portrait-cutout.png?v=2',
  heroVisualAlt: 'Portrait of Nayeem Shikder, Web Developer & Web Solutions Specialist',
  aboutProfileImage: '/images/nayeem-portrait-cutout.png?v=2',
  aboutProfileAlt: 'Nayeem Shikder | Web Developer & Web Solutions Specialist',
  aboutParagraphs: [
    "I'm Nayeem Shikder, a Web Developer focused on building modern, responsive and user-friendly websites.",
    'I help businesses, startups and individuals create a strong online presence with the right web solutions.',
    'I work with website platforms and technologies such as WordPress, Shopify, Webflow, Wix, Squarespace and Framer, as well as custom web development.',
    "My focus is to understand each client's goals and recommend an approach that fits their needs.",
    'I value clean design, useful functionality, responsive layouts, smooth user experiences, clear communication and reliable delivery.',
  ],
} as const

export const PLATFORMS = [
  'WordPress',
  'Shopify',
  'Webflow',
  'Wix',
  'Squarespace',
  'Framer',
  'Custom Development',
] as const

export const MARQUEE_ITEMS = [
  'Clean Architecture',
  'Responsive Craft',
  'Platform Flexibility',
  'Performance Aware',
  'Modern Web Solutions',
] as const

export const FOCUS_PILLARS = [
  { code: 'CMS', label: 'MULTI-PLATFORM EXPERTISE' },
  { code: 'UI', label: 'RESPONSIVE FIRST DESIGN' },
  { code: 'DEV', label: 'CLEAN & SCALABLE CODE' },
] as const

export const CORE_VALUES = [
  {
    number: '01',
    title: 'Clean Design',
    description:
      'Structured layouts, clear visual hierarchy, and consistent presentation tailored to each business identity.',
  },
  {
    number: '02',
    title: 'Useful Functionality',
    description:
      'Every section, form, and feature serves a practical purpose aligned with user needs and business goals.',
  },
  {
    number: '03',
    title: 'Responsive Layouts',
    description:
      'Interfaces crafted to adapt smoothly across desktop monitors, laptops, tablets, and mobile devices.',
  },
  {
    number: '04',
    title: 'Smooth User Experience',
    description:
      'Intuitive navigation, readable typography, and clear pathways that help visitors find information effortlessly.',
  },
  {
    number: '05',
    title: 'Clear Communication',
    description:
      'Transparent updates, straightforward recommendations, and responsive collaboration throughout each stage.',
  },
  {
    number: '06',
    title: 'Reliable Delivery',
    description:
      'Organized workflows focused on meeting project requirements with attention to quality and usability.',
  },
] as const

export const WORKING_PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery & Understanding',
    description:
      "Understand the client's business, goals, target audience, and website requirements.",
  },
  {
    number: '02',
    title: 'Planning & Strategy',
    description:
      'Choose the appropriate platform, structure, features, and development approach.',
  },
  {
    number: '03',
    title: 'Design & Development',
    description:
      'Build a modern, responsive, and user-friendly website.',
  },
  {
    number: '04',
    title: 'Testing & Optimization',
    description:
      'Review functionality, responsiveness, performance, and usability.',
  },
  {
    number: '05',
    title: 'Delivery & Support',
    description:
      'Deliver the completed website and provide relevant support.',
  },
]

export const HOME_SERVICES_PREVIEW = [
  {
    number: '01 /',
    title: 'CMS & Website Development',
    description:
      'Modern, maintainable websites built on WordPress, Shopify, Webflow, Wix, Squarespace, and Framer based on what fits your goals best.',
    bullets: [
      'WordPress & Webflow Websites',
      'Shopify, Wix & Squarespace',
      'Framer Interactive Sites',
      'Platform Selection Guidance',
    ],
  },
  {
    number: '02 /',
    title: 'E-commerce Development',
    description:
      'Online stores designed for straightforward product discovery, organized categories, and reliable checkout workflows.',
    bullets: [
      'WooCommerce Store Development',
      'Shopify Store Development',
      'Product & Category Setup',
      'Store Customization & Improvements',
    ],
  },
  {
    number: '03 /',
    title: 'Custom Website Development',
    description:
      'Tailored websites built for businesses, startups, portfolios, bookings, education, real estate, and service-based brands.',
    bullets: [
      'Business & Corporate Websites',
      'Landing Pages & Portfolios',
      'Booking, LMS & Real Estate',
      'Blog, News & Service Sites',
    ],
  },
  {
    number: '04 /',
    title: 'Website Redesign & Customization',
    description:
      'Refreshing outdated layouts, improving mobile usability, and customizing themes or components to match your evolving brand.',
    bullets: [
      'UI & Layout Modernization',
      'Mobile Responsiveness Fixes',
      'Theme & Section Customization',
      'Brand Consistency Updates',
    ],
  },
  {
    number: '05 /',
    title: 'Website Optimization & Maintenance',
    description:
      'Ongoing technical care covering loading speed awareness, basic on-page SEO, bug fixing, migration, and third-party integrations.',
    bullets: [
      'Speed & Performance Tuning',
      'Basic On-Page SEO Setup',
      'Bug Fixing & Troubleshooting',
      'Migration, Hosting & Support',
    ],
  },
] as const

export const DETAILED_SERVICES: ServiceItem[] = [
  {
    id: 'cms-development',
    number: '01',
    title: 'CMS & Website Development',
    shortDescription:
      'Flexible, easy-to-manage websites built on the right CMS or website builder for your workflow and goals.',
    detailedDescription:
      'Not every business needs the same platform. I evaluate your content needs, editing workflow, scalability goals, and budget before recommending and building on the most suitable website platform.',
    features: [
      'WordPress Website Development',
      'Shopify Website Development',
      'Webflow Website Development',
      'Wix Website Development',
      'Squarespace Website Development',
      'Framer Website Development',
    ],
    technologies: ['WordPress', 'Shopify', 'Webflow', 'Wix', 'Squarespace', 'Framer'],
  },
  {
    id: 'ecommerce-development',
    number: '02',
    title: 'E-commerce Development',
    shortDescription:
      'Structured online stores focused on clear product presentation, smooth navigation, and practical store management.',
    detailedDescription:
      'From setting up your first storefront to refining an existing catalog, I build e-commerce websites that make browsing products and managing inventory straightforward for both customers and store owners.',
    features: [
      'WooCommerce Store Development',
      'Shopify Store Development',
      'Product and Category Setup',
      'E-commerce Website Customization',
      'Store Functionality Improvements',
    ],
    technologies: ['WooCommerce', 'Shopify', 'WordPress', 'Liquid', 'Payment Integrations'],
  },
  {
    id: 'custom-development',
    number: '03',
    title: 'Custom Website Development',
    shortDescription:
      'Purpose-built websites tailored to specific business models, audiences, and custom functional requirements.',
    detailedDescription:
      'When off-the-shelf layouts are not enough, custom development provides complete control over design systems, responsiveness, code quality, and interactive experiences.',
    features: [
      'Business Websites',
      'Corporate Websites',
      'Landing Pages',
      'Portfolio Websites',
      'Blog and News Websites',
      'Education and LMS Websites',
      'Real Estate Websites',
      'Booking Websites',
      'Service-Based Websites',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS'],
  },
  {
    id: 'additional-services',
    number: '04',
    title: 'Additional Services',
    shortDescription:
      'Practical improvements, maintenance, and technical support to keep your website reliable, fast, and discoverable.',
    detailedDescription:
      'Beyond launching new sites, I help businesses modernize existing websites, resolve technical issues, strengthen on-page SEO fundamentals, and connect third-party tools smoothly.',
    features: [
      'Website Redesign and Customization',
      'Website Speed Optimization',
      'Basic On-Page SEO',
      'Website Maintenance and Support',
      'Website Migration and Hosting Setup',
      'Bug Fixing and Troubleshooting',
      'Third-Party Integrations',
    ],
    technologies: ['Technical SEO', 'Performance', 'Migrations', 'Hosting & DNS', 'API Integrations'],
  },
]

export const BENEFITS: BenefitItem[] = [
  {
    id: 'goal-oriented',
    icon: 'target',
    title: 'Goal-Oriented Solutions',
    description:
      "Every website starts with understanding the client's business goals and requirements.",
  },
  {
    id: 'platform-flexibility',
    icon: 'layers',
    title: 'Platform Flexibility',
    description:
      'Solutions using WordPress, Shopify, Webflow, Wix, Squarespace, Framer, and custom development.',
  },
  {
    id: 'responsive-experiences',
    icon: 'monitor',
    title: 'Responsive Experiences',
    description:
      'Websites designed to work smoothly across desktops, tablets, and mobile devices.',
  },
  {
    id: 'clean-design',
    icon: 'layout',
    title: 'Clean & Modern Design',
    description:
      'Focus on usability, visual consistency, and professional presentation.',
  },
  {
    id: 'performance-awareness',
    icon: 'zap',
    title: 'Performance Awareness',
    description:
      'Attention to website speed, optimization, and technical quality.',
  },
  {
    id: 'clear-communication',
    icon: 'message',
    title: 'Clear Communication',
    description:
      'Transparent communication throughout the development process.',
  },
  {
    id: 'ongoing-support',
    icon: 'wrench',
    title: 'Ongoing Support',
    description:
      'Assistance with maintenance, troubleshooting, and website improvements.',
  },
]

// Genuine testimonials array — intentionally empty until verified client reviews are added.
// Example shape when ready:
// {
//   id: 'unique-id',
//   metricTag: 'WORDPRESS WEBSITE',
//   quote: 'Exact verified quote from client...',
//   author: 'Client Full Name',
//   role: 'Role @ Company',
// }
export const TESTIMONIALS: TestimonialItem[] = []

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Who is Nayeem Shikder?',
    answer:
      'Nayeem Shikder is a Web Developer & Web Solutions Specialist focused on building modern, responsive, and user-friendly websites for businesses, startups, entrepreneurs, and individuals.',
  },
  {
    question: 'Which platforms and technologies does he work with?',
    answer:
      'He works with WordPress, Shopify, Webflow, Wix, Squarespace, and Framer, as well as custom web development tailored to each project’s goals and requirements.',
  },
  {
    question: 'What website development services are offered?',
    answer:
      'Services cover CMS and website development, e-commerce store development (WooCommerce and Shopify), custom website development, redesign and customization, speed optimization, basic on-page SEO, migration and hosting setup, bug fixing, maintenance, and third-party integrations.',
  },
  {
    question: 'What types of websites can be developed?',
    answer:
      'Business websites, corporate websites, landing pages, portfolio websites, blog and news sites, education and LMS platforms, real estate websites, booking websites, service-based websites, and online stores.',
  },
  {
    question: 'What is the development process?',
    answer:
      'Every project follows five clear steps: Discovery & Understanding, Planning & Strategy, Design & Development, Testing & Optimization, and Delivery & Support.',
  },
  {
    question: 'How can someone get in touch about a project?',
    answer:
      'You can reach out directly via email at mdnayeemshikder1419@gmail.com, on WhatsApp at +8801630380805, or through the contact form on the Contact page.',
  },
]
