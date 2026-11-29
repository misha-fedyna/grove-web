'use client';

import { Currency } from '@/clients';
import { Typography } from '@/components/ui/typography';
import { useFormatMoney } from '@/hooks/useFormatMoney';

import type { ReactNode } from 'react';

interface CategorySectionProps {
  title: string;
  count: number;
  total?: number;
  children: ReactNode;
}

export default function CategorySection({ title, count, total, children }: CategorySectionProps) {
  const formatMoney = useFormatMoney();

  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-white">
      <div className="flex items-baseline justify-between px-4 pt-3.5 pb-2.5 sm:px-5 sm:pt-4 sm:pb-3">
        <div className="flex items-baseline gap-1.5">
          <Typography variant="default" weight="semibold" asChild>
            <h2>{title}</h2>
          </Typography>
          <Typography variant="muted" weight="medium">
            {count}
          </Typography>
        </div>
        {total !== undefined && (
          <Typography variant="small" weight="semibold">
            {formatMoney(total, Currency.UAH)}
          </Typography>
        )}
      </div>
      {children}
    </section>
  );
}
