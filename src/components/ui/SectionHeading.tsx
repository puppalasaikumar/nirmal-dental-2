import { cn } from '../../utils/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
  titleId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className,
  titleId,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === 'center' ? 'text-center mx-auto max-w-2xl' : 'text-left',
        className
      )}
    >
      {eyebrow && (
        <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-widest text-teal mb-2">
          {eyebrow}
        </p>
      )}
      <h2
        id={titleId}
        className="font-heading font-bold text-[28px] sm:text-3xl lg:text-[40px] leading-tight text-navy"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-ink-muted leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
