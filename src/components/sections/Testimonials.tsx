import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../../data/testimonials';
import { cn } from '../../utils/cn';
import { SafeImage } from '../ui/SafeImage';
import { SectionHeading } from '../ui/SectionHeading';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[activeIndex] ?? TESTIMONIALS[0];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused || total <= 1) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  if (!active) return null;

  return (
    <section
      id="testimonials"
      tabIndex={-1}
      className="bg-white py-16 md:py-24"
    >
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Patient Testimonials"
        >
          {/* Header row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="TESTIMONIALS"
              title="What Our Patients Say"
            />

            <div className="flex items-center gap-3 self-start sm:self-auto">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-navy hover:bg-teal hover:border-teal hover:text-white transition-colors shadow-sm"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-navy hover:bg-teal hover:border-teal hover:text-white transition-colors shadow-sm"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Testimonial Card with touch swipe support */}
          <div
            role="group"
            aria-roledescription="slide"
            aria-label={`${activeIndex + 1} of ${total}`}
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const startX = touchStartXRef.current;
              const endX = e.changedTouches[0]?.clientX;
              touchStartXRef.current = null;
              if (startX === null || endX === undefined) return;
              const delta = startX - endX;
              if (Math.abs(delta) > 40) {
                if (delta > 0) handleNext();
                else handlePrev();
              }
            }}
            className="relative rounded-2xl bg-surface-light border border-teal/15 p-6 sm:p-10 shadow-card max-w-4xl mx-auto overflow-hidden"
          >
            <Quote
              className="hidden sm:block absolute top-8 right-8 h-12 w-12 text-teal/15"
              aria-hidden="true"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left"
              >
                <div className="h-20 w-20 rounded-full overflow-hidden border-4 border-white shadow-md shrink-0 bg-teal-50">
                  <SafeImage
                    src={active.avatar}
                    alt={active.name}
                    width={160}
                    height={160}
                    loading="lazy"
                    fallbackIcon="tooth"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="space-y-4">
                  <div
                    className="flex items-center justify-center sm:justify-start gap-1"
                    aria-label={`${active.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={cn(
                          'h-5 w-5',
                          idx < active.rating
                            ? 'fill-star text-star'
                            : 'text-slate-300'
                        )}
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <blockquote className="text-base sm:text-lg text-navy font-medium leading-relaxed">
                    &ldquo;{active.quote}&rdquo;
                  </blockquote>

                  <div>
                    <p className="font-heading font-semibold text-base text-navy">
                      {active.name}
                    </p>
                    <p className="text-sm text-ink-muted">{active.location}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Live status & Marker dots */}
          <p className="visually-hidden" role="status" aria-live="polite">
            Showing testimonial {activeIndex + 1} of {total}: {active.name}
          </p>

          <nav
            aria-label="Choose a testimonial"
            className="flex items-center justify-center gap-2 mt-6"
          >
            {TESTIMONIALS.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to testimonial ${idx + 1}: ${item.name}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  className="inline-flex h-11 min-w-[36px] items-center justify-center px-1"
                >
                  <span
                    className={cn(
                      'block h-2.5 rounded-pill transition-all duration-200',
                      isCurrent
                        ? 'w-7 bg-teal border border-navy/20'
                        : 'w-2.5 bg-slate-300 hover:bg-teal/50'
                    )}
                  />
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </section>
  );
}
