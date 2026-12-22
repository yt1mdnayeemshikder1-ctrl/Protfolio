import type { SupportedLang } from './translations'

export interface LocalizedContent {
  marquee: string[]
  focusPillars: Array<{ code: string; label: string }>
  homeServices: Array<{
    number: string
    title: string
    description: string
    bullets: string[]
  }>
  benefits: Array<{ title: string; description: string }>
  faq: Array<{ question: string; answer: string }>
  projectsUi: {
    allProjects: string
    editableSlot: string
    placeholderSuffix: string
    transparencyNoteLabel: string
    transparencyNote: string
    noItemsTag: string
    noItemsDesc: string
    startCategoryPrefix: string
    moreWorks: string
    prevProject: string
    nextProject: string
    overviewHeading: string
    goalsHeading: string
    challengesHeading: string
    roleHeading: string
    approachHeading: string
    screenshotsHeading: string
    featuresHeading: string
    outcomeHeading: string
  }
  projectCards: Record<string, { title: string; description: string; badge: string }>
  aboutPage: {
    badge: string
    paragraphs: string[]
    exploreServices: string
    contactMe: string
    approachTag: string
    approachTitle: string
    approachBody: string
    philosophyTag: string
    philosophyTitle: string
    philosophyBody: string
    platformsBadge: string
    platformsTitle: string
    platformsSubtitle: string
    processBadge: string
    processTitle: string
    processSubtitle: string
    processSteps: Array<{ title: string; description: string }>
    valuesBadge: string
    valuesTitle: string
    viewProjects: string
    values: Array<{ title: string; description: string }>
  }
  servicesPage: {
    badge: string
    title: string
    subtitle: string
    includedLabel: string
    discussBtn: string
    items: Array<{
      title: string
      shortDescription: string
      detailedDescription: string
      features: string[]
    }>
  }
  contactPage: {
    directTag: string
    nameLabel: string
    emailLabel: string
    portfolioLabel: string
    socialTag: string
    formTag: string
    setupReady: string
    fullName: string
    fullNamePlaceholder: string
    emailAddress: string
    subject: string
    subjectPlaceholder: string
    projectType: string
    projectDetails: string
    projectDetailsPlaceholder: string
    errName: string
    errEmailReq: string
    errEmailInvalid: string
    errSubject: string
    errDetails: string
    validatedTag: string
    validatedBody: string
    sendEmailBtn: string
    sendWhatsappBtn: string
    formNote: string
    projectTypes: string[]
  }
  footerServices: {
    cms: string
    ecommerce: string
    custom: string
    optimization: string
  }
}

