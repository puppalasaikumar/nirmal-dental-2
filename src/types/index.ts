export type DentalIconName =
  | 'tooth'
  | 'implant'
  | 'braces'
  | 'crown'
  | 'whitening'
  | 'rootcanal'
  | 'cleaning'
  | 'mouthwash';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: DentalIconName;
  image: string;
}

export interface ServiceStripItem {
  id: string;
  label: string;
  icon: DentalIconName;
  href: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface BlogTip {
  id: string;
  title: string;
  date: string;
  image: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
  icon: 'users' | 'calendar' | 'tooth' | 'star';
}

export interface NavLink {
  label: string;
  href: string;
  hasDropdown?: boolean;
}
