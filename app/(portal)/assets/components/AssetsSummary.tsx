'use client';

import { useTranslations } from 'next-intl';

import { ASSET_CATEGORIES } from '@/app/(portal)/assets/categories';
import SummaryCard from '@/app/(portal)/components/SummaryCard';
import type { AssetResponse } from '@/clients';
import { useToUah } from '@/hooks/useToUah';
import { buildAllocations, sumAmounts } from '@/lib/allocation';
import { fromMinorUnits } from '@/lib/money';

interface AssetsSummaryProps {
  assets: AssetResponse[];
}

export default function AssetsSummary({ assets }: AssetsSummaryProps) {
  const t = useTranslations('assets');
  const toUah = useToUah();

  const uahAmounts = assets.map(asset => toUah(fromMinorUnits(asset.balance), asset.currency));
  const total = sumAmounts(uahAmounts);
  const allocations = buildAllocations(
    ASSET_CATEGORIES,
    assets.map((asset, index) => ({ category: asset.category, uahAmount: uahAmounts[index] ?? 0 })),
    category => t(`dialog.categories.${category}`)
  );

  return <SummaryCard label={t('summary.total')} total={total} allocations={allocations} />;
}
