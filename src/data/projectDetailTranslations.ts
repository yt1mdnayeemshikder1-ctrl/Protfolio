import type { ProjectItem } from './projects'
import type { SupportedLang } from './translations'

export interface LocalizedProjectDetail {
  title: string
  badgeLabel: string
  shortDescription: string
  metadata: ProjectItem['metadata']
  overview: string
  goals: string[]
  challenges: string[]
  contributions: string[]
  approach: string
  approachQuote: string
  keyFeatures: string[]
  outcome: string
  galleryCaptions: string[]
}

export const LOCALIZED_AUTHOR_NAME: Record<SupportedLang, string> = {
  en: 'MD. Nayeem Shikder',
  bn: 'মোঃ নাঈম শিকদার',
  es: 'MD. Nayeem Shikder',
  fr: 'MD. Nayeem Shikder',
}

export const PROJECT_DETAIL_TRANSLATIONS: Partial<
  Record<Exclude<SupportedLang, 'en'>, Record<string, LocalizedProjectDetail>>
> = {
  bn: {
    'wordpress-business-placeholder': {
      title: 'WordPress বিজনেস ওয়েবসাইট [প্লেসহোল্ডার]',
      badgeLabel: 'ওয়ার্ডপ্রেস · প্লেসহোল্ডার',
      shortDescription:
        'আসল WordPress বিজনেস বা কর্পোরেট ওয়েবসাইট প্রজেক্টের জন্য প্রস্তুত এডিটেবল পোর্টফোলিও স্লট।',
      metadata: {
        client: 'আপডেট করা হবে',
        role: 'ওয়ার্ডপ্রেস ডেভেলপার',
        year: 'টেমপ্লেট',
        stack: 'ওয়ার্ডপ্রেস, সিএমএস',
        status: 'প্লেসহোল্ডার স্লট',
      },
      overview:
        'এটি একটি আসল WordPress ওয়েবসাইট প্রজেক্টের জন্য সংরক্ষিত এডিটেবল কেস-স্টাডি টেমপ্লেট। প্রস্তুত হলে এখানে ক্লায়েন্ট, ইন্ডাস্ট্রি এবং ওয়েবসাইটের মূল উদ্দেশ্য সংক্ষেপে যুক্ত করুন।',
      goals: [
        'এই WordPress প্রজেক্টের প্রধান ব্যবসায়িক লক্ষ্য এখানে যুক্ত করুন।',
        'টার্গেট অডিয়েন্স এবং ভিজিটরদের করণীয় প্রধান কাজগুলো উল্লেখ করুন।',
        'কনটেন্ট ম্যানেজমেন্ট বা ভবিষ্যৎ স্কেলিংয়ের প্রয়োজনীয়তা লিখুন।',
      ],
      challenges: [
        'প্রজেক্ট শুরুর আগে ক্লায়েন্ট যে বাস্তব চ্যালেঞ্জগুলোর মুখোমুখি ছিলেন তা যুক্ত করুন।',
        'মাইগ্রেশন, লেআউট, রেসপন্সিভনেস বা প্লাগইন ইন্টিগ্রেশনের প্রয়োজনীয়তা উল্লেখ করুন।',
      ],
      contributions: [
        'ওয়েবসাইটের আর্কিটেকচার ও WordPress থিম সেটআপ/কাস্টমাইজেশন',
        'ডেস্কটপ, ট্যাবলেট ও মোবাইলের জন্য রেসপন্সিভ পেজ তৈরি',
        'বেসিক অন-পেজ SEO স্ট্রাকচার ও পারফরম্যান্স চেক',
        'কন্টাক্ট ফর্ম এবং প্রয়োজনীয় থার্ড-পার্টি প্লাগইন ইন্টিগ্রেশন',
      ],
      approach:
        'প্রজেক্টের চাহিদা মূল্যায়ন, সঠিক থিম বা বিল্ডার নির্বাচন, পুনঃব্যবহারযোগ্য সেকশন তৈরি এবং লঞ্চের আগে রেসপন্সিভনেস যাচাইয়ের প্রক্রিয়াটি এখানে বর্ণনা করুন।',
      approachQuote:
        'এখানে প্রজেক্টের একটি বাস্তব অভিজ্ঞতা, ডিজাইন সিদ্ধান্ত বা ডেভেলপমেন্ট নোট যুক্ত করুন।',
      keyFeatures: [
        'কাস্টম সার্ভিস পেজ (এডিটেবল স্লট)',
        'CMS ব্লগ বা নিউজ সেটআপ (এডিটেবল স্লট)',
        'রেসপন্সিভ হেডার ও নেভিগেশন (এডিটেবল স্লট)',
        'ইনকোয়ারি ফর্ম ইন্টিগ্রেশন (এডিটেবল স্লট)',
      ],
      outcome:
        'প্রজেক্ট ডেলিভারির পর বাস্তব ও যাচাইকৃত ফলাফল এখানে লিখুন — কোনো বানানো সংখ্যা ছাড়া।',
      galleryCaptions: ['হোম পেজ / ইনার পেজ স্ক্রিনশট', 'মোবাইল ভিউ / ড্যাশবোর্ড প্রিভিউ'],
    },
    'shopify-store-placeholder': {
      title: 'Shopify ই-কমার্স স্টোর [প্লেসহোল্ডার]',
      badgeLabel: 'শপিফাই · প্লেসহোল্ডার',
      shortDescription:
        'আসল Shopify অনলাইন স্টোর ও প্রোডাক্ট ক্যাটালগের জন্য প্রস্তুত এডিটেবল পোর্টফোলিও স্লট।',
      metadata: {
        client: 'আপডেট করা হবে',
        role: 'শপিফাই ডেভেলপার',
        year: 'টেমপ্লেট',
        stack: 'শপিফাই, ই-কমার্স',
        status: 'প্লেসহোল্ডার স্লট',
      },
      overview:
        'এটি একটি আসল Shopify বা ই-কমার্স স্টোর প্রজেক্টের জন্য সাজানো টেমপ্লেট। পাবলিশ করার সময় ব্র্যান্ড, প্রোডাক্ট ক্যাটাগরি ও স্টোরের লক্ষ্য যুক্ত করুন।',
      goals: [
        'স্টোরের পণ্য সাজানো ও ক্যাটালগ ব্যবস্থাপনার লক্ষ্য উল্লেখ করুন।',
        'কালেকশন পেজ থেকে চেকআউট পর্যন্ত কাস্টমার জার্নি লিখুন।',
        'শিপিং, ট্যাক্স বা পেমেন্ট গেটওয়ে চাহিদা নোট করুন।',
      ],
      challenges: [
        'স্টোরফ্রন্টের ব্যবহারযোগ্যতা বা প্রোডাক্ট স্ট্রাকচারের চ্যালেঞ্জ উল্লেখ করুন।',
        'কাস্টম থিম পরিবর্তন বা থার্ড-পার্টি অ্যাপের প্রয়োজনীয়তা লিখুন।',
      ],
      contributions: [
        'Shopify স্টোরফ্রন্ট সেটআপ ও থিম কাস্টমাইজেশন',
        'প্রোডাক্ট, কালেকশন ও নেভিগেশন আর্কিটেকচার',
        'মোবাইল-বান্ধব শপিং লেআউট ও প্রোডাক্ট পেজ ডিজাইন',
        'প্রয়োজনীয় স্টোর ফাংশনালিটি রিভিউ ও লঞ্চ চেকলিস্ট',
      ],
      approach:
        'পণ্য পরিষ্কারভাবে সাজানো, কালেকশন কনফিগারেশন, সেকশন রিফাইন এবং সব স্ক্রিনে মোবাইল ব্রাউজিং টেস্ট করার প্রক্রিয়া এখানে লিখুন।',
      approachQuote:
        'স্টোরফ্রন্টের কাঠামো কীভাবে পণ্য খোঁজা বা পরিচালনা সহজ করেছে তা লিখুন।',
      keyFeatures: [
        'সুসংগঠিত প্রোডাক্ট কালেকশন (এডিটেবল স্লট)',
        'রেসপন্সিভ প্রোডাক্ট ডিটেইল পেজ (এডিটেবল স্লট)',
        'স্টোরফ্রন্ট নেভিগেশন ও ফিল্টার (এডিটেবল স্লট)',
        'চেকআউট ও প্রয়োজনীয় অ্যাপ সেটআপ (এডিটেবল স্লট)',
      ],
      outcome: 'প্রজেক্ট শেষ হওয়ার পর আসল স্টোরফ্রন্টের সারসংক্ষেপ এখানে যুক্ত করুন।',
      galleryCaptions: ['কালেকশন বা প্রোডাক্ট পেজ স্ক্রিনশট', 'মোবাইল কার্ট ও চেকআউট প্রিভিউ'],
    },
    'webflow-brand-placeholder': {
      title: 'Webflow মার্কেটিং ওয়েবসাইট [প্লেসহোল্ডার]',
      badgeLabel: 'ওয়েবফ্লো · প্লেসহোল্ডার',
      shortDescription:
        'আসল Webflow CMS ও রেসপন্সিভ মার্কেটিং ওয়েবসাইটের জন্য প্রস্তুত এডিটেবল পোর্টফোলিও স্লট।',
      metadata: {
        client: 'আপডেট করা হবে',
        role: 'ওয়েবফ্লো ডেভেলপার',
        year: 'টেমপ্লেট',
        stack: 'ওয়েবফ্লো, সিএমএস',
        status: 'প্লেসহোল্ডার স্লট',
      },
      overview:
        'এটি একটি আসল Webflow ওয়েবসাইটের জন্য সংরক্ষিত কেস-স্টাডি টেমপ্লেট। এখানে ব্র্যান্ড, ভিজ্যুয়াল ডিজাইন ও CMS কালেকশনের বিবরণ যুক্ত করুন।',
      goals: [
        'ভিজ্যুয়াল আইডেন্টিটি ও ব্র্যান্ড স্টোরিটেলিংয়ের লক্ষ্য লিখুন।',
        'ক্লায়েন্ট টিমের প্রয়োজনীয় পেজ ও ডায়নামিক CMS কালেকশন উল্লেখ করুন।',
      ],
      challenges: [
        'রেসপন্সিভ লেআউট বা সূক্ষ্ম ইন্টারঅ্যাকশনের চাহিদা লিখুন।',
        'কনটেন্ট এডিটররা কীভাবে সহজে পেজ আপডেট করবেন তা ব্যাখ্যা করুন।',
      ],
      contributions: [
        'Webflow স্টাইল গাইড, টাইপোগ্রাফি ও পুনঃব্যবহারযোগ্য কম্পোনেন্ট',
        'CMS কালেকশন মডেলিং ও ডায়নামিক পেজ টেমপ্লেট',
        'ক্রস-ডিভাইস রেসপন্সিভনেস ও বেসিক অন-পেজ SEO সেটআপ',
      ],
      approach:
        'ক্লিন ক্লাস নেমিং, পুনঃব্যবহারযোগ্য কম্পোনেন্ট ও সব ব্রেকপয়েন্টে সামঞ্জস্যপূর্ণ স্পেসিং কীভাবে নিশ্চিত করা হয়েছে তা লিখুন।',
      approachQuote: 'Webflow সাইট তৈরি বা হস্তান্তরের একটি বাস্তব অভিজ্ঞতা এখানে লিখুন।',
      keyFeatures: [
        'রিইউজেবল কম্পোনেন্ট সিস্টেম (এডিটেবল স্লট)',
        'ডায়নামিক CMS কালেকশন (এডিটেবল স্লট)',
        'স্মুথ স্ক্রল ইন্টারঅ্যাকশন (এডিটেবল স্লট)',
        'রেসপন্সিভ ব্রেকপয়েন্ট টিউনিং (এডিটেবল স্লট)',
      ],
      outcome: 'Webflow প্রজেক্ট শেষ হলে লঞ্চ-পরবর্তী বাস্তব ফলাফল এখানে যুক্ত করুন।',
      galleryCaptions: ['ওয়েবফ্লো ল্যান্ডিং পেজ স্ক্রিনশট'],
    },
    'framer-portfolio-placeholder': {
      title: 'Framer ল্যান্ডিং পেজ [প্লেসহোল্ডার]',
      badgeLabel: 'ফ্রেমার · প্লেসহোল্ডার',
      shortDescription:
        'আসল Framer ওয়েবসাইট, ল্যান্ডিং পেজ বা পোর্টফোলিওর জন্য প্রস্তুত এডিটেবল স্লট।',
      metadata: {
        client: 'আপডেট করা হবে',
        role: 'ফ্রেমার ডেভেলপার',
        year: 'টেমপ্লেট',
        stack: 'ফ্রেমার, রেসপন্সিভ UI',
        status: 'প্লেসহোল্ডার স্লট',
      },
      overview:
        'এটি একটি আসল Framer ওয়েবসাইট বা ইন্টারঅ্যাক্টিভ ল্যান্ডিং পেজের জন্য প্রস্তুত টেমপ্লেট। এখানে প্রজেক্টের আসল স্কোপ ও ডেলিভারেবল যুক্ত করুন।',
      goals: [
        'লঞ্চের লক্ষ্য বা পোর্টফোলিও প্রেজেন্টেশনের চাহিদা লিখুন।',
        'প্রধান কল-টু-অ্যাকশন ফ্লো ও কনটেন্ট হায়ারার্কি উল্লেখ করুন।',
      ],
      challenges: [
        'লেআউটের সূক্ষ্মতা বা অ্যানিমেশন ব্যালেন্সের চাহিদা লিখুন।',
        'ডেস্কটপ, ট্যাবলেট ও মোবাইলের রেসপন্সিভ লক্ষ্য উল্লেখ করুন।',
      ],
      contributions: [
        'Framer লেআউট আর্কিটেকচার ও রেসপন্সিভ স্ট্যাক',
        'টাইপোগ্রাফি সিস্টেম ও ডার্ক/লাইট সারফেস স্টাইলিং',
        'সূক্ষ্ম হোভার ট্রানজিশন ও মোবাইল মেনু সেটআপ',
      ],
      approach:
        'পরিষ্কার ভিজ্যুয়াল হায়ারার্কি, স্পেসিং ও পরিমিত ইন্টারঅ্যাকশন একত্রে কীভাবে প্রয়োগ করা হয়েছে তা লিখুন।',
      approachQuote: 'Framer ডিজাইন-টু-পাবলিশ প্রক্রিয়ার একটি বাস্তব নোট এখানে লিখুন।',
      keyFeatures: [
        'রেসপন্সিভ মাল্টি-ব্রেকপয়েন্ট লেআউট (এডিটেবল স্লট)',
        'ইন্টারঅ্যাক্টিভ সেকশন ট্রানজিশন (এডিটেবল স্লট)',
        'SEO মেটা ও Open Graph সেটআপ (এডিটেবল স্লট)',
        'দ্রুত লঞ্চ ওয়ার্কফ্লো (এডিটেবল স্লট)',
      ],
      outcome: 'আসল Framer প্রজেক্ট যুক্ত হলে যাচাইকৃত ফলাফল এখানে লিখুন।',
      galleryCaptions: ['ফ্রেমার পেজ স্ক্রিনশট'],
    },
    'custom-web-app-placeholder': {
      title: 'কাস্টম ওয়েব সলিউশন [প্লেসহোল্ডার]',
      badgeLabel: 'কাস্টম ডেভ · প্লেসহোল্ডার',
      shortDescription:
        'কাস্টম React, TypeScript বা HTML/CSS/JS ওয়েব প্রজেক্টের জন্য প্রস্তুত এডিটেবল স্লট।',
      metadata: {
        client: 'আপডেট করা হবে',
        role: 'ওয়েব ডেভেলপার',
        year: 'টেমপ্লেট',
        stack: 'REACT, TYPESCRIPT, TAILWIND',
        status: 'প্লেসহোল্ডার স্লট',
      },
      overview:
        'আধুনিক ফ্রন্টএন্ড প্রযুক্তিতে তৈরি একটি আসল কাস্টম-কোডেড ওয়েবসাইট বা ওয়েব সলিউশনের জন্য সংরক্ষিত এডিটেবল প্লেসহোল্ডার।',
      goals: [
        'কাস্টম কোড কেন প্রয়োজন হয়েছিল সেই ফাংশনাল চাহিদাগুলো লিখুন।',
        'পারফরম্যান্স, মেইনটেনেবিলিটি ও অ্যাক্সেসিবিলিটির লক্ষ্য উল্লেখ করুন।',
      ],
      challenges: [
        'আর্কিটেকচার, রাউটিং বা UI স্টেটের বাস্তব চ্যালেঞ্জ যুক্ত করুন।',
        'API বা থার্ড-পার্টি ইন্টিগ্রেশনের প্রয়োজনীয়তা লিখুন।',
      ],
      contributions: [
        'কম্পোনেন্ট আর্কিটেকচার ও পুনঃব্যবহারযোগ্য UI ডিজাইন টোকেন',
        'ক্লায়েন্ট-সাইড রাউটিং ও রেসপন্সিভ গ্রিড লেআউট',
        'সেম্যান্টিক HTML, অ্যাক্সেসিবিলিটি ও টেকনিক্যাল SEO ভিত্তি',
      ],
      approach:
        'কোডবেস কীভাবে মডিউলার কম্পোনেন্টে সাজানো হয়েছে এবং বিভিন্ন স্ক্রিন সাইজে টেস্ট করা হয়েছে তা লিখুন।',
      approachQuote: 'এই প্রজেক্টের একটি বাস্তব ইঞ্জিনিয়ারিং সিদ্ধান্ত বা শেখার বিষয় লিখুন।',
      keyFeatures: [
        'মডিউলার কম্পোনেন্ট আর্কিটেকচার (এডিটেবল স্লট)',
        'সেম্যান্টিক HTML ও স্ট্রাকচার্ড ডেটা (এডিটেবল স্লট)',
        'ক্লিন রাউটিং ও নেভিগেশন (এডিটেবল স্লট)',
        'রেসপন্সিভ ও অ্যাক্সেসিবল UI (এডিটেবল স্লট)',
      ],
      outcome: 'আসল প্রজেক্ট পাবলিশ হলে ফলাফল ও লাইভ লিংক এখানে যুক্ত করুন।',
      galleryCaptions: ['অ্যাপ্লিকেশন UI স্ক্রিনশট'],
    },
    'wix-service-site-placeholder': {
      title: 'Wix / Squarespace সার্ভিস সাইট [প্লেসহোল্ডার]',
      badgeLabel: 'উইক্স · প্লেসহোল্ডার',
      shortDescription:
        'আসল Wix বা Squarespace সার্ভিসভিত্তিক ওয়েবসাইটের জন্য প্রস্তুত এডিটেবল পোর্টফোলিও স্লট।',
      metadata: {
        client: 'আপডেট করা হবে',
        role: 'ওয়েব সলিউশন স্পেশালিস্ট',
        year: 'টেমপ্লেট',
        stack: 'WIX / SQUARESPACE',
        status: 'প্লেসহোল্ডার স্লট',
      },
      overview:
        'ছোট ব্যবসা, কনসালটেন্ট, বুকিং বা সার্ভিস প্রোভাইডারদের জন্য সহজে এডিটযোগ্য একটি আসল Wix বা Squarespace প্রজেক্টের প্লেসহোল্ডার।',
      goals: [
        'ক্লায়েন্টের প্রকৃত লক্ষ্য ও সার্ভিস উপস্থাপনার চাহিদা লিখুন।',
        'বুকিং, ইনকোয়ারি বা যোগাযোগের ওয়ার্কফ্লো উল্লেখ করুন।',
      ],
      challenges: [
        'টেমপ্লেটের কোনো সীমাবদ্ধতা কীভাবে সমাধান করেছেন তা লিখুন।',
        'মোবাইল এডিটিং বা লেআউট সামঞ্জস্যের অগ্রাধিকার উল্লেখ করুন।',
      ],
      contributions: [
        'পেজ স্ট্রাকচার, সার্ভিস হাইলাইট ও সহজ যোগাযোগ ব্যবস্থা',
        'মোবাইল লেআউট সমন্বয় ও পাঠযোগ্যতা উন্নয়ন',
        'বেসিক অন-পেজ SEO সেটিংস ও ডোমেইন/হোস্টিং কানেকশন',
      ],
      approach:
        'ক্লায়েন্টের কাজের জন্য কেন Wix বা Squarespace উপযুক্ত ছিল এবং সাইটটি কীভাবে পরিষ্কার রাখা হয়েছে তা লিখুন।',
      approachQuote: 'কেন এই প্ল্যাটফর্মটি ক্লায়েন্টের জন্য সেরা ছিল তার একটি নোট লিখুন।',
      keyFeatures: [
        'স্পষ্ট সার্ভিস বিবরণ (এডিটেবল স্লট)',
        'সহজে সেলফ-এডিটিং সুবিধা (এডিটেবল স্লট)',
        'বুকিং বা ইনকোয়ারি ফর্ম (এডিটেবল স্লট)',
        'মোবাইল-অপ্টিমাইজড লেআউট (এডিটেবল স্লট)',
      ],
      outcome: 'আসল ওয়েবসাইট লঞ্চ করার পর যাচাইকৃত ফলাফল এখানে লিখুন।',
      galleryCaptions: ['সার্ভিস সাইট স্ক্রিনশট'],
    },
  },
  es: {
    'wordpress-business-placeholder': {
      title: 'Sitio Web Empresarial en WordPress [Plantilla]',
      badgeLabel: 'WORDPRESS · PLANTILLA',
      shortDescription:
        'Espacio editable preparado para un proyecto real de sitio empresarial o corporativo en WordPress.',
      metadata: {
        client: 'POR ACTUALIZAR',
        role: 'DESARROLLADOR WORDPRESS',
        year: 'PLANTILLA',
        stack: 'WORDPRESS, CMS',
        status: 'ESPACIO EDITABLE',
      },
      overview:
        'Plantilla de caso de estudio editable reservada para un proyecto real en WordPress. Reemplaza este texto con el cliente, sector y propósito real.',
      goals: [
        'Indica el objetivo comercial principal de este proyecto WordPress.',
        'Describe la audiencia y las acciones clave de los visitantes.',
        'Detalla los requisitos de gestión de contenido o escalabilidad.',
      ],
      challenges: [
        'Agrega los retos reales que enfrentaba el cliente antes de empezar.',
        'Menciona necesidades de migración, diseño, responsividad o plugins.',
      ],
      contributions: [
        'Arquitectura web y configuración/personalización de tema WordPress',
        'Maquetación responsiva para escritorio, tableta y móvil',
        'Estructura básica de SEO on-page y revisión de rendimiento',
        'Formularios de contacto e integraciones esenciales',
      ],
      approach:
        'Explica cómo evaluaste los requisitos, elegiste el tema o builder adecuado y verificaste la responsividad antes del lanzamiento.',
      approachQuote: 'Reemplaza esta cita con una decisión clave o aprendizaje real del proyecto.',
      keyFeatures: [
        'Páginas de servicios personalizadas (Editable)',
        'Configuración de blog/noticias CMS (Editable)',
        'Navegación y encabezado responsivo (Editable)',
        'Integración de formulario de consulta (Editable)',
      ],
      outcome: 'Reemplaza con el resultado verificado tras la entrega, sin métricas inventadas.',
      galleryCaptions: ['Captura de página de inicio', 'Vista móvil / panel CMS'],
    },
  },
  fr: {
    'wordpress-business-placeholder': {
      title: 'Site Web Entreprise WordPress [Modèle]',
      badgeLabel: 'WORDPRESS · MODÈLE',
      shortDescription:
        'Emplacement modifiable préparé pour un vrai site vitrine ou corporate sous WordPress.',
      metadata: {
        client: 'À METTRE À JOUR',
        role: 'DÉVELOPPEUR WORDPRESS',
        year: 'MODÈLE',
        stack: 'WORDPRESS, CMS',
        status: 'EMPLACEMENT EDITABLE',
      },
      overview:
        'Modèle d’étude de cas modifiable réservé à un vrai projet WordPress. Remplacez ce paragraphe par le client, le secteur et l’objectif réel.',
      goals: [
        'Indiquez l’objectif commercial principal de ce projet WordPress.',
        'Décrivez la cible et les actions clés attendues des visiteurs.',
        'Précisez les besoins de gestion de contenu ou d’évolutivité.',
      ],
      challenges: [
        'Ajoutez les défis réels rencontrés par le client avant le projet.',
        'Notez les besoins de migration, design, responsive ou plugins.',
      ],
      contributions: [
        'Architecture web et configuration/personnalisation du thème WordPress',
        'Création de pages responsives pour desktop, tablette et mobile',
        'Bases SEO on-page et vérifications de performance',
        'Formulaires de contact et intégrations essentielles',
      ],
      approach:
        'Expliquez comment vous avez choisi l’approche technique, structuré les sections réutilisables et testé le responsive avant la mise en ligne.',
      approachQuote: 'Remplacez cette citation par une décision clé ou un retour réel du projet.',
      keyFeatures: [
        'Pages de services sur mesure (Modifiable)',
        'Blog / actualités CMS (Modifiable)',
        'Navigation & en-tête responsives (Modifiable)',
        'Formulaire de contact intégré (Modifiable)',
      ],
      outcome: 'Remplacez par le résultat réel après livraison, sans chiffres inventés.',
      galleryCaptions: ['Capture page d’accueil', 'Aperçu mobile / interface CMS'],
    },
  },
}
