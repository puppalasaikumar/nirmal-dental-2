import { SERVICE_STRIP_ITEMS } from '../../data/services';
import { DentalIcon } from '../ui/DentalIcon';

export function ServiceStrip() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 -mb-12">
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 overflow-x-auto no-scrollbar snap-x snap-mandatory">
        <ul className="flex md:grid md:grid-cols-5 divide-x divide-slate-100 min-w-max md:min-w-0">
          {SERVICE_STRIP_ITEMS.map((item) => (
            <li key={item.id} className="snap-start flex-shrink-0 md:flex-shrink">
              <a
                href={item.href}
                className="group flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3 px-5 sm:px-6 py-4 sm:py-5 min-w-[148px] sm:min-w-[168px] md:min-w-0 text-center sm:text-left hover:bg-teal-50/50 transition-colors"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal group-hover:bg-teal group-hover:text-white transition-colors shrink-0">
                  <DentalIcon name={item.icon} size={24} />
                </span>
                <span className="font-heading font-semibold text-xs sm:text-sm text-navy group-hover:text-teal transition-colors leading-snug">
                  {item.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="md:hidden mt-2 text-center text-[11px] font-medium text-ink-muted">
        Swipe sideways to explore services &rarr;
      </p>
    </div>
  );
}
