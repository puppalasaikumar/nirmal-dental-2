import { ArrowRight, Calendar } from 'lucide-react';
import { BLOG_TIPS } from '../../data/blogTips';
import { FAQS } from '../../data/faqs';
import { Accordion } from '../ui/Accordion';
import { SafeImage } from '../ui/SafeImage';

export function HealthTipsAndFAQ() {
  return (
    <section
      id="blog"
      tabIndex={-1}
      className="bg-surface-light py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7 cols: Dental Health Tips */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-widest text-teal mb-1">
                  ORAL CARE GUIDE
                </p>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-navy">
                  Dental Health Tips
                </h2>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:text-navy transition-colors shrink-0 py-2"
              >
                <span>View All</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {BLOG_TIPS.map((tip) => (
                <article
                  key={tip.id}
                  className="group bg-white rounded-card shadow-card hover:shadow-cardHover transition-shadow duration-200 border border-slate-100 overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-teal-50">
                    <SafeImage
                      src={tip.image}
                      alt={tip.title}
                      width={640}
                      height={400}
                      loading="lazy"
                      fallbackIcon="tooth"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300 motion-reduce:transform-none"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <h3 className="font-heading font-semibold text-sm sm:text-base text-navy leading-snug group-hover:text-teal transition-colors">
                      <a href={tip.href} className="focus-visible:outline-none">
                        {tip.title}
                      </a>
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-ink-muted">
                      <Calendar className="h-3.5 w-3.5 text-teal shrink-0" aria-hidden="true" />
                      <time dateTime={tip.date}>{tip.date}</time>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right 5 cols: FAQ Accordion */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-widest text-teal mb-1">
                HAVE QUESTIONS?
              </p>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-navy">
                Frequently Asked Questions
              </h2>
            </div>

            <Accordion items={FAQS} defaultOpenId={FAQS[0]?.id ?? null} />
          </div>
        </div>
      </div>
    </section>
  );
}
