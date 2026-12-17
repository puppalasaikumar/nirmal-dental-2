import { SITE_INFO } from '../../data/siteInfo';
import { BeforeAfterSlider } from '../common/BeforeAfterSlider';
import { Card } from '../ui/Card';

export function BeforeAfter() {
  return (
    <Card padding="md" className="rounded-2xl border-white space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="font-heading font-semibold text-lg text-navy">
            Before &amp; After
          </h3>
          <p className="text-xs sm:text-sm text-ink-muted">
            Real results, real smiles
          </p>
        </div>
        <span className="rounded-pill bg-teal-50 px-3 py-1 text-xs font-semibold text-teal">
          Smile Gallery
        </span>
      </div>

      <BeforeAfterSlider
        beforeSrc={SITE_INFO.images.beforeSmile}
        afterSrc={SITE_INFO.images.afterSmile}
      />
    </Card>
  );
}
