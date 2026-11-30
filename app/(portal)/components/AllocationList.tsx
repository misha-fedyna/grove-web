'use client';

import { useFormatter } from 'next-intl';

import { Currency } from '@/clients';
import { Typography } from '@/components/ui/typography';
import { useFormatMoney } from '@/hooks/useFormatMoney';
import type { Allocation } from '@/lib/allocation';
import { cn } from '@/lib/utils';

interface AllocationListProps {
  items: Allocation[];
}

export default function AllocationList({ items }: AllocationListProps) {
  const format = useFormatter();
  const formatMoney = useFormatMoney();

  const sortedItems = [...items].sort((a, b) => b.amount - a.amount);

  return (
    <div className="mt-3 flex flex-col">
      {sortedItems.map(item => (
        <div key={item.key} className="flex items-center gap-2.5 border-t border-border/60 py-2.5 first:border-t-0">
          <div className={cn('size-2 shrink-0 rounded-xs', item.barClassName)} />
          <Typography variant="small" weight="normal" className="truncate">
            {item.label}
          </Typography>
          <Typography variant="small" weight="semibold" className="ml-auto whitespace-nowrap">
            {formatMoney(item.amount, Currency.UAH)}
          </Typography>
          <Typography variant="muted" weight="medium" className="w-13 shrink-0 text-right">
            {format.number(item.share, { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 })}
          </Typography>
        </div>
      ))}
    </div>
  );
}
