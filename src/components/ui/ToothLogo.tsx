import { cn } from '../../utils/cn';

interface ToothLogoProps {
  variant?: 'light' | 'dark';
  showText?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

export function ToothLogo({
  variant = 'light',
  showText = true,
  size = 'md',
  className,
}: ToothLogoProps) {
  const isDarkBg = variant === 'dark';
  const primaryStroke = isDarkBg ? '#FFFFFF' : '#0A2E4D';
  const accentStroke = isDarkBg ? '#38BDF8' : '#0F8B8D';

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <svg
        width={size === 'sm' ? 34 : 42}
        height={size === 'sm' ? 34 : 42}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Main navy tooth contour (top arch, left crown & root) */}
        <path
          d="M49 34c2.4-6.5 3.2-13.2 2.2-18C49.6 9.5 44.5 7 39 7c-4.4 0-7.7 2.2-11 2.2S21.4 7 17 7C11.5 7 6.4 9.5 4.8 16c-1.8 7.5.8 24.5 6.4 33.5 2.4 3.8 5.2 4.3 7.2 1.2 2.2-3.4 3.4-9.7 5.8-12.5"
          stroke={primaryStroke}
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner top crown crease */}
        <path
          d="M21.5 11.2c4.2 3.2 9.4 4.1 14.5 2.3"
          stroke={primaryStroke}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Teal right root curve */}
        <path
          d="M34.5 41.5c1.8 4.4 3.2 9.2 5.4 11.3 2.5 2.4 5.8 1.4 8-3.8 1.3-3.1 2.4-7.1 3-11.2"
          stroke={accentStroke}
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Signature teal flowing wave across center */}
        <path
          d="M3.5 30.5c5.8 6.8 13.8 7.2 19.6.8 5.2-5.6 10.6-5.2 15.8 0 5.4 5.4 12.6 4.4 18.8-4.3"
          stroke={accentStroke}
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showText && (
        <span className="flex flex-col leading-tight">
          <span
            className={cn(
              'font-heading font-bold tracking-tight',
              size === 'sm' ? 'text-base sm:text-lg' : 'text-lg sm:text-xl',
              isDarkBg ? 'text-white' : 'text-navy'
            )}
          >
            Nirmal Dental Care
          </span>
          <span
            className={cn(
              'text-[11px] sm:text-xs font-medium tracking-wide',
              isDarkBg ? 'text-teal-50/90' : 'text-teal'
            )}
          >
            Advanced Dentistry • Healthier Smiles
          </span>
        </span>
      )}
    </span>
  );
}
