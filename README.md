# Nirmal Dental Care

A responsive, accessible (WCAG AA), SEO-optimized dental clinic website for **Nirmal Dental Care** (*Advanced Dentistry • Healthier Smiles*) in Nirmal, Telangana, India.

## Tech Stack

- **Framework**: React 19 + TypeScript (strict mode) + Vite
- **Styling**: Tailwind CSS v3 + custom clinic design tokens
- **Icons**: `lucide-react` + custom inline dental SVGs (`DentalIcon`, `ToothLogo`)
- **Motion**: `framer-motion` (respecting `prefers-reduced-motion`)
- **Fonts**: Google Fonts (`Poppins` for headings, `Inter` for body)

## Getting Started

```bash
npm install
npm run dev
```

### Production Build & Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run preview
```

## Replacing Placeholder Media & Clinic Details

1. **Photos (`src/data/siteInfo.ts`, `src/data/services.ts`, `src/data/testimonials.ts`, `src/data/blogTips.ts`)**:
   - Currently configured with curated Unsplash dental photography (`w=800&q=80&auto=format&fit=crop`) and graceful SVG fallbacks (`SafeImage`).
   - Replace these URLs with real clinic photos stored under `public/images/` (e.g., `/images/hero-clinic.webp`, `/images/before-smile.webp`, `/images/after-smile.webp`).
2. **Before / After Gallery (`src/components/sections/BeforeAfter.tsx`)**:
   - Swap `beforeSmile` and `afterSmile` in `src/data/siteInfo.ts` with genuine patient case photos (with patient consent).
3. **Google Maps Embed (`src/components/layout/Footer.tsx`)**:
   - The footer includes a clean clinic address card linking to Google Maps (`SITE_INFO.mapsUrl`). You can replace the inner styled map preview with a Google Maps `<iframe>` embed URL with a descriptive `title` attribute once your Google Business Profile embed link is ready.
4. **SEO & Canonical URL (`index.html`)**:
   - Update `og:image`, `<link rel="canonical">`, and the `Dentist` JSON-LD block in `index.html` when deploying to your production domain.
