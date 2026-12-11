import { Experience } from '@/types';
import { cn } from '@/lib/utils';

interface CompanyTileProps {
  experience: Experience;
  className?: string;
}

// Square tile for the timeline: the company's logo when we have one,
// otherwise a monogram (e.g. "FK") in the same tile shape.
export function CompanyTile({ experience, className }: CompanyTileProps) {
  if (experience.logo) {
    return (
      <div
        className={cn(
          'flex items-center justify-center overflow-hidden rounded-2xl',
          className
        )}
        style={{ backgroundColor: experience.logoBg ?? '#FFFFFF' }}
      >
        <img
          src={experience.logo}
          alt={`${experience.company} logo`}
          className="max-h-[55%] max-w-[85%] object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-2xl border border-border bg-gradient-to-br from-secondary to-background text-lg font-bold tracking-tight',
        className
      )}
    >
      {experience.monogram ?? experience.company.charAt(0)}
    </div>
  );
}

// Larger logo pill for the experience card header. Renders nothing without a logo.
export function CompanyLogo({ experience }: { experience: Experience }) {
  if (!experience.logo) return null;

  return (
    <div
      className="mb-4 inline-flex h-14 w-fit items-center rounded-xl px-5"
      style={{ backgroundColor: experience.logoBg ?? '#FFFFFF' }}
    >
      <img
        src={experience.logo}
        alt={`${experience.company} logo`}
        className="h-8 w-auto"
      />
    </div>
  );
}
