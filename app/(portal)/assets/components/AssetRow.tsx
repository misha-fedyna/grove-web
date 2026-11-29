'use client';

import { useTranslations } from 'next-intl';

import { Currency } from '@/clients';
import type { AssetResponse } from '@/clients';
import { Button } from '@/components/ui/button';
import { Typography } from '@/components/ui/typography';
import { useFormatMoney } from '@/hooks/useFormatMoney';
import { fromMinorUnits } from '@/lib/money';
import { cn } from '@/lib/utils';

import type { LucideIcon } from 'lucide-react';

interface AssetRowProps {
  asset: AssetResponse;
  icon: LucideIcon;
  tileClassName: string;
  uahAmount?: number;
  onSelect: (asset: AssetResponse) => void;
}

export default function AssetRow({ asset, icon: Icon, tileClassName, uahAmount, onSelect }: AssetRowProps) {
  const t = useTranslations('assets.dialog');
  const formatMoney = useFormatMoney();

  return (
    <Button variant="ghost" size="row" onClick={() => onSelect(asset)} className="border-t border-border/60">
      <div className={cn('grid size-10 shrink-0 place-items-center rounded-xl', tileClassName)}>
        <Icon className="size-5" strokeWidth={1.8} />
      </div>
      <div className="min-w-0 flex-1">
        <Typography variant="small" weight="semibold" className="block truncate">
          {asset.name}
        </Typography>
        <div className="mt-1 flex items-center gap-1.5">
          <Typography variant="muted">{t(`kinds.${asset.kind}`)}</Typography>
          <Typography variant="subtle" weight="semibold" className="rounded-md bg-muted px-1.5 py-0.5">
            {asset.currency}
          </Typography>
        </div>
      </div>
      <div className="text-right">
        <Typography variant="small" weight="semibold">
          {formatMoney(fromMinorUnits(asset.balance), asset.currency)}
        </Typography>
        {asset.currency !== Currency.UAH && uahAmount !== undefined && (
          <Typography variant="subtle" className="mt-1">
            ≈ {formatMoney(uahAmount, Currency.UAH)}
          </Typography>
        )}
      </div>
    </Button>
  );
}
