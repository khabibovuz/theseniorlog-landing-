export type LangCode = 'ru' | 'uz' | 'en';

export interface SolutionItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  accent: 'blue' | 'green' | 'cyan';
  badgeText: string;
}

export interface ServiceItem {
  id: string;
  formKey: string;
  title: string;
  description: string;
  stack: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  initials: string;
  avatarBg: string;
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LocaleDictionary {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  nav: {
    home: string;
    services: string;
    pricing: string;
    about: string;
    contact: string;
    requestQuote: string;
    solutionsLink: string;
    networkLink: string;
    faqLink: string;
  };
  hero: {
    customersCount: string;
    customersLabel: string;
    titleLine1Start: string;
    titleLine1Gradient: string;
    titleLine2: string;
    titleLine3Start: string;
    titleLine3Gradient: string;
    subtitle: string;
    ctaSecondary: string;
    ctaPrimary: string;
    trustedIntro: string;
  };
  solutions: {
    titleStart: string;
    titleGradient: string;
    subtitle: string;
    items: SolutionItem[];
    modalClose: string;
    modalCta: string;
    modalFeaturesTitle: string;
  };
  performance: {
    titleGradient: string;
    titleEnd: string;
    stats: {
      value: number;
      suffix: string;
      description: string;
      label: string;
    }[];
  };
  services: {
    titleStart: string;
    titleGradient: string;
    subtitle: string;
    items: ServiceItem[];
    ctaButton: string;
  };
  pricing: {
    titleStart: string;
    titleGradient: string;
    subtitle: string;
    planName: string;
    spotsBadge: string;
    planDescription: string;
    price: string;
    period: string;
    subscribeBtn: string;
    bookCallBtn: string;
    features: string[];
  };
  testimonials: {
    titleStart: string;
    titleGradient: string;
    subtitle: string;
    loadMore: string;
    showLess: string;
    items: TestimonialItem[];
  };
  contact: {
    titleBrand: string;
    titleStart: string;
    titleEnd: string;
    subtitle: string;
    tabQuote: string;
    tabCall: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    callTimeLabel: string;
    callTimePlaceholder: string;
    servicesLabel: string;
    serviceOptions: { key: string; label: string }[];
    budgetLabel: string;
    budgetOptions: string[];
    projectLabel: string;
    projectPlaceholder: string;
    attachLabel: string;
    attachClick: string;
    attachOr: string;
    attachHint: string;
    agreeStart: string;
    termsLink: string;
    agreeAnd: string;
    privacyLink: string;
    submitBtn: string;
    submittingBtn: string;
    successTitle: string;
    successDesc: string;
    errorMissing: string;
    errorAgree: string;
    errorServer: string;
    trustedBy: string;
    reviewsText: string;
    followUs: string;
  };
  network: {
    titleStart: string;
    titleGradient: string;
    subtitle: string;
    partners: {
      id: string;
      name: string;
      description: string;
      accent: 'green' | 'purple';
      shortCode: string;
    }[];
  };
  faq: {
    titleStart: string;
    titleGradient: string;
    subtitle: string;
    ctaButton: string;
    items: FaqItem[];
  };
  ctaBanner: {
    titleGradient: string;
    titleWhite: string;
    subtitle: string;
    ctaButton: string;
    marqueeTop: string[];
    marqueeBottom: string[];
  };
  footer: {
    tagline: string;
    followUs: string;
    colCompany: string;
    colServices: string;
    colSupport: string;
    linksCompany: { label: string; href: string }[];
    linksServices: { label: string; href: string }[];
    linksSupport: { label: string; href: string; modal?: 'privacy' | 'terms' | 'cookies' }[];
    copyright: string;
    privacy: string;
    terms: string;
    cookies: string;
  };
  legal: {
    privacyTitle: string;
    privacyBody: string[];
    termsTitle: string;
    termsBody: string[];
    cookiesTitle: string;
    cookiesBody: string[];
  };
}
