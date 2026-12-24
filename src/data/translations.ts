export type SupportedLang = 'en' | 'bn' | 'es' | 'fr'

export const LANGUAGE_OPTIONS: Array<{ code: SupportedLang; label: string; native: string }> = [
  { code: 'en', label: 'EN', native: 'English' },
  { code: 'bn', label: 'BN', native: 'বাংলা' },
  { code: 'es', label: 'ES', native: 'Español' },
  { code: 'fr', label: 'FR', native: 'Français' },
]

export interface TranslationStrings {
  nav: {
    home: string
    about: string
    services: string
    projects: string
    benefits: string
    testimonials: string
    contact: string
    startProject: string
  }
  hero: {
    hiIam: string
    role: string
    headlineLine1: string
    headlineLine2: string
    startProject: string
    viewMyWork: string
    cardDesc: string
    badge1: string
    badge2: string
  }
  work: {
    badge: string
    title: string
    subtitle: string
    viewAll: string
    noteLabel: string
    noteText: string
  }
  about: {
    badge: string
    title: string
    p1: string
    p2: string
    p3: string
    moreAbout: string
    statusLabel: string
    openForWork: string
    roleShort: string
  }
  services: {
    badge: string
    title: string
    subtitle: string
    exploreAll: string
  }
  benefits: {
    badge: string
    title: string
    subtitle: string
  }
  testimonials: {
    badge: string
    title: string
    subtitle: string
    awaitingTag: string
    placeholderHeading: string
    placeholderNote: string
    startConvo: string
  }
  faq: {
    badge: string
    title: string
    subtitle: string
  }
  footer: {
    ctaTitle: string
    ctaSubtitle: string
    startProject: string
    contactMe: string
    navHeading: string
    servicesHeading: string
    contactHeading: string
    blurb: string
    rights: string
  }
  common: {
    viewProject: string
    backToProjects: string
    contactTitle: string
    contactDesc: string
    sendInquiry: string
    loading: string
  }
}

