import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { NAV_LINKS } from '../../data/navLinks';
import { SERVICES } from '../../data/services';
import { SITE_INFO } from '../../data/siteInfo';
import { Button } from '../ui/Button';
import { ToothLogo } from '../ui/ToothLogo';

export function Footer() {
  return (
    <footer className="bg-navy text-white pt-16 pb-24 md:pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1: Brand */}
          <div className="space-y-4 md:col-span-2 lg:col-span-1">
            <a href="#home" aria-label="Nirmal Dental Care Home" className="inline-block">
              <ToothLogo variant="dark" size="sm" />
            </a>
            <p className="text-sm text-white/75 leading-relaxed">
              {SITE_INFO.description}
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-base text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-teal-50 hover:underline underline-offset-4 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Our Services */}
          <div>
            <h3 className="font-heading font-semibold text-base text-white mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-teal-50 hover:underline underline-offset-4 transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Us */}
          <div>
            <h3 className="font-heading font-semibold text-base text-white mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-teal shrink-0 mt-1" aria-hidden="true" />
                <span className="leading-relaxed">{SITE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-teal shrink-0" aria-hidden="true" />
                <a
                  href={SITE_INFO.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {SITE_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-teal shrink-0" aria-hidden="true" />
                <a
                  href={SITE_INFO.emailHref}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-teal shrink-0 mt-1" aria-hidden="true" />
                <span className="leading-relaxed">{SITE_INFO.hours}</span>
              </li>
            </ul>
          </div>

          {/* Col 5: Map Card */}
          <div>
            <h3 className="font-heading font-semibold text-base text-white mb-4">
              Visit Clinic
            </h3>
            <div className="bg-white/5 rounded-xl p-2.5 border border-white/10 space-y-2.5">
              {/* Styled clinic map card (works offline & avoids third-party iframe blocking) */}
              <div className="relative h-32 w-full rounded-lg overflow-hidden bg-[#103D63] border border-white/10 flex flex-col items-center justify-center p-3 text-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />
                <span className="relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-teal text-white shadow-md mb-1.5">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="relative z-10 text-xs font-semibold text-white">
                  Shastri Nagar, Nirmal
                </span>
                <span className="relative z-10 text-[11px] text-white/75">
                  Near D.S Mart, Mancherial Rd
                </span>
              </div>

              <Button
                as="a"
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="teal"
                size="sm"
                iconRight={ExternalLink}
                className="w-full"
              >
                Get Directions
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/75">
          <p>{SITE_INFO.copyright}</p>

          <div className="flex items-center gap-4">
            <a href="#contact" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <span aria-hidden="true">|</span>
            <a href="#contact" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </a>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={SITE_INFO.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nirmal Dental Care on WhatsApp"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5 hover:bg-teal text-white/85 hover:text-white transition-colors"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.76 14.08c-.24.68-1.4 1.3-1.94 1.38-.49.07-1.12.1-1.8-.11-.42-.13-.95-.31-1.63-.6-2.87-1.24-4.74-4.14-4.88-4.33-.14-.19-1.17-1.56-1.17-2.97 0-1.41.74-2.1 1-2.39.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.42-.07.65.49.24.58.81 1.99.88 2.14.07.15.12.32.02.51-.1.19-.15.32-.29.49-.14.17-.3.38-.43.51-.14.14-.29.29-.12.58.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
              </svg>
            </a>
            <a
              href={SITE_INFO.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nirmal Dental Care on Instagram"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5 hover:bg-teal text-white/85 hover:text-white transition-colors"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href={SITE_INFO.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nirmal Dental Care on Facebook"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5 hover:bg-teal text-white/85 hover:text-white transition-colors"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href={SITE_INFO.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nirmal Dental Care on YouTube"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5 hover:bg-teal text-white/85 hover:text-white transition-colors"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
