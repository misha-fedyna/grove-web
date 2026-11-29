'use client';

import { useTranslations } from 'next-intl';

import { ASSET_CATEGORIES } from '@/app/(portal)/assets/categories';
import CategorySection from '@/app/(portal)/components/CategorySection';
import MoneyRow from '@/app/(portal)/components/MoneyRow';
import type { AssetResponse } from '@/clients';
import { useToUah } from '@/hooks/useToUah';
import { sumAmounts } from '@/lib/allocation';
import { fromMinorUnits } from '@/lib/money';

interface AssetsListProps {
  assets: AssetResponse[];
  onSelect: (asset: AssetResponse) => void;
}

export default function AssetsList({ assets, onSelect }: AssetsListProps) {
  const t = useTranslations('assets.dialog');
  const toUah = useToUah();

  const groups = ASSET_CATEGORIES.map(config => ({
    ...config,
    assets: assets.filter(asset => asset.category === config.category),
  })).filter(group => group.assets.length > 0);

  return (
    <div className="flex flex-col gap-4 lg:gap-5">
      {groups.map(group => {
        const uahAmounts = group.assets.map(asset => toUah(fromMinorUnits(asset.balance), asset.currency));

        return (
          <CategorySection
            key={group.category}
            title={t(`categories.${group.category}`)}
            count={group.assets.length}
            total={sumAmounts(uahAmounts)}
          >
            {group.assets.map((asset, index) => (
              <MoneyRow
                key={asset.id}
                icon={group.icon}
                tileClassName={group.tileClassName}
                name={asset.name}
                meta={t(`kinds.${asset.kind}`)}
                currency={asset.currency}
                balance={asset.balance}
                uahAmount={uahAmounts[index]}
                onClick={() => onSelect(asset)}
              />
            ))}
          </CategorySection>
        );
      })}
    </div>
  );
}
