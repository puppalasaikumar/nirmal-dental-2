import { ArrowRight, Phone } from 'lucide-react';
import { SITE_INFO } from '../../data/siteInfo';
import { Button } from '../ui/Button';
import { CheckItem } from '../ui/CheckItem';
import { SafeImage } from '../ui/SafeImage';
import { ServiceStrip } from './ServiceStrip';

const HERO_CHECKS = [
  'Experienced Dental Team',
  'Modern & Safe Technology',
  'Personalized Treatment Plans',
] as const;

export function Hero() {
  return (
    <section
      id="home"
      tabIndex={-1}
      className="relative bg-gradient-to-br from-teal-50 via-white to-surface-light pt-10 pb-0 md:pt-14"
    >
      {/* Decorative tooth outline watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        fill="none"
        className="pointer-events-none absolute -top-10 -left-16 h-72 w-72 sm:h-96 sm:w-96 text-teal opacity-[0.06]"
      >
        <path
          d="M65 25c-22 0-35 16-35 40 0 36 16 92 33 102 10 6 17-10 24-34 4-13 9-22 13-22s9 9 13 22c7 24 14 40 24 34 17-10 33-66 33-102 0-24-13-40-35-40-16 0-28 9-35 9s-19-9-35-9Z"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left column */}
          <div className="relative z-10 space-y-6">
            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-[54px] leading-[1.12] tracking-tight text-navy">
              Your Smile,{' '}
              <span className="text-teal block sm:inline">Our Priority</span>
            </h1>

            <p className="text-base sm:text-lg text-ink-muted max-w-xl leading-relaxed">
              Comprehensive, Painless &amp; Advanced Dental Care for the Whole Family
            </p>

            <ul className="space-y-3 pt-1">
              {HERO_CHECKS.map((item) => (
                <CheckItem key={item} text={item} />
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button
                as="a"
                href="#contact"
                variant="navy"
                size="lg"
                iconRight={ArrowRight}
              >
                Book Appointment
              </Button>
              <Button
                as="a"
                href={SITE_INFO.phoneHref}
                variant="outline"
                size="lg"
                iconLeft={Phone}
              >
                Call Now
              </Button>
            </div>
          </div>

          {/* Right column: Hero photo with soft floating teal backdrop */}
          <div className="relative lg:pl-4">
            <div
              aria-hidden="true"
              className="absolute -inset-3 sm:-inset-4 rounded-[2rem] bg-gradient-to-tr from-teal/20 via-teal-50 to-navy/10 blur-sm -z-0"
            />
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-cardHover border-4 border-white aspect-[4/3]">
              <SafeImage
                src={SITE_INFO.images.hero}
                alt="Smiling patient sitting comfortably in a dental chair with a friendly dentist at Nirmal Dental Care"
                width={800}
                height={600}
                loading="eager"
                fetchPriority="high"
                fallbackIcon="whitening"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Floating 5-icon Service Strip overlapping section bottom */}
      <ServiceStrip />
    </section>
  );
}
