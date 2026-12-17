import { Calendar, Phone } from 'lucide-react';
import { SITE_INFO } from '../../data/siteInfo';

export function MobileActionBar() {
  const whatsappBookingUrl = `${SITE_INFO.social.whatsapp}?text=${encodeURIComponent(
    'Hello Nirmal Dental Care, I would like to book a dental appointment.'
  )}`;

  return (
    <div
      role="region"
      aria-label="Quick clinic actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(10,46,77,0.08)]"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={SITE_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-btn border-2 border-navy text-navy font-semibold text-sm hover:bg-navy hover:text-white transition-colors"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={whatsappBookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-btn bg-teal text-white font-semibold text-sm hover:bg-teal-600 transition-colors shadow-sm"
        >
          <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Book Visit</span>
        </a>
      </div>
    </div>
  );
}
