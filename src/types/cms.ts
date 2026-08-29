export type StrapiMedia = {
  url?: string;
  alternativeText?: string | null;
  width?: number;
  height?: number;
  data?: StrapiMedia | null;
};

export type Seo = {
  metaTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  shareImage?: StrapiMedia | null;
  noIndex?: boolean;
};

// export type LinkItem = { label: string; href: string; external?: boolean };
export type LinkItem = {
  label: string;
  href: string;
  external?: boolean;
  icon?: string;
};
export type NavigationMenu = LinkItem & { items?: LinkItem[] };
export type FooterGroup = { title: string; links: LinkItem[] };
export type SectionHeading = {
  eyebrow?: string;
  title: string;
  description?: string;
  linkLabel?: string;
  linkHref?: string;
};
export type Statistic = { value: string; label: string; detail?: string };
export type Feature = {
  title: string;
  description: string;
  icon: string;
  href?: string;
};
export type ClaimStep = { number: string; title: string; description: string };
export type Cta = {
  eyebrow?: string;
  title: string;
  description?: string;
  label: string;
  href: string;
};

export type SiteSettings = {
  siteName: string;
  tagline?: string;
  logo?: StrapiMedia | null;
  logoText: string;
  primaryNavigation: NavigationMenu[];
  footerGroups: FooterGroup[];
  socialLinks?: LinkItem[];
  headOfficeName?: string;
  address?: string;
  phone?: string;
  email?: string;
  businessHours?: string;
  emergencyLabel?: string;
  emergencyPhone?: string;
  copyright?: string;
  seo?: Seo;
};

export type HomePage = {
  hero: {
    eyebrow?: string;
    title: string;
    description: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel?: string;
    secondaryCtaHref?: string;
    image?: StrapiMedia | null;
    imageAlt?: string;
    trustNote?: string;
  };
  statistics?: Statistic[];
  productsHeading?: SectionHeading;
  whyHeading?: SectionHeading;
  whyFeatures?: Feature[];
  claimsHeading?: SectionHeading;
  claimsSteps?: ClaimStep[];
  testimonialsHeading?: SectionHeading;
  newsHeading?: SectionHeading;
  faqHeading?: SectionHeading;
  branchCta?: Cta;
  finalCta?: Cta;
  seo?: Seo;
};

export type Product = {
  documentId: string;
  name: string;
  slug: string;
  shortDescription: string;
  description?: string;
  category: "property" | "engineering" | "liability" | "specialty";
  icon: string;
  image?: StrapiMedia | null;
  coverageHighlights?: string[];
  featured?: boolean;
  sortOrder?: number;
  seo?: Seo;
};

export type Branch = {
  documentId: string;
  name: string;
  slug: string;
  region: "addis-ababa" | "regional";
  address: string;
  phone?: string;
  email?: string;
  managerName?: string;
  openingHours?: string;
  mapUrl?: string;
};

export type NewsArticle = {
  documentId: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: StrapiMedia | null;
  category: "news" | "announcement" | "report";
  publishedOn: string;
  seo?: Seo;
};

export type Faq = {
  documentId: string;
  question: string;
  answer: string;
  category?: string;
  sortOrder?: number;
};
export type Testimonial = {
  documentId: string;
  quote: string;
  name: string;
  role?: string;
  company?: string;
  rating?: number;
  featured?: boolean;
};
export type Download = {
  documentId: string;
  title: string;
  description?: string;
  category: string;
  document?: StrapiMedia | null;
  externalUrl?: string;
  publishedOn?: string;
};
export type Career = {
  documentId: string;
  title: string;
  slug: string;
  location: string;
  employmentType: string;
  experience?: string;
  description: string;
  requirements?: string[];
  deadline?: string;
  isOpen?: boolean;
};

export type FormField = {
  name: string;
  label: string;
  placeholder?: string;
  type: "text" | "email" | "tel" | "select" | "textarea" | "date";
  required?: boolean;
  options?: string[];
  helpText?: string;
};
export type FormConfiguration = {
  documentId: string;
  title: string;
  slug: string;
  description?: string;
  submitLabel: string;
  successMessage: string;
  privacyNote?: string;
  fields: FormField[];
};

export type ContentSection =
  | {
      __component: "content.rich-text";
      eyebrow?: string;
      heading?: string;
      body: string;
    }
  | {
      __component: "content.feature-grid";
      heading?: SectionHeading;
      features?: Feature[];
    }
  | {
      __component: "content.callout";
      title: string;
      description: string;
      label?: string;
      href?: string;
    };

export type ContentPage = {
  documentId: string;
  title: string;
  slug: string;
  summary?: string;
  heroImage?: StrapiMedia | null;
  sections?: ContentSection[];
  seo?: Seo;
};

export type LeadershipPage = {
  title: string;
  slug: string;
  subtitle: string;
  description?: string;
  image: StrapiMedia | null;
  seo?: Seo;
};

export type Partner = {
  documentId?: string;
  id?: string;
  name: string;
  websiteUrl?: string;
  logo?: StrapiMedia | null;
};
