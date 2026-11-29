'use client';

import { useTranslations } from 'next-intl';

import AllocationBar from '@/app/(portal)/components/AllocationBar';
import AllocationLegend from '@/app/(portal)/components/AllocationLegend';
import { Currency } from '@/clients';
import { Skeleton } from '@/components/ui/skeleton';
import { Typography } from '@/components/ui/typography';
import { useCurrentRate } from '@/hooks/useCurrentRate';
import { useFormatMoney } from '@/hooks/useFormatMoney';
import type { Allocation } from '@/lib/allocation';

import type { ReactNode } from 'react';

interface SummaryCardProps {
  label: string;
  total?: number;
  allocations: Allocation[];
  children?: ReactNode;
}

export default function SummaryCard({ label, total, allocations, children }: SummaryCardProps) {
  const t = useTranslations('common.summary');
  const { data: rates } = useCurrentRate();
  const formatMoney = useFormatMoney();

  const usdRate = rates?.find(item => item.currency === Currency.USD)?.rate;

  return (
    <section className="grid gap-5 rounded-2xl border border-border bg-white p-5 sm:p-6 lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-8">
      <div>
        <Typography variant="muted" weight="medium">
          {label}
        </Typography>
        {total === undefined ? (
          <Skeleton className="mt-1.5 h-9 w-48" />
        ) : (
          <Typography variant="h3" weight="bold" className="mt-1.5">
            {formatMoney(total, Currency.UAH)}
          </Typography>
        )}
        {total !== undefined && usdRate && (
          <Typography variant="muted" className="mt-1">
            {t('usdEquivalent', { amount: formatMoney(total / usdRate, Currency.USD) })}
          </Typography>
        )}
        {children}
      </div>
      {total === undefined ? (
        <Skeleton className="h-2.5 w-full rounded-full" />
      ) : (
        <div>
          <AllocationBar items={allocations} />
          <AllocationLegend items={allocations} />
        </div>
      )}
    </section>
  );
}
