'use client';

import { useFormatter, useTranslations } from 'next-intl';

import { Skeleton } from '@/components/ui/skeleton';
import { useCurrentRate } from '@/hooks/useCurrentRate';

export default function CurrencyChip() {
  const t = useTranslations('dashboard.currencyChip');
  const format = useFormatter();
  const { data, isPending, isError } = useCurrentRate();

  const hint = data
    ? t('nbuRateHint', { date: format.dateTime(new Date(data.date), { dateStyle: 'long', timeZone: 'UTC' }) })
    : undefined;

  return (
    <div
      title={hint}
      className="inline-flex h-8.5 items-center gap-2 rounded-lg border border-border bg-white px-3 text-sm whitespace-nowrap lg:h-9.5 lg:px-3.5"
    >
      <span className="font-semibold">{t('currency')}</span>
      {!isError && (
        <>
          <span aria-hidden className="size-0.75 rounded-full bg-muted-foreground" />
          {isPending ? (
            <Skeleton className="h-3.5 w-24 bg-border" />
          ) : (
            <span className="text-muted-foreground">
              {t('nbuRate', {
                rate: format.number(data.rate, {
                  style: 'currency',
                  currency: 'UAH',
                  currencyDisplay: 'narrowSymbol',
                  maximumFractionDigits: 2,
                }),
              })}
            </span>
          )}
        </>
      )}
    </div>
  );
}
