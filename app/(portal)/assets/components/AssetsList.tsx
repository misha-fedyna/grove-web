'use client';

import { useTranslations } from 'next-intl';

import { ASSET_CATEGORIES } from '@/app/(portal)/assets/categories';
import { Currency } from '@/clients';
import type { AssetResponse } from '@/clients';
import { Typography } from '@/components/ui/typography';
import { useFormatMoney } from '@/hooks/useFormatMoney';
import { useToUah } from '@/hooks/useToUah';
import { fromMinorUnits } from '@/lib/money';

import AssetRow from './AssetRow';

interface AssetsListProps {
  assets: AssetResponse[];
  onSelect: (asset: AssetResponse) => void;
}

export default function AssetsList({ assets, onSelect }: AssetsListProps) {
  const t = useTranslations('assets.dialog');
  const formatMoney = useFormatMoney();
  const toUah = useToUah();

  const groups = ASSET_CATEGORIES.map(config => ({
    ...config,
    assets: assets.filter(asset => asset.category === config.category),
  })).filter(group => group.assets.length > 0);

  return (
    <div className="flex flex-col gap-4 lg:gap-5">
      {groups.map(group => {
        const uahAmounts = group.assets.map(asset => toUah(fromMinorUnits(asset.balance), asset.currency));
        const hasAllRates = uahAmounts.every(amount => amount !== undefined);
        const total = uahAmounts.reduce<number>((sum, amount) => sum + (amount ?? 0), 0);

        return (
          <section key={group.category} className="overflow-hidden rounded-2xl border border-border bg-white">
            <div className="flex items-baseline justify-between px-4 pt-3.5 pb-2.5 sm:px-5 sm:pt-4 sm:pb-3">
              <div className="flex items-baseline gap-1.5">
                <Typography variant="default" weight="semibold" asChild>
                  <h2>{t(`categories.${group.category}`)}</h2>
                </Typography>
                <Typography variant="muted" weight="medium">
                  {group.assets.length}
                </Typography>
              </div>
              {hasAllRates && (
                <Typography variant="small" weight="semibold">
                  {formatMoney(total, Currency.UAH)}
                </Typography>
              )}
            </div>
            {group.assets.map((asset, index) => (
              <AssetRow
                key={asset.id}
                asset={asset}
                icon={group.icon}
                tileClassName={group.tileClassName}
                uahAmount={uahAmounts[index]}
                onSelect={onSelect}
              />
            ))}
          </section>
        );
      })}
    </div>
  );
}