export const LOCALIZED_CONTENT: Record<SupportedLang, LocalizedContent> = {
  en: {
    marquee: [
      'Clean Architecture',
      'Responsive Craft',
      'Platform Flexibility',
      'Performance Aware',
      'Modern Web Solutions',
    ],
    focusPillars: [
      { code: 'CMS', label: 'MULTI-PLATFORM EXPERTISE' },
      { code: 'UI', label: 'RESPONSIVE FIRST DESIGN' },
      { code: 'DEV', label: 'CLEAN & SCALABLE CODE' },
    ],
    homeServices: [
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
    ],
    benefits: [
      {
        title: 'Goal-Oriented Solutions',
        description:
          "Every website starts with understanding the client's business goals and requirements.",
      },
      {
        title: 'Platform Flexibility',
        description:
          'Solutions using WordPress, Shopify, Webflow, Wix, Squarespace, Framer, and custom development.',
      },
      {
        title: 'Responsive Experiences',
        description:
          'Websites designed to work smoothly across desktops, tablets, and mobile devices.',
      },
      {
        title: 'Clean & Modern Design',
        description: 'Focus on usability, visual consistency, and professional presentation.',
      },
      {
        title: 'Performance Awareness',
        description: 'Attention to website speed, optimization, and technical quality.',
      },
      {
        title: 'Clear Communication',
        description: 'Transparent communication throughout the development process.',
      },
      {
        title: 'Ongoing Support',
        description: 'Assistance with maintenance, troubleshooting, and website improvements.',
      },
    ],
    faq: [
      {
        question: 'Who is MD. Nayeem Shikder?',
        answer:
          'MD. Nayeem Shikder is a Web Developer & Web Solutions Specialist focused on building modern, responsive, and user-friendly websites for businesses, startups, entrepreneurs, and individuals.',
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
    ],
    projectsUi: {
      allProjects: 'All Projects',
      editableSlot: 'EDITABLE SLOT',
      placeholderSuffix: '[Placeholder]',
      transparencyNoteLabel: 'TRANSPARENCY NOTE:',
      transparencyNote:
        'No fabricated client projects or metrics are shown here. Each card below is an editable placeholder template ready to be replaced with your real projects, screenshots, and live links.',
      noItemsTag: '[ NO ITEMS IN THIS CATEGORY ]',
      noItemsDesc: 'No project placeholders are currently assigned to this category.',
      startCategoryPrefix: 'Start a Project',
      moreWorks: 'More Works',
      prevProject: 'Previous Project',
      nextProject: 'Next Project',
      overviewHeading: 'Project Overview',
      goalsHeading: 'Project Goals',
      challengesHeading: 'Challenges & Requirements',
      roleHeading: 'My Role & Contributions',
      approachHeading: 'Development Approach',
      screenshotsHeading: 'Project Screenshots',
      featuresHeading: 'Key Features',
      outcomeHeading: 'Final Outcome',
    },
    projectCards: {
      'wordpress-business-placeholder': {
        title: 'WordPress Business Website [Placeholder]',
        description:
          'Editable portfolio slot prepared for a real WordPress business or corporate website project.',
        badge: 'WORDPRESS · PLACEHOLDER',
      },
      'shopify-store-placeholder': {
        title: 'Shopify E-commerce Store [Placeholder]',
        description:
          'Editable portfolio slot prepared for a real Shopify online store and product catalog build.',
        badge: 'SHOPIFY · PLACEHOLDER',
      },
      'webflow-brand-placeholder': {
        title: 'Webflow Marketing Website [Placeholder]',
        description:
          'Editable portfolio slot prepared for a real Webflow CMS and responsive marketing website.',
        badge: 'WEBFLOW · PLACEHOLDER',
      },
      'framer-portfolio-placeholder': {
        title: 'Framer Landing Page [Placeholder]',
        description:
          'Editable portfolio slot prepared for a real Framer website, landing page, or portfolio build.',
        badge: 'FRAMER · PLACEHOLDER',
      },
      'custom-web-app-placeholder': {
        title: 'Custom Web Solution [Placeholder]',
        description:
          'Editable portfolio slot prepared for a custom React, TypeScript, or HTML/CSS/JS web project.',
        badge: 'CUSTOM DEV · PLACEHOLDER',
      },
      'wix-service-site-placeholder': {
        title: 'Wix / Squarespace Service Site [Placeholder]',
        description:
          'Editable portfolio slot prepared for a real Wix or Squarespace service-based website project.',
        badge: 'WIX · PLACEHOLDER',
      },
    },
    aboutPage: {
      badge: 'ABOUT ME',
      paragraphs: [
        "I'm MD. Nayeem Shikder, a Web Developer focused on building modern, responsive and user-friendly websites.",
        'I help businesses, startups and individuals create a strong online presence with the right web solutions.',
        'I work with website platforms and technologies such as WordPress, Shopify, Webflow, Wix, Squarespace and Framer, as well as custom web development.',
        "My focus is to understand each client's goals and recommend an approach that fits their needs.",
        'I value clean design, useful functionality, responsive layouts, smooth user experiences, clear communication and reliable delivery.',
      ],
      exploreServices: 'Explore Services',
      contactMe: 'Contact Me',
      approachTag: '01 / APPROACH',
      approachTitle: 'Approach to Web Development',
      approachBody:
        'Every project begins with clarity. Before choosing a theme, builder, or codebase, I take time to understand what your business wants to accomplish, who your visitors are, and how you plan to manage your website over time.',
      philosophyTag: '02 / PHILOSOPHY',
      philosophyTitle: 'Development Philosophy',
      philosophyBody:
        'Good web development balances visual presentation with usability, responsiveness, and reliability. Whether built on WordPress, Shopify, Webflow, Wix, Squarespace, Framer, or custom code, a website should be easy to navigate and consistent across devices.',
      platformsBadge: 'PLATFORMS & TECH',
      platformsTitle: 'Available Platforms & Technologies',
      platformsSubtitle:
        'Flexible tooling allows me to recommend the platform that genuinely suits your project rather than forcing one solution onto every business.',
      processBadge: 'PROCESS',
      processTitle: 'My Working Process',
      processSubtitle:
        'A straightforward five-step workflow that keeps every project organized and transparent from initial discussion to launch.',
      processSteps: [
        {
          title: 'Discovery & Understanding',
          description:
            "Understand the client's business, goals, target audience, and website requirements.",
        },
        {
          title: 'Planning & Strategy',
          description:
            'Choose the appropriate platform, structure, features, and development approach.',
        },
        {
          title: 'Design & Development',
          description: 'Build a modern, responsive, and user-friendly website.',
        },
        {
          title: 'Testing & Optimization',
          description: 'Review functionality, responsiveness, performance, and usability.',
        },
        {
          title: 'Delivery & Support',
          description: 'Deliver the completed website and provide relevant support.',
        },
      ],
      valuesBadge: 'VALUES',
      valuesTitle: 'Professional Values',
      viewProjects: 'View Projects',
      values: [
        {
          title: 'Clean Design',
          description:
            'Structured layouts, clear visual hierarchy, and consistent presentation tailored to each business identity.',
        },
        {
          title: 'Useful Functionality',
          description:
            'Every section, form, and feature serves a practical purpose aligned with user needs and business goals.',
        },
        {
          title: 'Responsive Layouts',
          description:
            'Interfaces crafted to adapt smoothly across desktop monitors, laptops, tablets, and mobile devices.',
        },
        {
          title: 'Smooth User Experience',
          description:
            'Intuitive navigation, readable typography, and clear pathways that help visitors find information effortlessly.',
        },
        {
          title: 'Clear Communication',
          description:
            'Transparent updates, straightforward recommendations, and responsive collaboration throughout each stage.',
        },
        {
          title: 'Reliable Delivery',
          description:
            'Organized workflows focused on meeting project requirements with attention to quality and usability.',
        },
      ],
    },
    servicesPage: {
      badge: 'SERVICES & SOLUTIONS',
      title: 'Web Development Services',
      subtitle:
        'Every website has different goals. I work across leading CMS platforms, e-commerce tools, and custom development to deliver clean, responsive, and reliable solutions tailored to your requirements.',
      includedLabel: '[ INCLUDED CAPABILITIES ]',
      discussBtn: 'Discuss This Service',
      items: [
        {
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
        },
        {
          title: 'E-commerce Development',
          shortDescription:
            'Structured online stores focused on clear product presentation, smooth navigation, and practical store management.',
          detailedDescription:
            'From setting up your first storefront to refining an existing catalog, I build e-commerce websites that make browsing products and managing inventory straightforward.',
          features: [
            'WooCommerce Store Development',
            'Shopify Store Development',
            'Product and Category Setup',
            'E-commerce Website Customization',
            'Store Functionality Improvements',
          ],
        },
        {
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
        },
        {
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
        },
      ],
    },
    contactPage: {
      directTag: '[ DIRECT DETAILS ]',
      nameLabel: 'Name',
      emailLabel: 'Email',
      portfolioLabel: 'Portfolio',
      socialTag: '[ SOCIAL PROFILES ]',
      formTag: '[ PROJECT INQUIRY FORM ]',
      setupReady: 'SETUP-READY',
      fullName: 'Full Name *',
      fullNamePlaceholder: 'Your name',
      emailAddress: 'Email Address *',
      subject: 'Subject *',
      subjectPlaceholder: 'e.g. New Business Website',
      projectType: 'Project Type',
      projectDetails: 'Project Details *',
      projectDetailsPlaceholder:
        'Share your goals, preferred platform (if any), and website requirements...',
      errName: 'Please enter your full name.',
      errEmailReq: 'Please enter your email address.',
      errEmailInvalid: 'Please enter a valid email address.',
      errSubject: 'Please add a short subject.',
      errDetails: 'Please describe your project (at least 10 characters).',
      validatedTag: '[ FORM VALIDATED — BACKEND NOT CONFIGURED YET ]',
      validatedBody:
        'No email backend is connected yet, so this form has not automatically sent your message. Use either button below to send your pre-filled inquiry directly via Email or WhatsApp:',
      sendEmailBtn: 'Send via Email App',
      sendWhatsappBtn: 'Send via WhatsApp',
      formNote:
        'Note: This contact form is frontend-validated and ready to connect to a service such as Formspree, EmailJS, or a custom API later.',
      projectTypes: [
        'WordPress Website Development',
        'Shopify Store Development',
        'Webflow Website Development',
        'Wix / Squarespace Website',
        'Framer Website Development',
        'Custom Website Development',
        'Website Redesign & Customization',
        'Speed Optimization / Basic SEO / Maintenance',
        'Other Web Solution',
      ],
    },
    footerServices: {
      cms: 'CMS & Websites',
      ecommerce: 'E-commerce',
      custom: 'Custom Builds',
      optimization: 'Optimization',
    },
  },

  bn: {
    marquee: [
      'পরিষ্কার আর্কিটেকচার',
      'রেসপন্সিভ ডিজাইন',
      'প্ল্যাটফর্ম স্বাধীনতা',
      'দ্রুত পারফরম্যান্স',
      'আধুনিক ওয়েব সলিউশন',
    ],
    focusPillars: [
      { code: 'CMS', label: 'মাল্টি-প্ল্যাটফর্ম দক্ষতা' },
      { code: 'UI', label: 'রেসপন্সিভ-ফার্স্ট ডিজাইন' },
      { code: 'DEV', label: 'পরিষ্কার ও স্কেলেবল কোড' },
    ],
    homeServices: [
      {
        number: '01 /',
        title: 'CMS ও ওয়েবসাইট ডেভেলপমেন্ট',
        description:
          'আপনার ব্যবসার লক্ষ্য অনুযায়ী WordPress, Shopify, Webflow, Wix, Squarespace ও Framer-এ আধুনিক এবং সহজে পরিচালনাযোগ্য ওয়েবসাইট তৈরি।',
        bullets: [
          'WordPress ও Webflow ওয়েবসাইট',
          'Shopify, Wix ও Squarespace',
          'Framer ইন্টারঅ্যাক্টিভ সাইট',
          'সঠিক প্ল্যাটফর্ম নির্বাচন সহায়তা',
        ],
      },
      {
        number: '02 /',
        title: 'ই-কমার্স ডেভেলপমেন্ট',
        description:
          'সহজে পণ্য খুঁজে পাওয়া, সুসংগঠিত ক্যাটাগরি এবং নির্ভরযোগ্য চেকআউট ব্যবস্থাসহ অনলাইন স্টোর তৈরি।',
        bullets: [
          'WooCommerce স্টোর ডেভেলপমেন্ট',
          'Shopify স্টোর ডেভেলপমেন্ট',
          'পণ্য ও ক্যাটাগরি সেটআপ',
          'স্টোর কাস্টমাইজেশন ও উন্নয়ন',
        ],
      },
      {
        number: '03 /',
        title: 'কাস্টম ওয়েবসাইট ডেভেলপমেন্ট',
        description:
          'ব্যবসা, স্টার্টআপ, পোর্টফোলিও, বুকিং, শিক্ষা, রিয়েল এস্টেট ও সার্ভিসভিত্তিক ব্র্যান্ডের জন্য বিশেষভাবে নির্মিত ওয়েবসাইট।',
        bullets: [
          'বিজনেস ও কর্পোরেট ওয়েবসাইট',
          'ল্যান্ডিং পেজ ও পোর্টফোলিও',
          'বুকিং, LMS ও রিয়েল এস্টেট',
          'ব্লগ, নিউজ ও সার্ভিস সাইট',
        ],
      },
      {
        number: '04 /',
        title: 'ওয়েবসাইট রিডিজাইন ও কাস্টমাইজেশন',
        description:
          'পুরোনো লেআউট আধুনিক করা, মোবাইল ব্যবহারযোগ্যতা বাড়ানো এবং ব্র্যান্ডের সাথে মিল রেখে থিম বা সেকশন কাস্টমাইজ করা।',
        bullets: [
          'UI ও লেআউট আধুনিকায়ন',
          'মোবাইল রেসপন্সিভনেস ফিক্স',
          'থিম ও সেকশন কাস্টমাইজেশন',
          'ব্র্যান্ড সামঞ্জস্য আপডেট',
        ],
      },
      {
        number: '05 /',
        title: 'ওয়েবসাইট অপ্টিমাইজেশন ও রক্ষণাবেক্ষণ',
        description:
          'লোডিং স্পিড সচেতনতা, বেসিক অন-পেজ SEO, বাগ ফিক্স, মাইগ্রেশন ও থার্ড-পার্টি ইন্টিগ্রেশনসহ নিয়মিত কারিগরি সহায়তা।',
        bullets: [
          'স্পিড ও পারফরম্যান্স টিউনিং',
          'বেসিক অন-পেজ SEO সেটআপ',
          'বাগ ফিক্স ও সমস্যার সমাধান',
          'মাইগ্রেশন, হোস্টিং ও সাপোর্ট',
        ],
      },
    ],
    benefits: [
      {
        title: 'লক্ষ্যভিত্তিক সমাধান',
        description: 'প্রতিটি ওয়েবসাইট শুরু হয় ক্লায়েন্টের ব্যবসার লক্ষ্য ও প্রয়োজন ভালোভাবে বোঝার মাধ্যমে।',
      },
      {
        title: 'প্ল্যাটফর্মের নমনীয়তা',
        description:
          'WordPress, Shopify, Webflow, Wix, Squarespace, Framer এবং কাস্টম ডেভেলপমেন্টে সমাধান।',
      },
      {
        title: 'রেসপন্সিভ অভিজ্ঞতা',
        description: 'ডেস্কটপ, ট্যাবলেট এবং মোবাইল—সব ডিভাইসেই সাবলীলভাবে কাজ করার উপযোগী ডিজাইন।',
      },
      {
        title: 'পরিষ্কার ও আধুনিক ডিজাইন',
        description: 'ব্যবহারযোগ্যতা, ভিজ্যুয়াল সামঞ্জস্য এবং পেশাদার উপস্থাপনায় বিশেষ গুরুত্ব।',
      },
      {
        title: 'পারফরম্যান্স সচেতনতা',
        description: 'ওয়েবসাইটের গতি, অপ্টিমাইজেশন এবং কারিগরি মানের প্রতি নিয়মিত মনোযোগ।',
      },
      {
        title: 'স্পষ্ট যোগাযোগ',
        description: 'সম্পূর্ণ ডেভেলপমেন্ট প্রক্রিয়াজুড়ে স্বচ্ছ ও সহজ যোগাযোগ।',
      },
      {
        title: 'চলমান সহায়তা',
        description: 'রক্ষণাবেক্ষণ, সমস্যার সমাধান এবং ওয়েবসাইট উন্নয়নে প্রয়োজনীয় সহায়তা।',
      },
    ],
    faq: [
      {
        question: 'MD. Nayeem Shikder কে?',
        answer:
          'MD. Nayeem Shikder একজন ওয়েব ডেভেলপার ও ওয়েব সলিউশন স্পেশালিস্ট, যিনি ব্যবসা, স্টার্টআপ, উদ্যোক্তা এবং ব্যক্তিদের জন্য আধুনিক, রেসপন্সিভ ও ব্যবহারবান্ধব ওয়েবসাইট তৈরি করেন।',
      },
      {
        question: 'তিনি কোন কোন প্ল্যাটফর্ম ও প্রযুক্তিতে কাজ করেন?',
        answer:
          'তিনি WordPress, Shopify, Webflow, Wix, Squarespace ও Framer-এর পাশাপাশি প্রতিটি প্রজেক্টের লক্ষ্য অনুযায়ী কাস্টম ওয়েব ডেভেলপমেন্টে কাজ করেন।',
      },
      {
        question: 'কী কী ওয়েব ডেভেলপমেন্ট সার্ভিস দেওয়া হয়?',
        answer:
          'CMS ও ওয়েবসাইট ডেভেলপমেন্ট, ই-কমার্স স্টোর ডেভেলপমেন্ট (WooCommerce ও Shopify), কাস্টম ওয়েবসাইট, রিডিজাইন ও কাস্টমাইজেশন, স্পিড অপ্টিমাইজেশন, বেসিক অন-পেজ SEO, মাইগ্রেশন ও হোস্টিং সেটআপ, বাগ ফিক্স, রক্ষণাবেক্ষণ এবং থার্ড-পার্টি ইন্টিগ্রেশন।',
      },
      {
        question: 'কোন ধরনের ওয়েবসাইট তৈরি করা যায়?',
        answer:
          'বিজনেস ও কর্পোরেট ওয়েবসাইট, ল্যান্ডিং পেজ, পোর্টফোলিও, ব্লগ ও নিউজ সাইট, শিক্ষা ও LMS প্ল্যাটফর্ম, রিয়েল এস্টেট, বুকিং ওয়েবসাইট, সার্ভিস সাইট এবং অনলাইন স্টোর।',
      },
      {
        question: 'কাজের প্রক্রিয়াটি কেমন?',
        answer:
          'প্রতিটি প্রজেক্ট পাঁচটি পরিষ্কার ধাপে সম্পন্ন হয়: আবিষ্কার ও বোঝাপড়া, পরিকল্পনা ও কৌশল, ডিজাইন ও ডেভেলপমেন্ট, টেস্টিং ও অপ্টিমাইজেশন, এবং ডেলিভারি ও সাপোর্ট।',
      },
      {
        question: 'প্রজেক্টের জন্য কীভাবে যোগাযোগ করা যাবে?',
        answer:
          'আপনি সরাসরি ইমেইল (mdnayeemshikder1419@gmail.com), WhatsApp (+8801630380805) অথবা যোগাযোগ পেজের ফর্মের মাধ্যমে মেসেজ পাঠাতে পারেন।',
      },
    ],
    projectsUi: {
      allProjects: 'সব প্রজেক্ট',
      editableSlot: 'এডিটেবল স্লট',
      placeholderSuffix: '[প্লেসহোল্ডার]',
      transparencyNoteLabel: 'স্বচ্ছতা নোট:',
      transparencyNote:
        'এখানে কোনো বানানো ক্লায়েন্ট প্রজেক্ট বা সংখ্যা দেখানো হয়নি। নিচের প্রতিটি কার্ড একটি এডিটেবল টেমপ্লেট, যা আপনার আসল প্রজেক্ট, স্ক্রিনশট ও লাইভ লিংক দিয়ে সহজেই পরিবর্তন করা যাবে।',
      noItemsTag: '[ এই ক্যাটাগরিতে কোনো প্রজেক্ট নেই ]',
      noItemsDesc: 'এই ক্যাটাগরিতে বর্তমানে কোনো প্লেসহোল্ডার যুক্ত নেই।',
      startCategoryPrefix: 'প্রজেক্ট শুরু করুন',
      moreWorks: 'আরও কাজ',
      prevProject: 'আগের প্রজেক্ট',
      nextProject: 'পরের প্রজেক্ট',
      overviewHeading: 'প্রজেক্ট পরিচিতি',
      goalsHeading: 'প্রজেক্টের লক্ষ্য',
      challengesHeading: 'চ্যালেঞ্জ ও প্রয়োজনীয়তা',
      roleHeading: 'আমার ভূমিকা ও অবদান',
      approachHeading: 'ডেভেলপমেন্ট পদ্ধতি',
      screenshotsHeading: 'প্রজেক্ট স্ক্রিনশট',
      featuresHeading: 'মূল ফিচারসমূহ',
      outcomeHeading: 'চূড়ান্ত ফলাফল',
    },
    projectCards: {
      'wordpress-business-placeholder': {
        title: 'WordPress বিজনেস ওয়েবসাইট [প্লেসহোল্ডার]',
        description:
          'আসল WordPress বিজনেস বা কর্পোরেট ওয়েবসাইট প্রজেক্টের জন্য প্রস্তুত এডিটেবল পোর্টফোলিও স্লট।',
        badge: 'WORDPRESS · প্লেসহোল্ডার',
      },
      'shopify-store-placeholder': {
        title: 'Shopify ই-কমার্স স্টোর [প্লেসহোল্ডার]',
        description:
          'আসল Shopify অনলাইন স্টোর ও প্রোডাক্ট ক্যাটালগের জন্য প্রস্তুত এডিটেবল পোর্টফোলিও স্লট।',
        badge: 'SHOPIFY · প্লেসহোল্ডার',
      },
      'webflow-brand-placeholder': {
        title: 'Webflow মার্কেটিং ওয়েবসাইট [প্লেসহোল্ডার]',
        description:
          'আসল Webflow CMS ও রেসপন্সিভ মার্কেটিং ওয়েবসাইটের জন্য প্রস্তুত এডিটেবল পোর্টফোলিও স্লট।',
        badge: 'WEBFLOW · প্লেসহোল্ডার',
      },
      'framer-portfolio-placeholder': {
        title: 'Framer ল্যান্ডিং পেজ [প্লেসহোল্ডার]',
        description:
          'আসল Framer ওয়েবসাইট, ল্যান্ডিং পেজ বা পোর্টফোলিওর জন্য প্রস্তুত এডিটেবল স্লট।',
        badge: 'FRAMER · প্লেসহোল্ডার',
      },
      'custom-web-app-placeholder': {
        title: 'কাস্টম ওয়েব সলিউশন [প্লেসহোল্ডার]',
        description:
          'কাস্টম React, TypeScript বা HTML/CSS/JS ওয়েব প্রজেক্টের জন্য প্রস্তুত এডিটেবল স্লট।',
        badge: 'কাস্টম ডেভ · প্লেসহোল্ডার',
      },
      'wix-service-site-placeholder': {
        title: 'Wix / Squarespace সার্ভিস সাইট [প্লেসহোল্ডার]',
        description:
          'আসল Wix বা Squarespace সার্ভিসভিত্তিক ওয়েবসাইটের জন্য প্রস্তুত এডিটেবল পোর্টফোলিও স্লট।',
        badge: 'WIX · প্লেসহোল্ডার',
      },
    },
    aboutPage: {
      badge: 'আমার সম্পর্কে',
      paragraphs: [
        'আমি MD. Nayeem Shikder, একজন ওয়েব ডেভেলপার—আধুনিক, রেসপন্সিভ ও ব্যবহারবান্ধব ওয়েবসাইট তৈরিতে কাজ করি।',
        'আমি ব্যবসা, স্টার্টআপ এবং ব্যক্তিদের সঠিক ওয়েব সলিউশনের মাধ্যমে শক্তিশালী অনলাইন উপস্থিতি গড়ে তুলতে সাহায্য করি।',
        'আমি WordPress, Shopify, Webflow, Wix, Squarespace ও Framer-এর পাশাপাশি কাস্টম ওয়েব ডেভেলপমেন্টে কাজ করি।',
        'আমার লক্ষ্য প্রতিটি ক্লায়েন্টের চাহিদা ও উদ্দেশ্য বুঝে সবচেয়ে উপযোগী পদ্ধতি সুপারিশ করা।',
        'আমি পরিষ্কার ডিজাইন, কার্যকর ফাংশনালিটি, রেসপন্সিভ লেআউট, সাবলীল ব্যবহারকারীর অভিজ্ঞতা, স্বচ্ছ যোগাযোগ এবং নির্ভরযোগ্য ডেলিভারিকে মূল্য দিই।',
      ],
      exploreServices: 'সার্ভিস দেখুন',
      contactMe: 'যোগাযোগ করুন',
      approachTag: '০১ / কর্মপদ্ধতি',
      approachTitle: 'ওয়েব ডেভেলপমেন্টে আমার দৃষ্টিভঙ্গি',
      approachBody:
        'প্রতিটি প্রজেক্ট শুরু হয় স্বচ্ছ বোঝাপড়া দিয়ে। কোনো থিম বা কোডবেস বাছাই করার আগে আমি আপনার ব্যবসার লক্ষ্য, ভিজিটর ও ভবিষ্যতে সাইট পরিচালনার সুবিধাগুলো ভালোভাবে বিবেচনা করি।',
      philosophyTag: '০২ / দর্শন',
      philosophyTitle: 'ডেভেলপমেন্ট দর্শন',
      philosophyBody:
        'ভালো ওয়েব ডেভেলপমেন্ট মানেই দৃষ্টিনন্দন ডিজাইন, সহজ ব্যবহারযোগ্যতা ও নির্ভরযোগ্যতার ভারসাম্য। প্ল্যাটফর্ম যা-ই হোক, সাইটটি যেন সব ডিভাইসে পরিষ্কার ও সাবলীল থাকে সেটাই লক্ষ্য।',
      platformsBadge: 'প্ল্যাটফর্ম ও প্রযুক্তি',
      platformsTitle: 'ব্যবহৃত প্ল্যাটফর্ম ও প্রযুক্তি',
      platformsSubtitle:
        'একাধিক প্ল্যাটফর্মে কাজের অভিজ্ঞতার ফলে সবার ওপর একটি সমাধান চাপিয়ে না দিয়ে আপনার প্রয়োজন অনুযায়ী সেরা মাধ্যমটি নির্বাচন করা যায়।',
      processBadge: 'প্রক্রিয়া',
      processTitle: 'আমার কাজের প্রক্রিয়া',
      processSubtitle: 'শুরু থেকে লঞ্চ পর্যন্ত প্রতিটি প্রজেক্টকে গুছিয়ে রাখার পাঁচটি পরিষ্কার ধাপ।',
      processSteps: [
        {
          title: 'আবিষ্কার ও বোঝাপড়া',
          description: 'ক্লায়েন্টের ব্যবসা, লক্ষ্য, টার্গেট অডিয়েন্স এবং ওয়েবসাইটের প্রয়োজনীয়তা বোঝা।',
        },
        {
          title: 'পরিকল্পনা ও কৌশল',
          description: 'উপযুক্ত প্ল্যাটফর্ম, কাঠামো, ফিচার ও ডেভেলপমেন্ট পদ্ধতি নির্ধারণ করা।',
        },
        {
          title: 'ডিজাইন ও ডেভেলপমেন্ট',
          description: 'আধুনিক, রেসপন্সিভ ও ব্যবহারবান্ধব ওয়েবসাইট তৈরি করা।',
        },
        {
          title: 'টেস্টিং ও অপ্টিমাইজেশন',
          description: 'ফাংশনালিটি, রেসপন্সিভনেস, পারফরম্যান্স ও ব্যবহারযোগ্যতা যাচাই করা।',
        },
        {
          title: 'ডেলিভারি ও সাপোর্ট',
          description: 'সম্পন্ন ওয়েবসাইট হস্তান্তর এবং প্রয়োজনীয় কারিগরি সহায়তা প্রদান করা।',
        },
      ],
      valuesBadge: 'মূল্যবোধ',
      valuesTitle: 'পেশাদার মূল্যবোধ',
      viewProjects: 'প্রজেক্ট দেখুন',
      values: [
        {
          title: 'পরিষ্কার ডিজাইন',
          description: 'প্রতিটি ব্যবসার পরিচয়ের সাথে মানানসই সুসংগঠিত লেআউট ও স্পষ্ট ভিজ্যুয়াল হায়ারার্কি।',
        },
        {
          title: 'কার্যকর ফাংশনালিটি',
          description: 'প্রতিটি সেকশন, ফর্ম ও ফিচার ব্যবহারকারীর প্রয়োজন এবং ব্যবসার লক্ষ্যের সাথে সামঞ্জস্যপূর্ণ।',
        },
        {
          title: 'রেসপন্সিভ লেআউট',
          description: 'ডেস্কটপ, ল্যাপটপ, ট্যাবলেট এবং মোবাইলে সমান সাবলীল দেখানোর মতো ডিজাইন।',
        },
        {
          title: 'সাবলীল অভিজ্ঞতা',
          description: 'সহজ নেভিগেশন ও স্পষ্ট টাইপোগ্রাফি যা ভিজিটরদের তথ্য খুঁজতে সাহায্য করে।',
        },
        {
          title: 'স্বচ্ছ যোগাযোগ',
          description: 'প্রতিটি ধাপে নিয়মিত আপডেট, সরল পরামর্শ এবং দ্রুত সমন্বয়।',
        },
        {
          title: 'নির্ভরযোগ্য ডেলিভারি',
          description: 'মান ও ব্যবহারযোগ্যতায় গুরুত্ব দিয়ে গুছানোভাবে প্রজেক্ট শেষ করা।',
        },
      ],
    },
    servicesPage: {
      badge: 'সার্ভিস ও সলিউশন',
      title: 'ওয়েব ডেভেলপমেন্ট সার্ভিসসমূহ',
      subtitle:
        'প্রতিটি ওয়েবসাইটের লক্ষ্য আলাদা। আমি শীর্ষস্থানীয় CMS প্ল্যাটফর্ম, ই-কমার্স টুল এবং কাস্টম ডেভেলপমেন্টে পরিষ্কার ও নির্ভরযোগ্য সমাধান প্রদান করি।',
      includedLabel: '[ অন্তর্ভুক্ত সেবাসমূহ ]',
      discussBtn: 'এই সার্ভিস নিয়ে কথা বলুন',
      items: [
        {
          title: 'CMS ও ওয়েবসাইট ডেভেলপমেন্ট',
          shortDescription: 'আপনার কাজের ধরন ও লক্ষ্য অনুযায়ী সহজে পরিচালনাযোগ্য ওয়েবসাইট।',
          detailedDescription:
            'সব ব্যবসার জন্য একই প্ল্যাটফর্ম উপযোগী নয়। আমি আপনার কনটেন্ট চাহিদা, এডিটিং সুবিধা ও বাজেট বিবেচনা করে সেরা প্ল্যাটফর্মে সাইট তৈরি করি।',
          features: [
            'WordPress ওয়েবসাইট ডেভেলপমেন্ট',
            'Shopify ওয়েবসাইট ডেভেলপমেন্ট',
            'Webflow ওয়েবসাইট ডেভেলপমেন্ট',
            'Wix ওয়েবসাইট ডেভেলপমেন্ট',
            'Squarespace ওয়েবসাইট ডেভেলপমেন্ট',
            'Framer ওয়েবসাইট ডেভেলপমেন্ট',
          ],
        },
        {
          title: 'ই-কমার্স ডেভেলপমেন্ট',
          shortDescription: 'স্পষ্ট পণ্য উপস্থাপনা, সহজ নেভিগেশন ও কার্যকর স্টোর ম্যানেজমেন্ট।',
          detailedDescription:
            'নতুন স্টোর চালু করা থেকে পুরোনো ক্যাটালগ সাজানো পর্যন্ত সবক্ষেত্রেই সহজ ও নির্ভরযোগ্য ই-কমার্স ওয়েবসাইট তৈরি করি।',
          features: [
            'WooCommerce স্টোর ডেভেলপমেন্ট',
            'Shopify স্টোর ডেভেলপমেন্ট',
            'পণ্য ও ক্যাটাগরি সেটআপ',
            'ই-কমার্স ওয়েবসাইট কাস্টমাইজেশন',
            'স্টোর ফাংশনালিটি উন্নয়ন',
          ],
        },
        {
          title: 'কাস্টম ওয়েবসাইট ডেভেলপমেন্ট',
          shortDescription: 'নির্দিষ্ট ব্যবসায়িক মডেল ও কাস্টম চাহিদা অনুযায়ী তৈরি বিশেষ ওয়েবসাইট।',
          detailedDescription:
            'সাধারণ টেমপ্লেট যখন যথেষ্ট নয়, তখন কাস্টম ডেভেলপমেন্ট দেয় ডিজাইন সিস্টেম, গতি ও ইন্টারঅ্যাক্টিভ অভিজ্ঞতার ওপর পূর্ণ নিয়ন্ত্রণ।',
          features: [
            'বিজনেস ওয়েবসাইট',
            'কর্পোরেট ওয়েবসাইট',
            'ল্যান্ডিং পেজ',
            'পোর্টফোলিও ওয়েবসাইট',
            'ব্লগ ও নিউজ ওয়েবসাইট',
            'শিক্ষা ও LMS ওয়েবসাইট',
            'রিয়েল এস্টেট ওয়েবসাইট',
            'বুকিং ওয়েবসাইট',
            'সার্ভিসভিত্তিক ওয়েবসাইট',
          ],
        },
        {
          title: 'অতিরিক্ত সেবাসমূহ',
          shortDescription: 'ওয়েবসাইট দ্রুত, নির্ভরযোগ্য ও খুঁজে পাওয়া সহজ রাখার জন্য প্রয়োজনীয় সাপোর্ট।',
          detailedDescription:
            'নতুন সাইট তৈরির পাশাপাশি পুরোনো সাইট আধুনিক করা, টেকনিক্যাল সমস্যা সমাধান, বেসিক SEO ও থার্ড-পার্টি টুল যুক্ত করতে সহায়তা করি।',
          features: [
            'ওয়েবসাইট রিডিজাইন ও কাস্টমাইজেশন',
            'ওয়েবসাইট স্পিড অপ্টিমাইজেশন',
            'বেসিক অন-পেজ SEO',
            'ওয়েবসাইট রক্ষণাবেক্ষণ ও সাপোর্ট',
            'মাইগ্রেশন ও হোস্টিং সেটআপ',
            'বাগ ফিক্স ও সমস্যার সমাধান',
            'থার্ড-পার্টি ইন্টিগ্রেশন',
          ],
        },
      ],
    },
    contactPage: {
      directTag: '[ সরাসরি যোগাযোগ ]',
      nameLabel: 'নাম',
      emailLabel: 'ইমেইল',
      portfolioLabel: 'পোর্টফোলিও',
      socialTag: '[ সোশ্যাল প্রোফাইল ]',
      formTag: '[ প্রজেক্ট ইনকোয়ারি ফর্ম ]',
      setupReady: 'সেটআপ-রেডি',
      fullName: 'পূর্ণ নাম *',
      fullNamePlaceholder: 'আপনার নাম লিখুন',
      emailAddress: 'ইমেইল ঠিকানা *',
      subject: 'বিষয় *',
      subjectPlaceholder: 'যেমন: নতুন বিজনেস ওয়েবসাইট',
      projectType: 'প্রজেক্টের ধরন',
      projectDetails: 'প্রজেক্টের বিবরণ *',
      projectDetailsPlaceholder:
        'আপনার লক্ষ্য, পছন্দের প্ল্যাটফর্ম (থাকলে) এবং ওয়েবসাইটের প্রয়োজনীয়তা লিখুন...',
      errName: 'দয়া করে আপনার পূর্ণ নাম লিখুন।',
      errEmailReq: 'দয়া করে আপনার ইমেইল ঠিকানা লিখুন।',
      errEmailInvalid: 'দয়া করে সঠিক ইমেইল ঠিকানা লিখুন।',
      errSubject: 'দয়া করে একটি সংক্ষিপ্ত বিষয় লিখুন।',
      errDetails: 'দয়া করে অন্তত ১০ অক্ষরে প্রজেক্টের বিবরণ লিখুন।',
      validatedTag: '[ ফর্ম যাচাইকৃত — ব্যাকএন্ড এখনো যুক্ত হয়নি ]',
      validatedBody:
        'কোনো ইমেইল ব্যাকএন্ড সংযুক্ত না থাকায় বার্তাটি স্বয়ংক্রিয়ভাবে পাঠানো হয়নি। নিচের যেকোনো বাটনে ক্লিক করে সরাসরি Email বা WhatsApp-এ পাঠিয়ে দিন:',
      sendEmailBtn: 'ইমেইল অ্যাপে পাঠান',
      sendWhatsappBtn: 'WhatsApp-এ পাঠান',
      formNote:
        'নোট: এই ফর্মটি ফ্রন্টএন্ডে ভ্যালিডেট করা আছে এবং পরে Formspree, EmailJS বা কাস্টম API-র সাথে সহজেই যুক্ত করা যাবে।',
      projectTypes: [
        'WordPress ওয়েবসাইট ডেভেলপমেন্ট',
        'Shopify স্টোর ডেভেলপমেন্ট',
        'Webflow ওয়েবসাইট ডেভেলপমেন্ট',
        'Wix / Squarespace ওয়েবসাইট',
        'Framer ওয়েবসাইট ডেভেলপমেন্ট',
        'কাস্টম ওয়েবসাইট ডেভেলপমেন্ট',
        'ওয়েবসাইট রিডিজাইন ও কাস্টমাইজেশন',
        'স্পিড অপ্টিমাইজেশন / বেসিক SEO / সাপোর্ট',
        'অন্যান্য ওয়েব সলিউশন',
      ],
    },
    footerServices: {
      cms: 'CMS ও ওয়েবসাইট',
      ecommerce: 'ই-কমার্স',
      custom: 'কাস্টম সাইট',
      optimization: 'অপ্টিমাইজেশন',
    },
  },
} as unknown as Record<SupportedLang, LocalizedContent>

// Fill remaining languages with concise, accurate localized entries (falling back cleanly to English only for long detail paragraphs where needed)
const en = LOCALIZED_CONTENT.en

const extras: Partial<Record<SupportedLang, Partial<LocalizedContent>>> = {
  es: {
    marquee: ['Arquitectura Limpia', 'Diseño Responsivo', 'Flexibilidad CMS', 'Alto Rendimiento', 'Soluciones Web'],
    focusPillars: [
      { code: 'CMS', label: 'DOMINIO MULTIPLATAFORMA' },
      { code: 'UI', label: 'DISEÑO RESPONSIVO' },
      { code: 'DEV', label: 'CÓDIGO LIMPIO' },
    ],
    benefits: [
      { title: 'Soluciones Orientadas a Objetivos', description: 'Cada sitio comienza comprendiendo tus metas comerciales.' },
      { title: 'Flexibilidad de Plataformas', description: 'WordPress, Shopify, Webflow, Wix, Squarespace, Framer y código a medida.' },
      { title: 'Experiencias Responsivas', description: 'Diseño fluido en escritorio, tableta y móvil.' },
      { title: 'Diseño Limpio y Moderno', description: 'Usabilidad, coherencia visual y presentación profesional.' },
      { title: 'Atención al Rendimiento', description: 'Cuidado de la velocidad, optimización y calidad técnica.' },
      { title: 'Comunicación Clara', description: 'Comunicación transparente durante todo el proyecto.' },
      { title: 'Soporte Continuo', description: 'Asistencia con mantenimiento, mejoras y resolución de problemas.' },
    ],
    faq: [
      { question: '¿Quién es MD. Nayeem Shikder?', answer: 'Desarrollador Web y Especialista en Soluciones Web enfocado en sitios modernos, responsivos y fáciles de usar.' },
      { question: '¿Con qué plataformas trabaja?', answer: 'WordPress, Shopify, Webflow, Wix, Squarespace, Framer y desarrollo web a medida.' },
      { question: '¿Qué servicios ofrece?', answer: 'Desarrollo CMS, tiendas e-commerce, sitios personalizados, rediseño, velocidad, SEO básico y mantenimiento.' },
      { question: '¿Cómo contactar?', answer: 'Por correo en mdnayeemshikder1419@gmail.com o WhatsApp +8801630380805.' },
    ],
    footerServices: { cms: 'CMS y Web', ecommerce: 'E-commerce', custom: 'A Medida', optimization: 'Optimización' },
  },
  fr: {
    marquee: ['Architecture Propre', 'Design Responsive', 'Multi-Plateformes', 'Performance Web', 'Solutions Modernes'],
    focusPillars: [
      { code: 'CMS', label: 'EXPERTISE MULTI-PLATEFORME' },
      { code: 'UI', label: 'APPROCHE RESPONSIVE' },
      { code: 'DEV', label: 'CODE PROPRE & ÉVOLUTIF' },
    ],
    benefits: [
      { title: 'Solutions Orientées Objectifs', description: 'Chaque projet démarre par la compréhension de vos besoins.' },
      { title: 'Flexibilité des Plateformes', description: 'WordPress, Shopify, Webflow, Wix, Squarespace, Framer et sur mesure.' },
      { title: 'Expériences Responsives', description: 'Navigation fluide sur ordinateur, tablette et mobile.' },
      { title: 'Design Épuré & Moderne', description: 'Ergonomie, cohérence visuelle et présentation soignée.' },
      { title: 'Souci de Performance', description: 'Attention portée à la vitesse et à la qualité technique.' },
      { title: 'Communication Claire', description: 'Suivi transparent tout au long du développement.' },
      { title: 'Support Continu', description: 'Aide à la maintenance, aux corrections et aux évolutions.' },
    ],
    faq: [
      { question: 'Qui est MD. Nayeem Shikder ?', answer: 'Développeur Web spécialisé dans la création de sites modernes, responsives et intuitifs.' },
      { question: 'Quelles plateformes utilise-t-il ?', answer: 'WordPress, Shopify, Webflow, Wix, Squarespace, Framer et code personnalisé.' },
      { question: 'Comment le contacter ?', answer: 'Par email (mdnayeemshikder1419@gmail.com) ou WhatsApp (+8801630380805).' },
    ],
    footerServices: { cms: 'CMS & Sites', ecommerce: 'E-commerce', custom: 'Sur Mesure', optimization: 'Optimisation' },
  },
  de: {
    marquee: ['Klare Architektur', 'Responsives Design', 'Plattformvielfalt', 'Schnelle Ladezeiten', 'Moderne Weblösungen'],
    focusPillars: [
      { code: 'CMS', label: 'MULTI-PLATTFORM EXPERTISE' },
      { code: 'UI', label: 'RESPONSIVE-FIRST DESIGN' },
      { code: 'DEV', label: 'SAUBERER CODE' },
    ],
    benefits: [
      { title: 'Zielorientierte Lösungen', description: 'Jede Website beginnt mit dem Verständnis Ihrer Geschäftsziele.' },
      { title: 'Plattform-Flexibilität', description: 'WordPress, Shopify, Webflow, Wix, Squarespace, Framer & Custom Code.' },
      { title: 'Responsive Erlebnisse', description: 'Optimal bedienbar auf Desktop, Tablet und Smartphone.' },
      { title: 'Klares & Modernes Design', description: 'Fokus auf Benutzerfreundlichkeit und professionellen Auftritt.' },
      { title: 'Performance-Bewusstsein', description: 'Sorgfalt bei Ladezeit, Optimierung und technischer Qualität.' },
      { title: 'Klare Kommunikation', description: 'Transparente Abstimmung im gesamten Projektverlauf.' },
      { title: 'Laufender Support', description: 'Unterstützung bei Wartung, Fehlerbehebung und Erweiterungen.' },
    ],
    faq: [
      { question: 'Wer ist MD. Nayeem Shikder?', answer: 'Webentwickler & Web-Solutions-Spezialist für moderne, responsive Websites.' },
      { question: 'Welche Plattformen werden unterstützt?', answer: 'WordPress, Shopify, Webflow, Wix, Squarespace, Framer und individuelle Webentwicklung.' },
      { question: 'Wie kann man Kontakt aufnehmen?', answer: 'Per E-Mail (mdnayeemshikder1419@gmail.com) oder WhatsApp (+8801630380805).' },
    ],
    footerServices: { cms: 'CMS & Websites', ecommerce: 'E-Commerce', custom: 'Individuell', optimization: 'Optimierung' },
  },
  ar: {
    marquee: ['بنية نظيفة', 'تصميم متجاوب', 'مرونة المنصات', 'أداء سريع', 'حلول ويب حديثة'],
    focusPillars: [
      { code: 'CMS', label: 'خبرة متعددة المنصات' },
      { code: 'UI', label: 'تصميم متجاوب أولاً' },
      { code: 'DEV', label: 'كود نظيف وقابل للتطوير' },
    ],
    homeServices: en.homeServices.map((s, i) => ({
      ...s,
      title: [
        'تطوير CMS والمواقع',
        'تطوير المتاجر الإلكترونية',
        'تطوير المواقع المخصصة',
        'إعادة التصميم والتخصيص',
        'تحسين وصيانة المواقع',
      ][i],
      description: [
        'مواقع حديثة وسهلة الإدارة باستخدام WordPress و Shopify و Webflow و Wix و Squarespace و Framer.',
        'متاجر إلكترونية منظمة تسهل تصفح المنتجات وإتمام الطلب بسلاسة.',
        'مواقع مخصصة للأعمال والشركات والمعارض والحجوزات والعقارات والمنصات التعليمية.',
        'تحديث التصاميم القديمة وتحسين التوافق مع الهواتف وتخصيص القوالب.',
        'متابعة السرعة وتحسين SEO الأساسي وإصلاح الأخطاء والصيانة الدورية.',
      ][i],
    })),
    benefits: [
      { title: 'حلول موجهة للأهداف', description: 'يبدأ كل موقع بفهم أهداف عملك ومتطلباتك بدقة.' },
      { title: 'مرونة المنصات', description: 'WordPress و Shopify و Webflow و Wix و Squarespace و Framer والتطوير المخصص.' },
      { title: 'تجارب متجاوبة', description: 'مواقع تعمل بسلاسة على الحاسوب والأجهزة اللوحية والهواتف.' },
      { title: 'تصميم نظيف وحديث', description: 'تركيز على سهولة الاستخدام والتناسق البصري الاحترافي.' },
      { title: 'وعي بالأداء', description: 'اهتمام بسرعة الموقع والتحسين وجودة التنفيذ التقني.' },
      { title: 'تواصل واضح', description: 'تواصل شفاف ومباشر طوال مراحل التطوير.' },
      { title: 'دعم مستمر', description: 'مساعدة في الصيانة وحل المشكلات وتطوير الموقع.' },
    ],
    faq: [
      { question: 'من هو MD. Nayeem Shikder؟', answer: 'مطور ويب وأخصائي حلول ويب متخصص في بناء مواقع حديثة ومتجاوبة وسهلة الاستخدام.' },
      { question: 'ما هي المنصات التي يعمل عليها؟', answer: 'WordPress و Shopify و Webflow و Wix و Squarespace و Framer بالإضافة إلى التطوير المخصص.' },
      { question: 'ما هي الخدمات المتاحة؟', answer: 'تطوير المواقع والمتاجر الإلكترونية وإعادة التصميم وتحسين السرعة و SEO الأساسي والصيانة.' },
      { question: 'كيف يمكن التواصل لبدء مشروع؟', answer: 'عبر البريد mdnayeemshikder1419@gmail.com أو WhatsApp على الرقم +8801630380805.' },
    ],
    footerServices: { cms: 'CMS والمواقع', ecommerce: 'المتاجر', custom: 'مخصص', optimization: 'التحسين' },
  },
  hi: {
    marquee: ['साफ़ आर्किटेक्चर', 'रिस्पॉन्सिव डिज़ाइन', 'प्लेटफॉर्म लचीलापन', 'तेज़ परफॉर्मेंस', 'आधुनिक वेब समाधान'],
    focusPillars: [
      { code: 'CMS', label: 'मल्टी-प्लेटफॉर्म विशेषज्ञता' },
      { code: 'UI', label: 'रिस्पॉन्सिव डिज़ाइन' },
      { code: 'DEV', label: 'साफ़ और स्केलेबल कोड' },
    ],
    benefits: [
      { title: 'लक्ष्य-केंद्रित समाधान', description: 'हर वेबसाइट आपके बिज़नेस लक्ष्यों को समझकर बनाई जाती है।' },
      { title: 'प्लेटफॉर्म लचीलापन', description: 'WordPress, Shopify, Webflow, Wix, Squarespace, Framer और कस्टम कोडिंग।' },
      { title: 'रिस्पॉन्सिव अनुभव', description: 'डेस्कटॉप, टैबलेट और मोबाइल पर स्मूथ अनुभव।' },
      { title: 'साफ़ और आधुनिक डिज़ाइन', description: 'उपयोगिता और पेशेवर प्रस्तुति पर विशेष ध्यान।' },
      { title: 'परफॉर्मेंस जागरूकता', description: 'वेबसाइट की गति और तकनीकी गुणवत्ता पर ध्यान।' },
      { title: 'स्पष्ट संवाद', description: 'प्रोजेक्ट के हर चरण में पारदर्शी अपडेट।' },
      { title: 'निरंतर सहायता', description: 'मेंटेनेंस, सुधार और तकनीकी मदद।' },
    ],
    faq: [
      { question: 'MD. Nayeem Shikder कौन हैं?', answer: 'एक वेब डेवलपर जो आधुनिक, रिस्पॉन्सिव और यूज़र-फ्रेंडली वेबसाइट्स बनाते हैं।' },
      { question: 'किन प्लेटफॉर्म पर काम होता है?', answer: 'WordPress, Shopify, Webflow, Wix, Squarespace, Framer और कस्टम डेवलपमेंट।' },
      { question: 'संपर्क कैसे करें?', answer: 'ईमेल mdnayeemshikder1419@gmail.com या WhatsApp +8801630380805 पर।' },
    ],
    footerServices: { cms: 'CMS और वेबसाइट', ecommerce: 'ई-कॉमर्स', custom: 'कस्टम', optimization: 'ऑप्टिमाइज़ेशन' },
  },
  pt: {
    marquee: ['Arquitetura Limpa', 'Design Responsivo', 'Flexibilidade CMS', 'Alta Performance', 'Soluções Web'],
    focusPillars: [
      { code: 'CMS', label: 'MÚLTIPLAS PLATAFORMAS' },
      { code: 'UI', label: 'DESIGN RESPONSIVO' },
      { code: 'DEV', label: 'CÓDIGO LIMPO' },
    ],
    footerServices: { cms: 'CMS e Sites', ecommerce: 'E-commerce', custom: 'Sob Medida', optimization: 'Otimização' },
  },
  zh: {
    marquee: ['清晰架构', '响应式设计', '多平台灵活', '性能优先', '现代网站方案'],
    focusPillars: [
      { code: 'CMS', label: '多平台开发经验' },
      { code: 'UI', label: '响应式优先设计' },
      { code: 'DEV', label: '清晰可扩展代码' },
    ],
    footerServices: { cms: 'CMS 建站', ecommerce: '电商开发', custom: '定制开发', optimization: '性能优化' },
  },
  ja: {
    marquee: ['クリーン設計', 'レスポンシブ', '柔軟なCMS対応', '高速表示', 'モダンWeb制作'],
    focusPillars: [
      { code: 'CMS', label: 'マルチプラットフォーム対応' },
      { code: 'UI', label: 'レスポンシブ設計' },
      { code: 'DEV', label: 'クリーンなコード' },
    ],
    footerServices: { cms: 'CMS制作', ecommerce: 'EC制作', custom: 'カスタム', optimization: '最適化' },
  },
}

;(['es', 'fr', 'de', 'ar', 'hi', 'pt', 'zh', 'ja'] as SupportedLang[]).forEach((code) => {
  const ex = extras[code] || {}
  LOCALIZED_CONTENT[code] = {
    ...en,
    ...ex,
    projectsUi: { ...en.projectsUi, ...(ex.projectsUi || {}) },
    aboutPage: { ...en.aboutPage, ...(ex.aboutPage || {}) },
    servicesPage: { ...en.servicesPage, ...(ex.servicesPage || {}) },
    contactPage: { ...en.contactPage, ...(ex.contactPage || {}) },
    footerServices: { ...en.footerServices, ...(ex.footerServices || {}) },
  }
})
