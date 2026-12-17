import { Award, HeartHandshake, ShieldCheck, Stethoscope } from 'lucide-react';
import { SITE_INFO } from '../../data/siteInfo';
import { SafeImage } from '../ui/SafeImage';
import { SectionHeading } from '../ui/SectionHeading';

const ABOUT_FEATURES = [
  {
    label: 'Experienced Dentists',
    icon: Award,
  },
  {
    label: 'Safe & Hygienic Environment',
    icon: ShieldCheck,
  },
  {
    label: 'Patient-Centric Care',
    icon: HeartHandshake,
  },
  {
    label: 'Advanced Equipment',
    icon: Stethoscope,
  },
] as const;

export function About() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="bg-white pt-24 pb-16 md:pt-28 md:pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Clinic reception image */}
          <div className="rounded-2xl overflow-hidden shadow-card border border-slate-100 aspect-[4/3]">
            <SafeImage
              src={SITE_INFO.images.about}
              alt="Clean and welcoming reception and clinical interior at Nirmal Dental Care"
              width={800}
              height={600}
              loading="lazy"
              fallbackIcon="tooth"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Right: Copy + 4 mini feature cards */}
          <div className="space-y-6">
            <SectionHeading
              eyebrow="ABOUT US"
              title="Complete Dental Care in Nirmal"
            />

            <p className="text-base text-ink-muted leading-relaxed">
              At Nirmal Dental Care, we are committed to providing high-quality,
              compassionate and affordable dental treatments using modern technology
              and a patient-first approach. From routine check-ups to advanced smile
              restorations, we ensure a comfortable and trustworthy experience for
              every patient.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-2">
              {ABOUT_FEATURES.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-card bg-surface-light border border-teal/15 p-3.5 flex flex-col items-center text-center gap-2.5"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-teal text-white shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-heading font-semibold text-xs text-navy leading-snug">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
