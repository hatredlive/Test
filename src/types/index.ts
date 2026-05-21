export type ButtonVariant = 'primary' | 'secondary' | 'outline';

export interface NavItem {
  label: string;
  href: string;
}

export interface CompanyInfo {
  logoText: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroCta: string;
  trustedHeadline: string;
  trustedDescription: string;
  contactTitle: string;
  contactSubtitle: string;
}

export interface StatItem {
  id: number;
  value: string;
  label: string;
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface IndustryItem {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface PortfolioProject {
  id: number;
  title: string;
  category: string;
  status: string;
  image: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}
