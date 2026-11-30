'use client';

import { useFormatter, useTranslations } from 'next-intl';

import { ASSET_CATEGORIES } from '@/app/(portal)/assets/categories';
import PageHeader from '@/app/(portal)/components/PageHeader';
import { DEBT_CATEGORIES } from '@/app/(portal)/debts/categories';
import { useAssets } from '@/hooks/useAssets';
import { useBreakdown } from '@/hooks/useBreakdown';
import { useDebts } from '@/hooks/useDebts';
import { useMe } from '@/hooks/useMe';

import BreakdownCard from './components/BreakdownCard';
import OverviewWelcome from './components/OverviewWelcome';
import { OVERVIEW_SECTIONS } from './sections';

function getGreetingKey(hour: number) {
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  return 'evening';
}

export default function OverviewPage() {
  const { data, isPending } = useMe();
  const { data: assets } = useAssets();
  const { data: debts } = useDebts();
  const t = useTranslations('overview');
  const tAssets = useTranslations('assets.dialog.categories');
  const tDebts = useTranslations('debts.dialog.categories');
  const assetsBreakdown = useBreakdown(ASSET_CATEGORIES, assets ?? [], category => tAssets(category));
  const debtsBreakdown = useBreakdown(DEBT_CATEGORIES, debts ?? [], category => tDebts(category));
  const format = useFormatter();
  const now = new Date();

  return (
    <>
      <PageHeader
        title={isPending ? undefined : t(`greeting.${getGreetingKey(now.getHours())}`, { name: data?.firstName ?? '' })}
        subtitle={t('subtitle', { date: format.dateTime(now, { dateStyle: 'long' }) })}
      />
      {assets?.length === 0 && debts?.length === 0 && <OverviewWelcome steps={Object.values(OVERVIEW_SECTIONS)} />}

      {(!!assets?.length || !!debts?.length) && (
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
          <BreakdownCard
            section={OVERVIEW_SECTIONS.assets}
            isEmpty={assets?.length === 0}
            total={assetsBreakdown.total}
            allocations={assetsBreakdown.allocations}
          />
          <BreakdownCard
            section={OVERVIEW_SECTIONS.debts}
            isEmpty={debts?.length === 0}
            total={debtsBreakdown.total}
            allocations={debtsBreakdown.allocations}
          />
        </div>
      )}
    </>
  );
}
