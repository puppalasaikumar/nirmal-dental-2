import { ArrowUp } from 'lucide-react';
import { useScrolled } from '../../hooks/useScrolled';

export function ScrollToTop() {
  const visible = useScrolled(480);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="hidden md:inline-flex fixed bottom-6 right-6 z-40 h-11 w-11 items-center justify-center rounded-full bg-navy text-white shadow-cardHover hover:bg-teal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
