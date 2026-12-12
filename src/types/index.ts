export type ProjectCategory =
  | 'Production Vidéo'
  | 'Branding'
  | 'Social Media'
  | 'Photographie';

export type PortfolioFilter = 'Tous' | ProjectCategory;

export type MediaFormat = '9:16' | '16:9';

export type ServiceIconName =
  | 'Video'
  | 'Share2'
  | 'Sparkles'
  | 'Camera'
  | 'Globe'
  | 'TrendingUp';

export type SocialPlatform =
  | 'Instagram'
  | 'WhatsApp'
  | 'TikTok'
  | 'YouTube'
  | 'LinkedIn';

export type LeadNeedValue =
  | 'creation-contenu'
  | 'gestion-reseaux-sociaux'
  | 'identite-visuelle'
  | 'production-video'
  | 'autre';

export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  format: MediaFormat;
  posterUrl: string;
  posterAlt: string;
  width: number;
  height: number;
  videoUrl?: string;
  duration?: string;
  summary: string;
  brief: string;
  deliverables: string[];
  results: string;
  year: string;
  featured: boolean;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  deliverables: string[];
  iconName: ServiceIconName;
  highlight: string;
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  handle: string;
  url: string;
  isPlaceholder: boolean;
}

export interface LeadNeedOption {
  id: string;
  value: LeadNeedValue;
  label: string;
  description: string;
}

export interface LeadFormData {
  fullName: string;
  companyOrHandle: string;
  email: string;
  phone: string;
  need: LeadNeedValue;
  budgetRange: string;
  message: string;
}

export interface CtaAction {
  label: string;
  href: string;
}

export interface BrandInfo {
  name: string;
  handle: string;
  tagline: string;
  logoAlt: string;
}

export interface HeroContent {
  badge: string;
  headline: string;
  headlineAccent: string;
  subheadline: string;
  primaryCta: CtaAction;
  secondaryCta: CtaAction;
  highlights: string[];
}

export interface BrandPartner {
  id: string;
  name: string;
  logoUrl?: string;
  group?: 'local' | 'international';
  isPlaceholder: boolean;
}

export interface BrandsBannerContent {
  eyebrow: string;
  title: string;
  items: BrandPartner[];
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
  helperText: string;
}

export interface StatsSectionContent {
  eyebrow: string;
  title: string;
  description: string;
  items: StatItem[];
  ctaTitle: string;
  ctaDescription: string;
  ctaAction: CtaAction;
  secondaryAction: CtaAction;
}

export interface ServicesSectionContent {
  eyebrow: string;
  title: string;
  description: string;
  items: Service[];
}

export interface PortfolioSectionContent {
  eyebrow: string;
  title: string;
  description: string;
  filters: PortfolioFilter[];
  items: Project[];
}

export interface ProcessSectionContent {
  eyebrow: string;
  title: string;
  description: string;
  steps: ProcessStep[];
}

export interface AboutMetric {
  id: string;
  label: string;
  value: string;
}

export interface AboutValue {
  id: string;
  title: string;
  description: string;
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  lead: string;
  paragraphs: string[];
  metrics: AboutMetric[];
  values: AboutValue[];
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  helperText: string;
  isPlaceholder: boolean;
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  description: string;
  responsePromise: string;
  email: string;
  phone: string;
  location: string;
  whatsappUrl: string;
  instagramUrl: string;
  channels: ContactChannel[];
  needOptions: LeadNeedOption[];
  budgetOptions: string[];
  submitLabel: string;
  successTitle: string;
  successDescription: string;
}

export interface FooterContent {
  description: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaAction: CtaAction;
  quickLinksTitle: string;
  socialsTitle: string;
  copyright: string;
}

export interface SeoOpenGraph {
  type: 'website';
  locale: string;
  alternateLocales: string[];
  siteName: string;
  title: string;
  description: string;
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
}

export interface SeoTwitter {
  card: 'summary_large_image';
  title: string;
  description: string;
  creator: string;
  imageUrl: string;
}

export interface SchemaOrgAddress {
  '@type': 'PostalAddress';
  addressLocality?: string;
  addressCountry: string;
}

export interface SchemaOrgContactPoint {
  '@type': 'ContactPoint';
  contactType: string;
  email: string;
  telephone: string;
  availableLanguage: string[];
  areaServed: string[];
}

export interface SchemaOrgMetadata {
  '@context': 'https://schema.org';
  '@type': 'ProfessionalService';
  name: string;
  alternateName: string[];
  description: string;
  url: string;
  logo: string;
  image: string;
  sameAs: string[];
  knowsLanguage: string[];
  areaServed: string[];
  address: SchemaOrgAddress;
  contactPoint: SchemaOrgContactPoint;
  serviceType: string[];
}

export interface SeoMetadata {
  title: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  siteUrl: string;
  openGraph: SeoOpenGraph;
  twitter: SeoTwitter;
  schemaOrg: SchemaOrgMetadata;
}

export interface SiteContent {
  brand: BrandInfo;
  navigation: NavItem[];
  socialLinks: SocialLink[];
  hero: HeroContent;
  brandsBanner: BrandsBannerContent;
  stats: StatsSectionContent;
  services: ServicesSectionContent;
  portfolio: PortfolioSectionContent;
  process: ProcessSectionContent;
  about: AboutContent;
  contact: ContactContent;
  footer: FooterContent;
  seo: SeoMetadata;
}
