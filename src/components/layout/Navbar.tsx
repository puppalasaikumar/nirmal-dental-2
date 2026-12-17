import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Calendar, ChevronDown, Menu, X } from 'lucide-react';
import { NAV_LINKS, SECTION_IDS } from '../../data/navLinks';
import { useScrolled } from '../../hooks/useScrolled';
import { useActiveSection } from '../../hooks/useActiveSection';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';
import { ToothLogo } from '../ui/ToothLogo';

export function Navbar() {
  const isScrolled = useScrolled(10);
  const activeSection = useActiveSection(SECTION_IDS, 'home');
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Body scroll lock & Escape / Focus trap while mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }

      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          toggleBtnRef.current?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          toggleBtnRef.current?.focus();
        } else if (
          !e.shiftKey &&
          document.activeElement === toggleBtnRef.current
        ) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  // Close mobile drawer when viewport widens to desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => {
      if (mq.matches) setMobileOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 bg-white/95 backdrop-blur-sm transition-shadow duration-200 border-b border-slate-100',
        isScrolled && 'shadow-card'
      )}
    >
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-[60] rounded-btn bg-navy px-4 py-2 text-sm font-semibold text-white shadow-lg"
      >
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <a
          href="#home"
          aria-label="Nirmal Dental Care — Back to top"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
        >
          <ToothLogo variant="light" />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center">
          <ul className="primary-nav-list flex items-center gap-1 xl:gap-2">
            {NAV_LINKS.map((link) => {
              const targetId = link.href.replace('#', '');
              const isActive = activeSection === targetId;

              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-pill transition-colors duration-150',
                      isActive
                        ? 'bg-teal text-white font-semibold shadow-sm'
                        : 'text-ink hover:text-teal hover:bg-teal-50/70'
                    )}
                  >
                    <span>{link.label}</span>
                    {link.hasDropdown && (
                      <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden lg:flex items-center">
          <Button
            as="a"
            href="#contact"
            variant="teal"
            size="md"
            iconLeft={Calendar}
            iconRight={ArrowRight}
          >
            Book Appointment
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-panel"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-btn border border-slate-200 text-navy hover:bg-teal-50 transition-colors"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile slide-down panel with click-outside backdrop */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-0 top-20 z-40 bg-navy/30 backdrop-blur-[1px]"
          />
          <div
            id="mobile-nav-panel"
            ref={panelRef}
            className="lg:hidden relative z-50 border-t border-slate-100 bg-white shadow-cardHover max-h-[calc(100dvh-5rem)] overflow-y-auto"
          >
            <nav aria-label="Mobile" className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              <ul className="space-y-1">
                {NAV_LINKS.map((link) => {
                  const targetId = link.href.replace('#', '');
                  const isActive = activeSection === targetId;

                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          'flex items-center justify-between min-h-[44px] px-4 py-2.5 rounded-lg text-base font-medium transition-colors',
                          isActive
                            ? 'bg-teal text-white font-semibold'
                            : 'text-ink hover:bg-teal-50 hover:text-navy'
                        )}
                      >
                        <span>{link.label}</span>
                        {link.hasDropdown && (
                          <ChevronDown className="h-4 w-4 opacity-80" aria-hidden="true" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="pt-3 border-t border-slate-100">
                <Button
                  as="a"
                  href="#contact"
                  variant="teal"
                  size="lg"
                  iconLeft={Calendar}
                  iconRight={ArrowRight}
                  onClick={() => setMobileOpen(false)}
                  className="w-full"
                >
                  Book Appointment
                </Button>
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
