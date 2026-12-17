import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn';

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  openId?: string | null;
  defaultOpenId?: string | null;
  onToggle?: (id: string) => void;
  className?: string;
}

export function Accordion({
  items,
  openId: controlledOpenId,
  defaultOpenId = null,
  onToggle,
  className,
}: AccordionProps) {
  const baseId = useId();
  const [uncontrolledOpenId, setUncontrolledOpenId] = useState<string | null>(
    defaultOpenId
  );

  const isControlled = controlledOpenId !== undefined;
  const activeId = isControlled ? controlledOpenId : uncontrolledOpenId;

  const handleToggle = (id: string) => {
    if (onToggle) {
      onToggle(id);
    }
    if (!isControlled) {
      setUncontrolledOpenId((prev) => (prev === id ? null : id));
    }
  };

  return (
    <div className={cn('space-y-3', className)}>
      {items.map((item) => {
        const isOpen = activeId === item.id;
        const buttonId = `${baseId}-btn-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className="rounded-card bg-white border border-slate-200/80 shadow-sm overflow-hidden transition-colors"
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(item.id)}
                className="w-full min-h-[52px] px-5 py-4 flex items-center justify-between gap-4 text-left font-heading font-semibold text-sm sm:text-base text-navy hover:bg-surface-light/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={cn(
                    'h-5 w-5 text-teal shrink-0 transition-transform duration-200 motion-reduce:transition-none',
                    isOpen && 'rotate-180'
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={cn(
                'grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none',
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-4 pt-0.5 text-sm text-ink-muted leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
