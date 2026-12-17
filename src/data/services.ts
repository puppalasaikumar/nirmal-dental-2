import type { Service, ServiceStripItem } from '../types';

export const SERVICES: Service[] = [
  {
    id: 'general-dentistry',
    title: 'General Dentistry',
    description:
      'Routine dental check-ups, digital X-rays, ultrasonic scaling, and cavity fillings for complete oral health.',
    icon: 'tooth',
    image:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    description:
      'Permanent, natural-looking titanium tooth replacements designed to restore full chewing strength and confidence.',
    icon: 'implant',
    image:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'braces-aligners',
    title: 'Braces & Aligners',
    description:
      'Modern metal, ceramic, and clear aligner orthodontics tailored to gently straighten teeth at any age.',
    icon: 'braces',
    image:
      'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'crowns-bridges',
    title: 'Crowns & Bridges',
    description:
      'Precision-crafted zirconia and ceramic restorations that protect weak teeth and close gaps seamlessly.',
    icon: 'crown',
    image:
      'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'teeth-whitening',
    title: 'Teeth Whitening',
    description:
      'Safe, enamel-friendly in-clinic whitening sessions that visibly brighten stained teeth in a single visit.',
    icon: 'whitening',
    image:
      'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'root-canal-treatment',
    title: 'Root Canal Treatment',
    description:
      'Gentle, painless single-sitting rotary endodontic care that eliminates infection and saves your natural tooth.',
    icon: 'rootcanal',
    image:
      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'mouth-cleaning',
    title: 'Mouth Cleaning',
    description:
      'Thorough ultrasonic scaling and stain polishing to remove plaque, tartar buildup, and keep your gums healthy.',
    icon: 'cleaning',
    image:
      'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'mouth-washing',
    title: 'Mouth Washing',
    description:
      'Clinical antibacterial oral rinse and breath-freshening care to soothe gums and protect against oral bacteria.',
    icon: 'mouthwash',
    image:
      'https://images.unsplash.com/photo-1559591937-abc56713163b?w=800&q=80&auto=format&fit=crop',
  },
];

export const SERVICE_STRIP_ITEMS: ServiceStripItem[] = [
  {
    id: 'strip-general',
    label: 'General Dentistry',
    icon: 'tooth',
    href: '#services',
  },
  {
    id: 'strip-implants',
    label: 'Dental Implants',
    icon: 'implant',
    href: '#services',
  },
  {
    id: 'strip-braces',
    label: 'Braces & Alignment',
    icon: 'braces',
    href: '#services',
  },
  {
    id: 'strip-crowns',
    label: 'Crowns & Bridges',
    icon: 'crown',
    href: '#services',
  },
  {
    id: 'strip-whitening',
    label: 'Teeth Whitening',
    icon: 'whitening',
    href: '#services',
  },
];
