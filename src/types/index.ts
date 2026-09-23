export type Theme = 'light' | 'dark';
export type Language = 'es' | 'en';

export interface NavLink {
  key: string;
  href: string;
}

export interface Service {
  id: string;
  slug: string;
  icon: string;
  image?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo?: string;
  bio?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  quote: string;
  rating?: number;
}

export interface GalleryImage {
  id: string;
  src: string;
  category: 'facility' | 'team' | 'treatment' | 'other';
  alt: string;
}

export interface ContactInfo {
  phone: string;
  phoneHref: string;
  whatsapp: string;
  whatsappHref: string;
  email: string;
  address: string;
  mapEmbedUrl: string;
  mapUrl: string;
  hours: { day: string; hours: string }[];
  social: {
    facebook?: string;
    instagram?: string;
    tiktok?: string;
    whatsapp?: string;
  };
}