export const TRANSLATIONS: Record<SupportedLang, TranslationStrings> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      projects: 'Projects',
      benefits: 'Benefits',
      testimonials: 'Testimonials',
      contact: 'Contact',
      startProject: 'Start a Project',
    },
    hero: {
      hiIam: 'Hi, I am',
      role: 'Web Developer & Web Solutions Specialist',
      headlineLine1: 'Websites that help',
      headlineLine2: 'businesses grow',
      startProject: 'Start a Project',
      viewMyWork: 'View My Work',
      cardDesc:
        'WordPress, Shopify, Webflow, Wix, Squarespace, Framer & custom web solutions built for your goals.',
      badge1: 'Free Consultation',
      badge2: 'Direct Communication',
    },
    work: {
      badge: 'Projects',
      title: 'Selected Works',
      subtitle: '// Explore a selection of website projects, digital experiences, and web solutions.',
      viewAll: 'View All Work',
      noteLabel: 'NOTE:',
      noteText:
        'The entries below are editable portfolio placeholders designed to be replaced with your completed client projects and screenshots.',
    },
    about: {
      badge: 'Who Am I',
      title: 'Who I Am',
      p1: "I'm MD. Nayeem Shikder, a Web Developer & Web Solutions Specialist focused on building modern, responsive, and user-friendly websites.",
      p2: "I work across WordPress, Shopify, Webflow, Wix, Squarespace, Framer, and custom web development—choosing the right technology and platform based on each client's goals, content needs, and usability requirements.",
      p3: 'My priority is clean design, useful functionality, smooth responsive layouts, clear communication, and reliable project delivery.',
      moreAbout: 'More About Me',
      statusLabel: 'STATUS',
      openForWork: 'OPEN FOR WORK',
      roleShort: 'Web Developer',
    },
    services: {
      badge: 'Services',
      title: 'Services & Solutions',
      subtitle:
        'Practical website development and optimization tailored to your business goals—from CMS platforms and online stores to custom builds.',
      exploreAll: 'Explore All Services',
    },
    benefits: {
      badge: 'Benefits',
      title: 'Why Work With Me',
      subtitle:
        'A thoughtful, transparent approach focused on building websites that are clean, responsive, and aligned with your actual business requirements.',
    },
    testimonials: {
      badge: 'Testimonials',
      title: 'What Clients Say',
      subtitle: 'Only verified feedback from real client collaborations is published here.',
      awaitingTag: '[ AWAITING VERIFIED REVIEWS ]',
      placeholderHeading: 'Client feedback will be featured here as projects are completed.',
      placeholderNote:
        'This section is intentionally free of placeholder reviews or fabricated names. Genuine testimonials can be added easily once real collaborations wrap up.',
      startConvo: 'Start a Conversation',
    },
    faq: {
      badge: 'FAQ',
      title: 'Common Questions',
      subtitle:
        'Clear answers about my web development services, platforms, working process, and how to start a project.',
    },
    footer: {
      ctaTitle: 'Have a Project in Mind?',
      ctaSubtitle: "Let's discuss your ideas and find the right web solution for your business.",
      startProject: 'Start a Project',
      contactMe: 'Contact Me',
      navHeading: 'Navigation',
      servicesHeading: 'Services',
      contactHeading: 'Direct Contact',
      blurb:
        'Building modern, responsive, and user-friendly websites across WordPress, Shopify, Webflow, Wix, Squarespace, Framer, and custom web development.',
      rights: 'All rights reserved.',
    },
    common: {
      viewProject: 'View Project',
      backToProjects: 'Back to All Projects',
      contactTitle: "Let's Build Something Together.",
      contactDesc:
        "Have a website idea, need a redesign, or looking for the right web solution? I'd love to hear about your project.",
      sendInquiry: 'Prepare & Send Inquiry',
      loading: 'LOADING PORTFOLIO',
    },
  },
  bn: {
    nav: {
      home: 'হোম',
      about: 'সম্পর্কে',
      services: 'সার্ভিস',
      projects: 'প্রজেক্ট',
      benefits: 'সুবিধা',
      testimonials: 'মতামত',
      contact: 'যোগাযোগ',
      startProject: 'প্রজেক্ট শুরু করুন',
    },
    hero: {
      hiIam: 'হাই, আমি',
      role: 'ওয়েব ডেভেলপার ও ওয়েব সলিউশন স্পেশালিস্ট',
      headlineLine1: 'আধুনিক ওয়েবসাইট যা',
      headlineLine2: 'ব্যবসাকে এগিয়ে নেয়',
      startProject: 'প্রজেক্ট শুরু করুন',
      viewMyWork: 'আমার কাজ দেখুন',
      cardDesc:
        'WordPress, Shopify, Webflow, Wix, Squarespace, Framer ও কাস্টম ওয়েব সলিউশন—আপনার লক্ষ্য অনুযায়ী নির্মিত।',
      badge1: 'ফ্রি কনসাল্টেশন',
      badge2: 'সরাসরি যোগাযোগ',
    },
    work: {
      badge: 'প্রজেক্ট',
      title: 'নির্বাচিত কাজ',
      subtitle: '// আধুনিক ওয়েবসাইট, ডিজিটাল অভিজ্ঞতা এবং ওয়েব সলিউশনের একটি নির্বাচন দেখুন।',
      viewAll: 'সব কাজ দেখুন',
      noteLabel: 'নোট:',
      noteText:
        'নিচের কার্ডগুলো এডিটেবল পোর্টফোলিও প্লেসহোল্ডার—আপনার সম্পন্ন করা আসল প্রজেক্ট ও স্ক্রিনশট দিয়ে সহজেই পরিবর্তনযোগ্য।',
    },
    about: {
      badge: 'আমি কে',
      title: 'আমি কে',
      p1: 'আমি MD. Nayeem Shikder, একজন ওয়েব ডেভেলপার ও ওয়েব সলিউশন স্পেশালিস্ট—আধুনিক, রেসপন্সিভ ও ব্যবহারবান্ধব ওয়েবসাইট তৈরিতে কাজ করি।',
      p2: 'আমি WordPress, Shopify, Webflow, Wix, Squarespace, Framer এবং কাস্টম ওয়েব ডেভেলপমেন্টে কাজ করি এবং প্রতিটি ক্লায়েন্টের লক্ষ্য অনুযায়ী সেরা প্ল্যাটফর্ম নির্বাচন করি।',
      p3: 'পরিষ্কার ডিজাইন, কার্যকর ফাংশনালিটি, রেসপন্সিভ লেআউট, স্বচ্ছ যোগাযোগ ও নির্ভরযোগ্য ডেলিভারি আমার কাজের মূল অগ্রাধিকার।',
      moreAbout: 'আমার সম্পর্কে আরও',
      statusLabel: 'স্ট্যাটাস',
      openForWork: 'কাজের জন্য প্রস্তুত',
      roleShort: 'ওয়েব ডেভেলপার',
    },
    services: {
      badge: 'সার্ভিস',
      title: 'সার্ভিস ও সলিউশন',
      subtitle:
        'CMS প্ল্যাটফর্ম ও ই-কমার্স স্টোর থেকে কাস্টম ওয়েবসাইট—আপনার ব্যবসার লক্ষ্য অনুযায়ী কার্যকর ওয়েব ডেভেলপমেন্ট।',
      exploreAll: 'সব সার্ভিস দেখুন',
    },
    benefits: {
      badge: 'সুবিধা',
      title: 'কেন আমার সাথে কাজ করবেন',
      subtitle:
        'স্বচ্ছ ও পরিকল্পিত কর্মপদ্ধতি—পরিষ্কার, রেসপন্সিভ এবং আপনার ব্যবসার প্রয়োজন অনুযায়ী তৈরি ওয়েবসাইট।',
    },
    testimonials: {
      badge: 'মতামত',
      title: 'ক্লায়েন্টদের মন্তব্য',
      subtitle: 'এখানে শুধুমাত্র বাস্তব ক্লায়েন্টদের যাচাইকৃত মতামত প্রকাশ করা হবে।',
      awaitingTag: '[ যাচাইকৃত রিভিউয়ের অপেক্ষায় ]',
      placeholderHeading: 'প্রজেক্ট সম্পন্ন হওয়ার সাথে সাথে ক্লায়েন্টদের মতামত এখানে যুক্ত হবে।',
      placeholderNote:
        'এখানে কোনো ভুয়া নাম বা বানানো রিভিউ রাখা হয়নি। আসল কাজ শেষ হলে সহজেই যাচাইকৃত মতামত যোগ করা যাবে।',
      startConvo: 'কথা বলুন',
    },
    faq: {
      badge: 'প্রশ্নোত্তর',
      title: 'সাধারণ প্রশ্নাবলি',
      subtitle: 'সার্ভিস, প্ল্যাটফর্ম, কাজের প্রক্রিয়া ও প্রজেক্ট শুরুর নিয়ম সম্পর্কে পরিষ্কার উত্তর।',
    },
    footer: {
      ctaTitle: 'কোনো প্রজেক্টের আইডিয়া আছে?',
      ctaSubtitle: 'চলুন আপনার আইডিয়া নিয়ে আলোচনা করি এবং ব্যবসার জন্য সঠিক ওয়েব সলিউশন খুঁজে নিই।',
      startProject: 'প্রজেক্ট শুরু করুন',
      contactMe: 'যোগাযোগ করুন',
      navHeading: 'নেভিগেশন',
      servicesHeading: 'সার্ভিস',
      contactHeading: 'সরাসরি যোগাযোগ',
      blurb:
        'WordPress, Shopify, Webflow, Wix, Squarespace, Framer এবং কাস্টম কোডে আধুনিক, রেসপন্সিভ ও ব্যবহারবান্ধব ওয়েবসাইট তৈরি।',
      rights: 'সর্বস্বত্ব সংরক্ষিত।',
    },
    common: {
      viewProject: 'প্রজেক্ট দেখুন',
      backToProjects: 'সব প্রজেক্টে ফিরুন',
      contactTitle: 'চলুন একসাথে কিছু তৈরি করি।',
      contactDesc:
        'নতুন ওয়েবসাইট, রিডিজাইন বা সঠিক ওয়েব সলিউশন খুঁজছেন? আপনার প্রজেক্টের কথা শুনতে আমি আগ্রহী।',
      sendInquiry: 'বার্তা প্রস্তুত ও পাঠান',
      loading: 'পোর্টফোলিও লোড হচ্ছে',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      services: 'Servicios',
      projects: 'Proyectos',
      benefits: 'Ventajas',
      testimonials: 'Testimonios',
      contact: 'Contacto',
      startProject: 'Iniciar Proyecto',
    },
    hero: {
      hiIam: 'Hola, soy',
      role: 'Desarrollador Web y Especialista en Soluciones Web',
      headlineLine1: 'Sitios web que ayudan',
      headlineLine2: 'a crecer negocios',
      startProject: 'Iniciar Proyecto',
      viewMyWork: 'Ver Mi Trabajo',
      cardDesc:
        'WordPress, Shopify, Webflow, Wix, Squarespace, Framer y desarrollo web a medida para tus objetivos.',
      badge1: 'Consulta Gratis',
      badge2: 'Comunicación Directa',
    },
    work: {
      badge: 'Proyectos',
      title: 'Trabajos Destacados',
      subtitle: '// Explora una selección de sitios web, experiencias digitales y soluciones web.',
      viewAll: 'Ver Todo',
      noteLabel: 'NOTA:',
      noteText:
        'Las tarjetas siguientes son plantillas editables preparadas para tus proyectos y capturas reales.',
    },
    about: {
      badge: 'Quién Soy',
      title: 'Quién Soy',
      p1: 'Soy MD. Nayeem Shikder, Desarrollador Web y Especialista en Soluciones Web enfocado en crear sitios modernos, responsivos y fáciles de usar.',
      p2: 'Trabajo con WordPress, Shopify, Webflow, Wix, Squarespace, Framer y desarrollo web a medida, eligiendo la plataforma ideal para los objetivos de cada cliente.',
      p3: 'Priorizo diseño limpio, funcionalidad útil, adaptación móvil fluida, comunicación clara y entregas confiables.',
      moreAbout: 'Más Sobre Mí',
      statusLabel: 'ESTADO',
      openForWork: 'DISPONIBLE',
      roleShort: 'Desarrollador Web',
    },
    services: {
      badge: 'Servicios',
      title: 'Servicios y Soluciones',
      subtitle:
        'Desarrollo y optimización web adaptados a tus objetivos comerciales—desde CMS y tiendas online hasta soluciones a medida.',
      exploreAll: 'Ver Todos los Servicios',
    },
    benefits: {
      badge: 'Ventajas',
      title: 'Por Qué Trabajar Conmigo',
      subtitle:
        'Un enfoque transparente centrado en construir sitios web limpios, rápidos, responsivos y alineados con tu negocio.',
    },
    testimonials: {
      badge: 'Testimonios',
      title: 'Lo Que Dicen los Clientes',
      subtitle: 'Aquí solo se publican opiniones verificadas de colaboraciones reales.',
      awaitingTag: '[ ESPERANDO RESEÑAS VERIFICADAS ]',
      placeholderHeading: 'Los comentarios de clientes aparecerán aquí al completar proyectos.',
      placeholderNote:
        'Esta sección está libre de reseñas falsas o nombres inventados. Los testimonios reales se agregarán al finalizar cada proyecto.',
      startConvo: 'Iniciar Conversación',
    },
    faq: {
      badge: 'FAQ',
      title: 'Preguntas Frecuentes',
      subtitle:
        'Respuestas claras sobre mis servicios web, plataformas, proceso de trabajo y cómo iniciar un proyecto.',
    },
    footer: {
      ctaTitle: '¿Tienes un Proyecto en Mente?',
      ctaSubtitle: 'Hablemos de tus ideas y encontremos la mejor solución web para tu negocio.',
      startProject: 'Iniciar Proyecto',
      contactMe: 'Contáctame',
      navHeading: 'Navegación',
      servicesHeading: 'Servicios',
      contactHeading: 'Contacto Directo',
      blurb:
        'Creando sitios web modernos, responsivos y fáciles de usar con WordPress, Shopify, Webflow, Wix, Squarespace, Framer y desarrollo a medida.',
      rights: 'Todos los derechos reservados.',
    },
    common: {
      viewProject: 'Ver Proyecto',
      backToProjects: 'Volver a Proyectos',
      contactTitle: 'Construyamos Algo Juntos.',
      contactDesc:
        '¿Tienes una idea de sitio web, necesitas un rediseño o buscas la mejor solución web? Me encantará conocer tu proyecto.',
      sendInquiry: 'Preparar y Enviar',
      loading: 'CARGANDO PORTAFOLIO',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      services: 'Services',
      projects: 'Projets',
      benefits: 'Atouts',
      testimonials: 'Avis',
      contact: 'Contact',
      startProject: 'Lancer un Projet',
    },
    hero: {
      hiIam: 'Bonjour, je suis',
      role: 'Développeur Web & Spécialiste Solutions Web',
      headlineLine1: 'Des sites web qui font',
      headlineLine2: 'grandir les entreprises',
      startProject: 'Lancer un Projet',
      viewMyWork: 'Voir Mes Projets',
      cardDesc:
        'WordPress, Shopify, Webflow, Wix, Squarespace, Framer et développement sur mesure adaptés à vos objectifs.',
      badge1: 'Consultation Gratuite',
      badge2: 'Échange Direct',
    },
    work: {
      badge: 'Projets',
      title: 'Travaux Sélectionnés',
      subtitle: '// Découvrez une sélection de sites web, d’expériences digitales et de solutions web.',
      viewAll: 'Tout Voir',
      noteLabel: 'NOTE :',
      noteText:
        'Les cartes ci-dessous sont des emplacements modifiables conçus pour être remplacés par vos vrais projets et captures.',
    },
    about: {
      badge: 'Qui suis-je',
      title: 'Qui suis-je',
      p1: 'Je suis MD. Nayeem Shikder, développeur web et spécialiste en solutions web dédié à la création de sites modernes, responsives et intuitifs.',
      p2: 'Je travaille avec WordPress, Shopify, Webflow, Wix, Squarespace, Framer et le développement sur mesure en choisissant la plateforme la mieux adaptée à chaque client.',
      p3: 'Je privilégie un design épuré, des fonctionnalités utiles, une fluidité mobile, une communication claire et une livraison fiable.',
      moreAbout: 'En Savoir Plus',
      statusLabel: 'STATUT',
      openForWork: 'DISPONIBLE',
      roleShort: 'Développeur Web',
    },
    services: {
      badge: 'Services',
      title: 'Services & Solutions',
      subtitle:
        'Développement et optimisation web adaptés à vos objectifs business—des plateformes CMS et boutiques en ligne au sur-mesure.',
      exploreAll: 'Explorer les Services',
    },
    benefits: {
      badge: 'Atouts',
      title: 'Pourquoi Travailler Avec Moi',
      subtitle:
        'Une approche transparente axée sur des sites propres, rapides, responsives et alignés avec vos vrais besoins.',
    },
    testimonials: {
      badge: 'Avis',
      title: 'Avis Clients',
      subtitle: 'Seuls les retours vérifiés de collaborations réelles sont publiés ici.',
      awaitingTag: '[ EN ATTENTE D’AVIS VÉRIFIÉS ]',
      placeholderHeading: 'Les retours clients s’afficheront ici au fil des projets réalisés.',
      placeholderNote:
        'Aucun faux témoignage ni nom fictif n’est affiché ici. Les avis authentiques seront ajoutés après chaque collaboration réelle.',
      startConvo: 'Engager la Discussion',
    },
    faq: {
      badge: 'FAQ',
      title: 'Questions Fréquentes',
      subtitle:
        'Réponses claires sur mes services web, plateformes, méthode de travail et démarrage de projet.',
    },
    footer: {
      ctaTitle: 'Un Projet en Tête ?',
      ctaSubtitle: 'Discutons de vos idées pour trouver la bonne solution web pour votre entreprise.',
      startProject: 'Lancer un Projet',
      contactMe: 'Me Contacter',
      navHeading: 'Navigation',
      servicesHeading: 'Services',
      contactHeading: 'Contact Direct',
      blurb:
        'Création de sites web modernes, responsives et intuitifs avec WordPress, Shopify, Webflow, Wix, Squarespace, Framer et code sur mesure.',
      rights: 'Tous droits réservés.',
    },
    common: {
      viewProject: 'Voir le Projet',
      backToProjects: 'Retour aux Projets',
      contactTitle: 'Construisons Ensemble.',
      contactDesc:
        'Une idée de site web, une refonte ou besoin d’un conseil technique ? Je serais ravi d’en discuter.',
      sendInquiry: 'Préparer & Envoyer',
      loading: 'CHARGEMENT',
    },
  },
}
