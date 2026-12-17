import { SITE_INFO } from '../../data/siteInfo';
import { CheckItem } from '../ui/CheckItem';
import { SafeImage } from '../ui/SafeImage';
import { SectionHeading } from '../ui/SectionHeading';
import { BeforeAfter } from './BeforeAfter';

const WHY_CHECKS = [
  'Latest & Painless Treatment Techniques',
  'Strict Sterilization & Hygiene Protocols',
  'Comfortable & Friendly Environment',
  'Affordable & Transparent Pricing',
] as const;

export function WhyChooseUs() {
  return (
    <section
      id="gallery"
      tabIndex={-1}
      className="bg-teal-50 py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Col 1: Heading & 4 checks */}
          <div className="space-y-6">
            <SectionHeading
              eyebrow="WHY CHOOSE US"
              title="Modern Dentistry with a Personal Touch"
            />
            <ul className="space-y-3.5">
              {WHY_CHECKS.map((item) => (
                <CheckItem key={item} text={item} />
              ))}
            </ul>
          </div>

          {/* Col 2: Modern dental chair / equipment */}
          <div className="rounded-2xl overflow-hidden shadow-card border-4 border-white aspect-[4/3] bg-white">
            <SafeImage
              src={SITE_INFO.images.whyChooseUs}
              alt="Modern dental operatory chair and digital equipment at Nirmal Dental Care"
              width={800}
              height={600}
              loading="lazy"
              fallbackIcon="implant"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Col 3: Before & After comparison */}
          <BeforeAfter />
        </div>
      </div>
    </section>
  );
}
