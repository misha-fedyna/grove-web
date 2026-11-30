import InfoHint from '@/components/InfoHint';
import { Skeleton } from '@/components/ui/skeleton';
import { Typography } from '@/components/ui/typography';
import { cn } from '@/lib/utils';

import type { ReactNode } from 'react';

const TAG_TONES = {
  ok: 'bg-grove-growth/10 text-grove-growth',
  warn: 'bg-grove-terracotta/15 text-grove-terracotta-dark',
};

interface MetricCardProps {
  label: string;
  hint?: string;
  tag?: { label: string; tone: keyof typeof TAG_TONES };
  value?: string;
  children?: ReactNode;
}

export default function MetricCard({ label, hint, tag, value, children }: MetricCardProps) {
  return (
    <section className="rounded-2xl border border-border bg-white p-4 lg:px-5 lg:py-4.5">
      <div className="flex items-center gap-1">
        <Typography variant="muted" weight="medium">
          {label}
        </Typography>
        {hint && <InfoHint label={label}>{hint}</InfoHint>}
        {tag && (
          <Typography
            variant="subtle"
            weight="semibold"
            className={cn('ml-auto rounded-full px-2 py-0.5', TAG_TONES[tag.tone])}
          >
            {tag.label}
          </Typography>
        )}
      </div>
      {value === undefined ? (
        <Skeleton className="mt-2 h-7 w-36" />
      ) : (
        <Typography variant="h5" weight="bold" className="mt-2 lg:text-2xl">
          {value}
        </Typography>
      )}
      {children}
    </section>
  );
}
