'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';

import { OVERVIEW_SECTIONS } from '@/app/(portal)/overview/sections';
import { Currency } from '@/clients';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { Typography } from '@/components/ui/typography';
import { useCurrentRate } from '@/hooks/useCurrentRate';
import { useFormatMoney } from '@/hooks/useFormatMoney';
import { cn } from '@/lib/utils';

interface NetWorthCardProps {
  assetsTotal?: number;
  debtsTotal?: number;
}

export default function NetWorthCard({ assetsTotal, debtsTotal }: NetWorthCardProps) {
  const t = useTranslations('overview.netWorth');
  const tSummary = useTranslations('common.summary');
  const { data: rates } = useCurrentRate();
  const formatMoney = useFormatMoney();

  const usdRate = rates?.find(item => item.currency === Currency.USD)?.rate;
  const isLoading = assetsTotal === undefined || debtsTotal === undefined;
  const netWorth = isLoading ? undefined : assetsTotal - debtsTotal;
  const maxTotal = Math.max(assetsTotal ?? 0, debtsTotal ?? 0);
  const toWidth = (amount = 0) => (maxTotal > 0 ? (amount / maxTotal) * 100 : 0);

  const rows = [
    { key: 'assets', href: OVERVIEW_SECTIONS.assets.href, total: assetsTotal, indicatorClassName: 'bg-grove-growth' },
    { key: 'debts', href: OVERVIEW_SECTIONS.debts.href, total: debtsTotal, indicatorClassName: 'bg-grove-terracotta' },
  ] as const;

  return (
    <section className="grid gap-5 rounded-2xl border border-border bg-white p-5 sm:p-6 lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-8">
      <div>
        <Typography variant="muted" weight="medium">
          {t('label')}
        </Typography>
        {netWorth === undefined ? (
          <Skeleton className="mt-1.5 h-10 w-56" />
        ) : (
          <Typography
            variant="h3"
            weight="bold"
            className={cn('mt-1.5 lg:text-4xl', netWorth < 0 && 'text-grove-terracotta-dark')}
          >
            {formatMoney(netWorth, Currency.UAH)}
          </Typography>
        )}
        {netWorth !== undefined && usdRate && (
          <Typography variant="muted" className="mt-1">
            {tSummary('usdEquivalent', { amount: formatMoney(netWorth / usdRate, Currency.USD) })}
          </Typography>
        )}
      </div>

      <div className="flex flex-col gap-3.5">
        {rows.map(row => (
          <Link
            key={row.key}
            href={row.href}
            className="rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <div className="flex items-baseline justify-between gap-3">
              <Typography variant="muted" weight="medium">
                {t(row.key)}
              </Typography>
              {row.total === undefined ? (
                <Skeleton className="h-4 w-28" />
              ) : (
                <Typography variant="small" weight="semibold">
                  {formatMoney(row.total, Currency.UAH)}
                </Typography>
              )}
            </div>
            <Progress
              value={toWidth(row.total)}
              className="mt-2 h-2.5"
              indicatorClassName={cn('rounded-full', row.indicatorClassName)}
            />
          </Link>
        ))}
        {!isLoading && debtsTotal === 0 && <Typography variant="muted">{t('noDebts')}</Typography>}
      </div>
    </section>
  );
}
