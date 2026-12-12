export interface Service {
  id: number;
  title: string;
  description: string;
  price_from: number;
  icon: string;
  features: string[];
}

export interface LawyerProfile {
  name: string;
  role: string;
  experience_years: number;
  photo_url: string;
  photo_secondary: string;
  quote: string;
  bio: string[];
  achievements: string[];
  principles: string[];
}

export interface ConsultFormat {
  id: number;
  title: string;
  subtitle: string;
  details: string[];
  icon: string;
}

export interface Testimonial {
  id: number;
  client_name: string;
  text: string;
  rating: number;
  case_type: string;
  avatar_url: string;
  source: string;
  source_url: string;
  date_label: string;
  reply: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  duration: string;
}

export interface GalleryItem {
  id: number;
  image_url: string;
  caption: string;
  tag: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  telegram: string;
  max: string;
  hours: string;
}

export interface ContentResponse {
  services: Service[];
  lawyer: LawyerProfile;
  formats: ConsultFormat[];
  testimonials: Testimonial[];
  faq: FAQItem[];
  stats: Stat[];
  process: ProcessStep[];
  gallery: GalleryItem[];
  contact: ContactInfo;
  company_name: string;
  tagline: string;
}

export interface LeadRequest {
  name: string;
  phone: string;
  service_id?: number | null;
  message?: string;
}

export interface LeadResponse {
  success: boolean;
  message: string;
  lead_id: number;
  email_sent: boolean;
}