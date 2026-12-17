import { Calendar, Star, Users } from 'lucide-react';
import { STATS } from '../../data/stats';
import type { StatItem } from '../../types';
import { DentalIcon } from '../ui/DentalIcon';

function StatIcon({ icon }: { icon: StatItem['icon'] }) {
  switch (icon) {
    case 'users':
      return <Users className="h-6 w-6 text-white" aria-hidden="true" />;
    case 'calendar':
      return <Calendar className="h-6 w-6 text-white" aria-hidden="true" />;
    case 'tooth':
      return <DentalIcon name="tooth" size={24} className="text-white" />;
    case 'star':
      return <Star className="h-6 w-6 text-white" aria-hidden="true" />;
  }
}

export function StatsBanner() {
  return (
    <section
      aria-label="Clinic Achievements"
      className="bg-navy text-white py-10 sm:py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-2.5 px-2"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 border border-white/15">
                <StatIcon icon={stat.icon} />
              </span>
              <p className="font-heading font-bold text-2xl sm:text-3xl text-white tracking-tight">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-white/80 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
