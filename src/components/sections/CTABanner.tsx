import { ArrowRight, Phone } from 'lucide-react';
import { SITE_INFO } from '../../data/siteInfo';
import { Button } from '../ui/Button';
import { DentalIcon } from '../ui/DentalIcon';

export function CTABanner() {
  const whatsappBookingUrl = `${SITE_INFO.social.whatsapp}?text=${encodeURIComponent(
    'Hello Nirmal Dental Care, I would like to book a dental appointment.'
  )}`;

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="bg-gradient-to-r from-teal to-navy text-white py-12 md:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 border border-white/25 shrink-0">
            <DentalIcon name="tooth" size={30} className="text-white" />
          </span>
          <div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white leading-tight">
              Book Your Dental Appointment Today!
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-white/90">
              Take the first step towards a healthier, brighter smile.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3.5 shrink-0">
          <Button
            as="a"
            href={whatsappBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="white"
            size="lg"
            iconRight={ArrowRight}
          >
            Book Appointment
          </Button>
          <Button
            as="a"
            href={SITE_INFO.phoneHref}
            variant="outlineWhite"
            size="lg"
            iconLeft={Phone}
          >
            {SITE_INFO.phone}
          </Button>
        </div>
      </div>
    </section>
  );
}
