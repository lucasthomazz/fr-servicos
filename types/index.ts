export interface Service {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  whatsappContext: string;
}

export type ProjectCategory =
  | "seguranca"
  | "redes"
  | "racks"
  | "portoes"
  | "iluminacao"
  | "carregadores";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  image: string;
  thumb: string;
  alt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  avatar?: string;
  initials?: string;
  isDemo?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NavItem { label: string; href: string }
export interface IconItem { title: string; icon: string }
export interface ProcessStep { number: string; title: string; description: string; icon: string }
