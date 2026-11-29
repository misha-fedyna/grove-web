'use client';

import { useFormatter, useTranslations } from 'next-intl';

import type { Allocation } from '@/app/(portal)/assets/categories';
import { Currency } from '@/clients';
import { Typography } from '@/components/ui/typography';
import { useFormatMoney } from '@/hooks/useFormatMoney';
import { cn } from '@/lib/utils';

interface AllocationLegendProps {
  items: Allocation[];
}

export default function AllocationLegend({ items }: AllocationLegendProps) {
  const t = useTranslations('assets.dialog.categories');
  const format = useFormatter();
  const formatMoney = useFormatMoney();

  return (
    <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3.5 lg:grid-cols-4 lg:gap-3">
      {items.map(item => (
        <div key={item.category}>
          <div className="flex items-center gap-2">
            <div className={cn('size-2 shrink-0 rounded-xs', item.barClassName)} />
            <Typography variant="muted">{t(item.category)}</Typography>
          </div>
          <div className="mt-1 flex items-baseline gap-1">
            <Typography variant="small" weight="semibold">
              {formatMoney(item.amount, Currency.UAH, { maximumFractionDigits: 0 })}
            </Typography>
            <Typography variant="muted" weight="medium">
              {format.number(item.share, { style: 'percent', maximumFractionDigits: 1 })}
            </Typography>
          </div>
        </div>
      ))}
    </div>
  );
}
