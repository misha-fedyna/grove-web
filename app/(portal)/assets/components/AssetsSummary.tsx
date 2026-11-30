'use client';

import { useTranslations } from 'next-intl';

import { ASSET_CATEGORIES } from '@/app/(portal)/assets/categories';
import SummaryCard from '@/app/(portal)/components/SummaryCard';
import type { AssetResponse } from '@/clients';
import { useBreakdown } from '@/hooks/useBreakdown';

interface AssetsSummaryProps {
  assets: AssetResponse[];
}

export default function AssetsSummary({ assets }: AssetsSummaryProps) {
  const t = useTranslations('assets');
  const { total, allocations } = useBreakdown(ASSET_CATEGORIES, assets, category => t(`dialog.categories.${category}`));

  return <SummaryCard label={t('summary.total')} total={total} allocations={allocations} />;
}
