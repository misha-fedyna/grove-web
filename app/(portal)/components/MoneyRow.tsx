'use client';

import { Currency } from '@/clients';
import { Button } from '@/components/ui/button';
import { Typography } from '@/components/ui/typography';
import { useFormatMoney } from '@/hooks/useFormatMoney';
import { fromMinorUnits } from '@/lib/money';
import { cn } from '@/lib/utils';

import type { LucideIcon } from 'lucide-react';

interface MoneyRowProps {
  icon: LucideIcon;
  tileClassName: string;
  name: string;
  meta: string;
  currency: Currency;
  balance: number;
  uahAmount?: number;
  onClick: () => void;
}

export default function MoneyRow({
  icon: Icon,
  tileClassName,
  name,
  meta,
  currency,
  balance,
  uahAmount,
  onClick,
}: MoneyRowProps) {
  const formatMoney = useFormatMoney();

  return (
    <Button variant="ghost" size="row" onClick={onClick} className="border-t border-border/60">
      <div className={cn('grid size-10 shrink-0 place-items-center rounded-xl', tileClassName)}>
        <Icon className="size-5" strokeWidth={1.8} />
      </div>
      <div className="min-w-0 flex-1">
        <Typography variant="small" weight="semibold" className="block truncate">
          {name}
        </Typography>
        <div className="mt-1 flex items-center gap-1.5">
          <Typography variant="muted" className="truncate">
            {meta}
          </Typography>
          <Typography variant="subtle" weight="semibold" className="rounded-md bg-muted px-1.5 py-0.5">
            {currency}
          </Typography>
        </div>
      </div>
      <div className="text-right">
        <Typography variant="small" weight="semibold">
          {formatMoney(fromMinorUnits(balance), currency)}
        </Typography>
        {currency !== Currency.UAH && uahAmount !== undefined && (
          <Typography variant="subtle" className="mt-1">
            ≈ {formatMoney(uahAmount, Currency.UAH)}
          </Typography>
        )}
      </div>
    </Button>
  );
}
