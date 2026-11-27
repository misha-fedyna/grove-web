'use client';

import { useFormatter, useTranslations } from 'next-intl';
import { Fragment } from 'react';

import { Skeleton } from '@/components/ui/skeleton';
import { useCurrentRate } from '@/hooks/useCurrentRate';

export default function CurrencyChip() {
  const t = useTranslations('common.currencyChip');
  const format = useFormatter();
  const { data, isPending, isError } = useCurrentRate();

  const rateDate = data?.[0]?.date;
  const hint = rateDate
    ? t('nbuRateHint', { date: format.dateTime(new Date(rateDate), { dateStyle: 'long', timeZone: 'UTC' }) })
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
            <Skeleton className="h-3.5 w-44 bg-border" />
          ) : (
            data.map((item, index) => (
              <Fragment key={item.currency}>
                {index > 0 && <span aria-hidden className="size-0.75 rounded-full bg-muted-foreground" />}
                <span className="text-muted-foreground">
                  {t('nbuRate', {
                    unit: format.number(1, {
                      style: 'currency',
                      currency: item.currency,
                      currencyDisplay: 'narrowSymbol',
                      maximumFractionDigits: 0,
                    }),
                    rate: format.number(item.rate, {
                      style: 'currency',
                      currency: 'UAH',
                      currencyDisplay: 'narrowSymbol',
                      maximumFractionDigits: 2,
                    }),
                  })}
                </span>
              </Fragment>
            ))
          )}
        </>
      )}
    </div>
  );
}
