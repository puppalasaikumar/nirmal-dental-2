import { SERVICES } from '../../data/services';
import { DentalIcon } from '../ui/DentalIcon';
import { SafeImage } from '../ui/SafeImage';
import { SectionHeading } from '../ui/SectionHeading';

export function Services() {
  return (
    <section
      id="services"
      tabIndex={-1}
      className="bg-surface-light py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="OUR SERVICES"
          title="Wide Range of Dental Treatments"
          subtitle="From preventive care to advanced procedures, we offer complete dental solutions under one roof."
          align="center"
          className="mb-12"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-white rounded-card shadow-card hover:shadow-cardHover transition-shadow duration-200 border border-slate-100 flex items-stretch overflow-hidden"
            >
              <div className="w-28 sm:w-32 shrink-0 aspect-square sm:aspect-auto overflow-hidden bg-teal-50">
                <SafeImage
                  src={service.image}
                  alt={service.title}
                  width={320}
                  height={320}
                  loading="lazy"
                  fallbackIcon={service.icon}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300 motion-reduce:transform-none"
                />
              </div>

              <div className="p-4 sm:p-5 flex flex-col justify-center gap-1.5 min-w-0">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal mb-0.5">
                  <DentalIcon name={service.icon} size={22} />
                </div>
                <h3 className="font-heading font-semibold text-base sm:text-lg text-navy leading-snug">
                  {service.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
