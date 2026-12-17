import type { DentalIconName } from '../../types';
import { cn } from '../../utils/cn';

interface DentalIconProps {
  name: DentalIconName;
  size?: number;
  className?: string;
}

export function DentalIcon({ name, size = 28, className }: DentalIconProps) {
  const sharedProps = {
    width: size,
    height: size,
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
    className: cn('shrink-0', className),
  };

  switch (name) {
    case 'tooth':
      return (
        <svg {...sharedProps}>
          <path d="M10 5C6.8 5 5 7.4 5 11c0 5.5 2.5 14 5 15.5 1.5.9 2.5-1.5 3.6-5.2.6-2 1.4-3.3 2.4-3.3s1.8 1.3 2.4 3.3c1.1 3.7 2.1 6.1 3.6 5.2 2.5-1.5 5-10 5-15.5 0-3.6-1.8-6-5-6-2.5 0-4.3 1.4-6 1.4S12.5 5 10 5Z" />
          <path d="M11 10.5c1.5.8 3.2.9 5 .3" />
        </svg>
      );

    case 'implant':
      return (
        <svg {...sharedProps}>
          <path d="M11 5.5c-2.2 0-3.5 1.6-3.5 4 0 2.8 1.2 5 2.8 5.8h11.4c1.6-.8 2.8-3 2.8-5.8 0-2.4-1.3-4-3.5-4-1.9 0-3.3 1-5 1s-3.1-1-5-1Z" />
          <path d="M12.5 15.5v10.5a1.5 1.5 0 0 0 1.5 1.5h4a1.5 1.5 0 0 0 1.5-1.5V15.5" />
          <path d="M11 19h10" />
          <path d="M11.5 22.5h9" />
          <path d="M12 26h8" />
        </svg>
      );

    case 'braces':
      return (
        <svg {...sharedProps}>
          <rect x="4.5" y="10" width="23" height="12" rx="6" />
          <line x1="4.5" y1="16" x2="27.5" y2="16" />
          <rect x="8.5" y="13.5" width="3.5" height="5" rx="0.8" fill="currentColor" stroke="none" />
          <rect x="14.25" y="13.5" width="3.5" height="5" rx="0.8" fill="currentColor" stroke="none" />
          <rect x="20" y="13.5" width="3.5" height="5" rx="0.8" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'crown':
      return (
        <svg {...sharedProps}>
          <path d="M6 12l4.5 3.5L16 8l5.5 7.5L26 12l-2 10H8L6 12Z" />
          <path d="M8 25.5h16" />
          <circle cx="16" cy="6" r="1.3" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'whitening':
      return (
        <svg {...sharedProps}>
          <path d="M10.5 7.5C7.6 7.5 6 9.6 6 12.8c0 4.6 2 11.4 4.2 12.8 1.2.8 2.1-1.2 3-4.2.5-1.6 1.2-2.6 2-2.6s1.5 1 2 2.6c.9 3 1.8 5 3 4.2 2.2-1.4 4.2-8.2 4.2-12.8 0-3.2-1.6-5.3-4.5-5.3-2.1 0-3.5 1.1-4.7 1.1s-2.6-1.1-4.7-1.1Z" />
          <path d="M25 4v4M23 6h4" />
          <path d="M5 5v3M3.5 6.5h3" />
        </svg>
      );

    case 'rootcanal':
      return (
        <svg {...sharedProps}>
          <path d="M10 5C6.8 5 5 7.4 5 11c0 5.5 2.5 14 5 15.5 1.5.9 2.5-1.5 3.6-5.2.6-2 1.4-3.3 2.4-3.3s1.8 1.3 2.4 3.3c1.1 3.7 2.1 6.1 3.6 5.2 2.5-1.5 5-10 5-15.5 0-3.6-1.8-6-5-6-2.5 0-4.3 1.4-6 1.4S12.5 5 10 5Z" />
          <path d="M12.5 11.5c0 4-1 8.5-2.3 12.5" />
          <path d="M19.5 11.5c0 4 1 8.5 2.3 12.5" />
          <circle cx="16" cy="10.5" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'cleaning':
      return (
        <svg {...sharedProps}>
          <path d="M6 22l12-12" />
          <path d="M18 10l4-4 3 3-4 4" />
          <path d="M8 20l4 4" />
          <path d="M6 22l-2 2 4 4 2-2" />
          <path d="M24 14v4M22 16h4" />
          <path d="M11 6v3M9.5 7.5h3" />
        </svg>
      );

    case 'mouthwash':
      return (
        <svg {...sharedProps}>
          <rect x="12" y="4" width="8" height="4" rx="1" />
          <path d="M13 8h6l2 4v13a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2V12l2-4Z" />
          <path d="M11 17c2-1.2 3.5-1.2 5 0s3 1.2 5 0" />
          <circle cx="24" cy="9" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="26" cy="13" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}
