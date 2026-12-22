export type SupportedLang = 'en' | 'bn' | 'es' | 'fr' | 'de' | 'ar' | 'hi' | 'pt' | 'zh' | 'ja'

export const LANGUAGE_OPTIONS: Array<{ code: SupportedLang; label: string; native: string }> = [
  { code: 'en', label: 'EN', native: 'English' },
  { code: 'bn', label: 'BN', native: 'বাংলা' },
  { code: 'es', label: 'ES', native: 'Español' },
  { code: 'fr', label: 'FR', native: 'Français' },
  { code: 'de', label: 'DE', native: 'Deutsch' },
  { code: 'ar', label: 'AR', native: 'العربية' },
  { code: 'hi', label: 'HI', native: 'हिन्दी' },
  { code: 'pt', label: 'PT', native: 'Português' },
  { code: 'zh', label: 'ZH', native: '中文' },
  { code: 'ja', label: 'JA', native: '日本語' },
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
        'WordPress, Shopify, Webflow, Wix, Squarespace, Framer y desarrollo web a medida.',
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
      p1: 'Soy MD. Nayeem Shikder, Desarrollador Web especializado en crear sitios modernos, responsivos y fáciles de usar.',
      p2: 'Trabajo con WordPress, Shopify, Webflow, Wix, Squarespace, Framer y código personalizado según los objetivos de cada cliente.',
      p3: 'Priorizo diseño limpio, funcionalidad útil, adaptación móvil, comunicación clara y entregas confiables.',
      moreAbout: 'Más Sobre Mí',
      statusLabel: 'ESTADO',
      openForWork: 'DISPONIBLE',
      roleShort: 'Desarrollador Web',
    },
    services: {
      badge: 'Servicios',
      title: 'Servicios y Soluciones',
      subtitle:
        'Desarrollo y optimización web adaptados a tus objetivos comerciales—desde CMS y tiendas hasta código a medida.',
      exploreAll: 'Ver Servicios',
    },
    benefits: {
      badge: 'Ventajas',
      title: 'Por Qué Trabajar Conmigo',
      subtitle:
        'Un enfoque transparente centrado en sitios web limpios, rápidos, responsivos y alineados con tu negocio.',
    },
    testimonials: {
      badge: 'Testimonios',
      title: 'Lo Que Dicen los Clientes',
      subtitle: 'Aquí solo se publican opiniones verificadas de clientes reales.',
      awaitingTag: '[ ESPERANDO RESEÑAS VERIFICADAS ]',
      placeholderHeading: 'Los comentarios de clientes aparecerán aquí al completar proyectos.',
      placeholderNote:
        'Esta sección no contiene reseñas falsas ni nombres inventados.',
      startConvo: 'Iniciar Conversación',
    },
    faq: {
      badge: 'FAQ',
      title: 'Preguntas Frecuentes',
      subtitle: 'Respuestas claras sobre servicios, plataformas, proceso y contacto.',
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
        'Creando sitios web modernos y responsivos con WordPress, Shopify, Webflow, Wix, Squarespace, Framer y desarrollo a medida.',
      rights: 'Todos los derechos reservados.',
    },
    common: {
      viewProject: 'Ver Proyecto',
      backToProjects: 'Volver a Proyectos',
      contactTitle: 'Construyamos Algo Juntos.',
      contactDesc: '¿Tienes una idea web o necesitas un rediseño? Cuéntame tu proyecto.',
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
        'WordPress, Shopify, Webflow, Wix, Squarespace, Framer et développement sur mesure.',
      badge1: 'Consultation Gratuite',
      badge2: 'Échange Direct',
    },
    work: {
      badge: 'Projets',
      title: 'Travaux Sélectionnés',
      subtitle: '// Découvrez une sélection de sites web, d’expériences digitales et de solutions web.',
      viewAll: 'Tout Voir',
      noteLabel: 'NOTE :',
      noteText: 'Les éléments ci-dessous sont des emplacements modifiables pour vos vrais projets.',
    },
    about: {
      badge: 'Qui suis-je',
      title: 'Qui suis-je',
      p1: 'Je suis MD. Nayeem Shikder, développeur web dédié à la création de sites modernes, responsives et intuitifs.',
      p2: 'Je travaille avec WordPress, Shopify, Webflow, Wix, Squarespace, Framer et le développement sur mesure.',
      p3: 'Je privilégie un design épuré, une vraie utilité, la fluidité mobile et une communication claire.',
      moreAbout: 'En Savoir Plus',
      statusLabel: 'STATUT',
      openForWork: 'DISPONIBLE',
      roleShort: 'Développeur Web',
    },
    services: {
      badge: 'Services',
      title: 'Services & Solutions',
      subtitle: 'Développement et optimisation web adaptés à vos objectifs business.',
      exploreAll: 'Voir les Services',
    },
    benefits: {
      badge: 'Atouts',
      title: 'Pourquoi Travailler Avec Moi',
      subtitle: 'Une approche transparente pour des sites propres, rapides et responsives.',
    },
    testimonials: {
      badge: 'Avis',
      title: 'Avis Clients',
      subtitle: 'Seuls les retours vérifiés de clients réels seront publiés ici.',
      awaitingTag: '[ EN ATTENTE D’AVIS VÉRIFIÉS ]',
      placeholderHeading: 'Les retours clients s’afficheront ici au fil des projets.',
      placeholderNote: 'Aucun faux témoignage ni nom fictif n’est affiché ici.',
      startConvo: 'Discuter',
    },
    faq: {
      badge: 'FAQ',
      title: 'Questions Fréquentes',
      subtitle: 'Réponses claires sur mes services, plateformes et méthodes de travail.',
    },
    footer: {
      ctaTitle: 'Un Projet en Tête ?',
      ctaSubtitle: 'Discutons de vos idées pour trouver la bonne solution web.',
      startProject: 'Lancer un Projet',
      contactMe: 'Me Contacter',
      navHeading: 'Navigation',
      servicesHeading: 'Services',
      contactHeading: 'Contact Direct',
      blurb:
        'Sites web modernes avec WordPress, Shopify, Webflow, Wix, Squarespace, Framer et code sur mesure.',
      rights: 'Tous droits réservés.',
    },
    common: {
      viewProject: 'Voir le Projet',
      backToProjects: 'Retour aux Projets',
      contactTitle: 'Construisons Ensemble.',
      contactDesc: 'Une idée de site ou une refonte ? Parlons de votre projet.',
      sendInquiry: 'Préparer & Envoyer',
      loading: 'CHARGEMENT',
    },
  },
  de: {
    nav: {
      home: 'Start',
      about: 'Über mich',
      services: 'Leistungen',
      projects: 'Projekte',
      benefits: 'Vorteile',
      testimonials: 'Stimmen',
      contact: 'Kontakt',
      startProject: 'Projekt Starten',
    },
    hero: {
      hiIam: 'Hallo, ich bin',
      role: 'Webentwickler & Web-Solutions-Spezialist',
      headlineLine1: 'Websites, die',
      headlineLine2: 'Unternehmen wachsen lassen',
      startProject: 'Projekt Starten',
      viewMyWork: 'Projekte Ansehen',
      cardDesc:
        'WordPress, Shopify, Webflow, Wix, Squarespace, Framer & maßgeschneiderte Webentwicklung.',
      badge1: 'Kostenlose Beratung',
      badge2: 'Direkter Kontakt',
    },
    work: {
      badge: 'Projekte',
      title: 'Ausgewählte Arbeiten',
      subtitle: '// Entdecken Sie Websites, digitale Erlebnisse und Web-Lösungen.',
      viewAll: 'Alle Projekte',
      noteLabel: 'HINWEIS:',
      noteText: 'Diese Karten sind bearbeitbare Platzhalter für Ihre realen Kundenprojekte.',
    },
    about: {
      badge: 'Wer ich bin',
      title: 'Wer ich bin',
      p1: 'Ich bin MD. Nayeem Shikder, ein Webentwickler für moderne, responsive und benutzerfreundliche Websites.',
      p2: 'Ich arbeite mit WordPress, Shopify, Webflow, Wix, Squarespace, Framer und individueller Webentwicklung.',
      p3: 'Klare Gestaltung, echte Funktion, saubere Responsivität und verlässliche Lieferung stehen im Fokus.',
      moreAbout: 'Mehr Über Mich',
      statusLabel: 'STATUS',
      openForWork: 'VERFÜGBAR',
      roleShort: 'Webentwickler',
    },
    services: {
      badge: 'Leistungen',
      title: 'Leistungen & Lösungen',
      subtitle: 'Praxisnahe Webentwicklung von CMS & Shops bis hin zu individuellen Websites.',
      exploreAll: 'Alle Leistungen',
    },
    benefits: {
      badge: 'Vorteile',
      title: 'Warum Mit Mir Arbeiten',
      subtitle: 'Ein transparenter Ansatz für saubere, schnelle und responsive Websites.',
    },
    testimonials: {
      badge: 'Stimmen',
      title: 'Was Kunden Sagen',
      subtitle: 'Hier werden nur echte, verifizierte Kundenstimmen veröffentlicht.',
      awaitingTag: '[ WARTE AUF ECHTE BEWERTUNGEN ]',
      placeholderHeading: 'Kundenfeedback erscheint hier nach abgeschlossenen Projekten.',
      placeholderNote: 'Keine erfundenen Namen oder Bewertungen.',
      startConvo: 'Gespräch Starten',
    },
    faq: {
      badge: 'FAQ',
      title: 'Häufige Fragen',
      subtitle: 'Klare Antworten zu Leistungen, Plattformen und Arbeitsprozess.',
    },
    footer: {
      ctaTitle: 'Ein Projekt im Kopf?',
      ctaSubtitle: 'Lassen Sie uns über Ihre Ideen sprechen und die passende Lösung finden.',
      startProject: 'Projekt Starten',
      contactMe: 'Kontakt',
      navHeading: 'Navigation',
      servicesHeading: 'Leistungen',
      contactHeading: 'Direktkontakt',
      blurb:
        'Moderne Websites mit WordPress, Shopify, Webflow, Wix, Squarespace, Framer und Custom Code.',
      rights: 'Alle Rechte vorbehalten.',
    },
    common: {
      viewProject: 'Projekt Ansehen',
      backToProjects: 'Zurück zu Projekten',
      contactTitle: 'Lassen Sie Uns Gemeinsam Bauen.',
      contactDesc: 'Neue Website oder Redesign geplant? Ich freue mich auf Ihre Nachricht.',
      sendInquiry: 'Anfrage Vorbereiten',
      loading: 'PORTFOLIO LÄDT',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'عني',
      services: 'الخدمات',
      projects: 'المشاريع',
      benefits: 'المزايا',
      testimonials: 'آراء العملاء',
      contact: 'تواصل',
      startProject: 'ابدأ مشروعك',
    },
    hero: {
      hiIam: 'مرحباً، أنا',
      role: 'مطور ويب وأخصائي حلول الويب',
      headlineLine1: 'مواقع إلكترونية تساعد',
      headlineLine2: 'الأعمال على النمو',
      startProject: 'ابدأ مشروعك',
      viewMyWork: 'شاهد أعمالي',
      cardDesc:
        'WordPress و Shopify و Webflow و Wix و Squarespace و Framer وتطوير ويب مخصص لأهدافك.',
      badge1: 'استشارة مجانية',
      badge2: 'تواصل مباشر',
    },
    work: {
      badge: 'المشاريع',
      title: 'أعمال مختارة',
      subtitle: '// استكشف مجموعة من مشاريع المواقع والتجارب الرقمية وحلول الويب.',
      viewAll: 'عرض الكل',
      noteLabel: 'ملاحظة:',
      noteText: 'البطاقات أدناه قوالب قابلة للتعديل لاستبدالها بمشاريعك الحقيقية.',
    },
    about: {
      badge: 'من أنا',
      title: 'من أنا',
      p1: 'أنا MD. Nayeem Shikder، مطور ويب متخصص في بناء مواقع حديثة ومتجاوبة وسهلة الاستخدام.',
      p2: 'أعمل مع WordPress و Shopify و Webflow و Wix و Squarespace و Framer والتطوير المخصص.',
      p3: 'أركز على التصميم النظيف والأداء السلس والتواصل الواضح والتسليم الموثوق.',
      moreAbout: 'المزيد عني',
      statusLabel: 'الحالة',
      openForWork: 'متاح للعمل',
      roleShort: 'مطور ويب',
    },
    services: {
      badge: 'الخدمات',
      title: 'الخدمات والحلول',
      subtitle: 'تطوير وتحسين مواقع الويب بما يتناسب مع أهداف عملك.',
      exploreAll: 'استكشف الخدمات',
    },
    benefits: {
      badge: 'المزايا',
      title: 'لماذا تعمل معي',
      subtitle: 'نهج شفاف لبناء مواقع نظيفة ومتجاوبة ومتوافقة مع احتياجاتك.',
    },
    testimonials: {
      badge: 'آراء العملاء',
      title: 'ماذا يقول العملاء',
      subtitle: 'يتم نشر الآراء الحقيقية الموثقة فقط هنا.',
      awaitingTag: '[ بانتظار التقييمات الموثقة ]',
      placeholderHeading: 'ستظهر آراء العملاء هنا عند اكتمال المشاريع.',
      placeholderNote: 'لا توجد أي مراجعات وهمية أو أسماء مختلقة.',
      startConvo: 'ابدأ محادثة',
    },
    faq: {
      badge: 'أسئلة شائعة',
      title: 'الأسئلة الشائعة',
      subtitle: 'إجابات واضحة حول الخدمات والمنصات وخطوات العمل.',
    },
    footer: {
      ctaTitle: 'هل لديك فكرة مشروع؟',
      ctaSubtitle: 'دعنا نناقش أفكارك ونختار الحل الأمثل لعملك.',
      startProject: 'ابدأ مشروعك',
      contactMe: 'تواصل معي',
      navHeading: 'التنقل',
      servicesHeading: 'الخدمات',
      contactHeading: 'تواصل مباشر',
      blurb: 'بناء مواقع حديثة ومتجاوبة باستخدام WordPress و Shopify و Webflow والتطوير المخصص.',
      rights: 'جميع الحقوق محفوظة.',
    },
    common: {
      viewProject: 'عرض المشروع',
      backToProjects: 'العودة للمشاريع',
      contactTitle: 'لنبني شيئاً مميزاً معاً.',
      contactDesc: 'هل لديك فكرة موقع أو إعادة تصميم؟ يسعدني سماع تفاصيل مشروعك.',
      sendInquiry: 'إعداد وإرسال',
      loading: 'جاري التحميل',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      about: 'परिचय',
      services: 'सेवाएं',
      projects: 'प्रोजेक्ट्स',
      benefits: 'लाभ',
      testimonials: 'समीक्षाएं',
      contact: 'संपर्क',
      startProject: 'प्रोजेक्ट शुरू करें',
    },
    hero: {
      hiIam: 'नमस्ते, मैं हूँ',
      role: 'वेब डेवलपर और वेब सॉल्यूशंस विशेषज्ञ',
      headlineLine1: 'आधुनिक वेबसाइट्स जो',
      headlineLine2: 'बिज़नेस को आगे बढ़ाएं',
      startProject: 'प्रोजेक्ट शुरू करें',
      viewMyWork: 'मेरा काम देखें',
      cardDesc:
        'WordPress, Shopify, Webflow, Wix, Squarespace, Framer और कस्टम वेब डेवलपमेंट समाधान।',
      badge1: 'मुफ्त परामर्श',
      badge2: 'सीधा संवाद',
    },
    work: {
      badge: 'प्रोजेक्ट्स',
      title: 'चुने हुए कार्य',
      subtitle: '// वेबसाइट प्रोजेक्ट्स, डिजिटल अनुभव और वेब सॉल्यूशंस देखें।',
      viewAll: 'सभी प्रोजेक्ट्स देखें',
      noteLabel: 'नोट:',
      noteText: 'नीचे दिए गए कार्ड संपादन योग्य प्लेसहोल्डर हैं जिन्हें आपके वास्तविक प्रोजेक्ट्स से बदला जा सकता है।',
    },
    about: {
      badge: 'मैं कौन हूँ',
      title: 'मैं कौन हूँ',
      p1: 'मैं MD. Nayeem Shikder हूँ, एक वेब डेवलपर जो आधुनिक, रिस्पॉन्सिव और यूज़र-फ्रेंडली वेबसाइट्स बनाता है।',
      p2: 'मैं WordPress, Shopify, Webflow, Wix, Squarespace, Framer और कस्टम कोडिंग पर काम करता हूँ।',
      p3: 'साफ़ डिज़ाइन, उपयोगी फ़ंक्शनलिटी, स्पष्ट संवाद और भरोसेमंद डिलीवरी मेरी प्राथमिकता है।',
      moreAbout: 'मेरे बारे में और जानें',
      statusLabel: 'स्थिति',
      openForWork: 'काम के लिए उपलब्ध',
      roleShort: 'वेब डेवलपर',
    },
    services: {
      badge: 'सेवाएं',
      title: 'सेवाएं और समाधान',
      subtitle: 'CMS प्लेटफॉर्म और ई-कॉमर्स स्टोर से कस्टम वेबसाइट डेवलपमेंट तक।',
      exploreAll: 'सभी सेवाएं देखें',
    },
    benefits: {
      badge: 'लाभ',
      title: 'मेरे साथ काम क्यों करें',
      subtitle: 'साफ़, तेज़ और रिस्पॉन्सिव वेबसाइट्स के लिए एक पारदर्शी प्रक्रिया।',
    },
    testimonials: {
      badge: 'समीक्षाएं',
      title: 'क्लाइंट क्या कहते हैं',
      subtitle: 'यहाँ केवल वास्तविक क्लाइंट्स की सत्यापित प्रतिक्रियाएं प्रदर्शित होंगी।',
      awaitingTag: '[ सत्यापित समीक्षाओं की प्रतीक्षा ]',
      placeholderHeading: 'प्रोजेक्ट्स पूरा होने पर क्लाइंट फीडबैक यहाँ दिखाया जाएगा।',
      placeholderNote: 'यहाँ कोई नकली नाम या समीक्षा नहीं है।',
      startConvo: 'बातचीत शुरू करें',
    },
    faq: {
      badge: 'FAQ',
      title: 'सामान्य प्रश्न',
      subtitle: 'मेरी सेवाओं, प्लेटफॉर्म और प्रक्रिया से जुड़े स्पष्ट उत्तर।',
    },
    footer: {
      ctaTitle: 'कोई प्रोजेक्ट दिमाग में है?',
      ctaSubtitle: 'आइए आपके विचार पर चर्चा करें और सही वेब समाधान चुनें।',
      startProject: 'प्रोजेक्ट शुरू करें',
      contactMe: 'संपर्क करें',
      navHeading: 'नेविगेशन',
      servicesHeading: 'सेवाएं',
      contactHeading: 'सीधा संपर्क',
      blurb: 'WordPress, Shopify, Webflow, Wix, Squarespace, Framer और कस्टम वेब डेवलपमेंट।',
      rights: 'सर्वाधिकार सुरक्षित।',
    },
    common: {
      viewProject: 'प्रोजेक्ट देखें',
      backToProjects: 'सभी प्रोजेक्ट्स पर लौटें',
      contactTitle: 'आइए साथ मिलकर बनाएं।',
      contactDesc: 'नई वेबसाइट या रीडिज़ाइन चाहिए? अपने प्रोजेक्ट के बारे में बताएं।',
      sendInquiry: 'संदेश तैयार करें',
      loading: 'लोड हो रहा है',
    },
  },
  pt: {
    nav: {
      home: 'Início',
      about: 'Sobre',
      services: 'Serviços',
      projects: 'Projetos',
      benefits: 'Vantagens',
      testimonials: 'Depoimentos',
      contact: 'Contato',
      startProject: 'Iniciar Projeto',
    },
    hero: {
      hiIam: 'Olá, eu sou',
      role: 'Desenvolvedor Web e Especialista em Soluções Web',
      headlineLine1: 'Sites que ajudam',
      headlineLine2: 'negócios a crescer',
      startProject: 'Iniciar Projeto',
      viewMyWork: 'Ver Meu Trabalho',
      cardDesc:
        'WordPress, Shopify, Webflow, Wix, Squarespace, Framer e desenvolvimento web sob medida.',
      badge1: 'Consulta Gratuita',
      badge2: 'Comunicação Direta',
    },
    work: {
      badge: 'Projetos',
      title: 'Trabalhos Selecionados',
      subtitle: '// Explore uma seleção de sites, experiências digitais e soluções web.',
      viewAll: 'Ver Tudo',
      noteLabel: 'NOTA:',
      noteText: 'Os itens abaixo são modelos editáveis para os seus projetos reais.',
    },
    about: {
      badge: 'Quem Sou',
      title: 'Quem Sou',
      p1: 'Sou MD. Nayeem Shikder, desenvolvedor web focado em sites modernos, responsivos e fáceis de usar.',
      p2: 'Trabalho com WordPress, Shopify, Webflow, Wix, Squarespace, Framer e código personalizado.',
      p3: 'Valorizo design limpo, funcionalidade útil, comunicação clara e entrega confiável.',
      moreAbout: 'Mais Sobre Mim',
      statusLabel: 'STATUS',
      openForWork: 'DISPONÍVEL',
      roleShort: 'Desenvolvedor Web',
    },
    services: {
      badge: 'Serviços',
      title: 'Serviços & Soluções',
      subtitle: 'Desenvolvimento e otimização web alinhados aos seus objetivos de negócio.',
      exploreAll: 'Ver Serviços',
    },
    benefits: {
      badge: 'Vantagens',
      title: 'Por Que Trabalhar Comigo',
      subtitle: 'Uma abordagem transparente para sites rápidos, limpos e responsivos.',
    },
    testimonials: {
      badge: 'Depoimentos',
      title: 'O Que Dizem os Clientes',
      subtitle: 'Apenas avaliações verificadas de clientes reais são exibidas aqui.',
      awaitingTag: '[ AGUARDANDO AVALIAÇÕES ]',
      placeholderHeading: 'O feedback dos clientes será exibido aqui após os projetos.',
      placeholderNote: 'Sem avaliações fictícias ou nomes inventados.',
      startConvo: 'Iniciar Conversa',
    },
    faq: {
      badge: 'FAQ',
      title: 'Perguntas Frequentes',
      subtitle: 'Respostas claras sobre serviços, plataformas e processo de trabalho.',
    },
    footer: {
      ctaTitle: 'Tem um Projeto em Mente?',
      ctaSubtitle: 'Vamos conversar sobre suas ideias e encontrar a solução ideal.',
      startProject: 'Iniciar Projeto',
      contactMe: 'Fale Comigo',
      navHeading: 'Navegação',
      servicesHeading: 'Serviços',
      contactHeading: 'Contato Direto',
      blurb:
        'Sites modernos e responsivos com WordPress, Shopify, Webflow, Wix, Squarespace, Framer e código sob medida.',
      rights: 'Todos os direitos reservados.',
    },
    common: {
      viewProject: 'Ver Projeto',
      backToProjects: 'Voltar para Projetos',
      contactTitle: 'Vamos Construir Juntos.',
      contactDesc: 'Tem uma ideia de site ou redesign? Fale sobre seu projeto.',
      sendInquiry: 'Preparar e Enviar',
      loading: 'CARREGANDO PORTFÓLIO',
    },
  },
  zh: {
    nav: {
      home: '首页',
      about: '关于',
      services: '服务',
      projects: '项目',
      benefits: '优势',
      testimonials: '评价',
      contact: '联系',
      startProject: '开始项目',
    },
    hero: {
      hiIam: '你好，我是',
      role: 'Web 开发者 & 网站解决方案专家',
      headlineLine1: '助力企业持续增长的',
      headlineLine2: '现代网站体验',
      startProject: '开始项目',
      viewMyWork: '查看作品',
      cardDesc:
        'WordPress、Shopify、Webflow、Wix、Squarespace、Framer 及定制开发解决方案。',
      badge1: '免费咨询',
      badge2: '直接沟通',
    },
    work: {
      badge: '项目',
      title: '精选作品',
      subtitle: '// 探索网站项目、数字体验与网页解决方案。',
      viewAll: '查看全部',
      noteLabel: '提示：',
      noteText: '以下为可编辑的作品占位模板，方便后续替换为真实项目与截图。',
    },
    about: {
      badge: '关于我',
      title: '我是谁',
      p1: '我是 MD. Nayeem Shikder，专注于打造现代、响应式且易用的网站。',
      p2: '精通 WordPress、Shopify、Webflow、Wix、Squarespace、Framer 与定制 Web 开发。',
      p3: '我重视简洁设计、实用功能、跨设备适配、透明沟通与可靠交付。',
      moreAbout: '了解更多',
      statusLabel: '状态',
      openForWork: '可接项目',
      roleShort: 'Web 开发者',
    },
    services: {
      badge: '服务',
      title: '服务与解决方案',
      subtitle: '从 CMS 与电商网站到定制开发，围绕您的业务目标量身构建。',
      exploreAll: '浏览全部服务',
    },
    benefits: {
      badge: '优势',
      title: '为什么选择我',
      subtitle: '透明高效的工作方式，打造简洁、快速、响应式的专业网站。',
    },
    testimonials: {
      badge: '评价',
      title: '客户评价',
      subtitle: '此处仅展示真实客户的已验证反馈。',
      awaitingTag: '[ 等待真实评价 ]',
      placeholderHeading: '项目完成后，客户反馈将在此处展示。',
      placeholderNote: '本区块不包含任何虚构评价或姓名。',
      startConvo: '开始交流',
    },
    faq: {
      badge: '常见问题',
      title: '常见问题',
      subtitle: '关于服务内容、开发平台与合作流程的清晰解答。',
    },
    footer: {
      ctaTitle: '有项目想法吗？',
      ctaSubtitle: '让我们聊聊您的需求，寻找最合适的网站解决方案。',
      startProject: '开始项目',
      contactMe: '联系我',
      navHeading: '导航',
      servicesHeading: '服务',
      contactHeading: '直接联系',
      blurb: '基于 WordPress、Shopify、Webflow、Wix、Squarespace、Framer 与定制开发构建现代网站。',
      rights: '保留所有权利。',
    },
    common: {
      viewProject: '查看项目',
      backToProjects: '返回全部项目',
      contactTitle: '让我们一起打造出色作品。',
      contactDesc: '有建站想法或改版需求？欢迎随时联系沟通。',
      sendInquiry: '准备并发送',
      loading: '正在加载作品集',
    },
  },
  ja: {
    nav: {
      home: 'ホーム',
      about: '私について',
      services: 'サービス',
      projects: '制作実績',
      benefits: '強み',
      testimonials: 'お客様の声',
      contact: 'お問い合わせ',
      startProject: 'プロジェクト開始',
    },
    hero: {
      hiIam: 'こんにちは、',
      role: 'Webデベロッパー & Webソリューション専門',
      headlineLine1: 'ビジネスの成長を',
      headlineLine2: '支えるモダンWeb制作',
      startProject: 'プロジェクト開始',
      viewMyWork: '実績を見る',
      cardDesc:
        'WordPress・Shopify・Webflow・Wix・Squarespace・Framer・カスタム開発に対応。',
      badge1: '無料相談',
      badge2: '直接コミュニケーション',
    },
    work: {
      badge: '実績',
      title: 'ピックアップ実績',
      subtitle: '// モダンなWebサイト制作とデジタルソリューションのご紹介。',
      viewAll: 'すべて見る',
      noteLabel: 'メモ:',
      noteText: '以下は実際のプロジェクトや画像に差し替え可能なテンプレートです。',
    },
    about: {
      badge: 'プロフィール',
      title: '私について',
      p1: 'MD. Nayeem Shikder は、モダンでレスポンシブかつ使いやすいWebサイトを制作しています。',
      p2: 'WordPress、Shopify、Webflow、Wix、Squarespace、Framer、カスタム開発まで柔軟に対応します。',
      p3: 'クリーンなデザイン、実用性、明確なコミュニケーション、確実な納品を大切にしています。',
      moreAbout: '詳しく見る',
      statusLabel: 'ステータス',
      openForWork: '相談受付中',
      roleShort: 'Web開発者',
    },
    services: {
      badge: 'サービス',
      title: 'サービス & ソリューション',
      subtitle: 'CMSやECサイトからカスタム開発まで、目的に合わせたWeb制作をご提供。',
      exploreAll: 'サービス一覧',
    },
    benefits: {
      badge: '強み',
      title: '選ばれる理由',
      subtitle: '丁寧で透明性の高いプロセスで、高品質なレスポンシブサイトを構築します。',
    },
    testimonials: {
      badge: 'お客様の声',
      title: 'クライアント評価',
      subtitle: '実際のクライアントから頂いた信頼できる声のみを掲載します。',
      awaitingTag: '[ レビュー準備中 ]',
      placeholderHeading: 'プロジェクト完了後、お客様の声をこちらに掲載します。',
      placeholderNote: '架空のレビューや氏名は一切含まれていません。',
      startConvo: '相談してみる',
    },
    faq: {
      badge: 'FAQ',
      title: 'よくある質問',
      subtitle: 'サービス内容・対応プラットフォーム・制作フローについてのご案内。',
    },
    footer: {
      ctaTitle: 'プロジェクトをお考えですか？',
      ctaSubtitle: 'アイデアをお聞かせください。最適なWebソリューションをご提案します。',
      startProject: 'プロジェクト開始',
      contactMe: 'お問い合わせ',
      navHeading: 'ナビゲーション',
      servicesHeading: 'サービス',
      contactHeading: '直接連絡',
      blurb: 'WordPress・Shopify・Webflow・Wix・Squarespace・Framer・カスタム開発でモダンサイトを制作。',
      rights: '無断転載を禁じます。',
    },
    common: {
      viewProject: '詳細を見る',
      backToProjects: '一覧に戻る',
      contactTitle: '一緒に素晴らしいサイトを作りましょう。',
      contactDesc: '新規制作・リニューアルなど、お気軽にご相談ください。',
      sendInquiry: '問い合わせを準備',
      loading: '読み込み中',
    },
  },
}
