import { CheckCircle2 } from 'lucide-react';
import { cn } from '../../utils/cn';

interface CheckItemProps {
  text: string;
  className?: string;
}

export function CheckItem({ text, className }: CheckItemProps) {
  return (
    <li className={cn('flex items-start gap-2.5 text-ink', className)}>
      <CheckCircle2
        className="h-5 w-5 text-teal shrink-0 mt-0.5"
        aria-hidden="true"
      />
      <span className="text-sm sm:text-base font-medium leading-snug">{text}</span>
    </li>
  );
}
