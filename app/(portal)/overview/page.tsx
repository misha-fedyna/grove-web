'use client';

import { useFormatter, useTranslations } from 'next-intl';

import { ASSET_CATEGORIES } from '@/app/(portal)/assets/categories';
import PageHeader from '@/app/(portal)/components/PageHeader';
import { DEBT_CATEGORIES } from '@/app/(portal)/debts/categories';
import { AssetCategory } from '@/clients';
import { useAssets } from '@/hooks/useAssets';
import { useBreakdown } from '@/hooks/useBreakdown';
import { useDebts } from '@/hooks/useDebts';
import { useDebtStats } from '@/hooks/useDebtStats';
import { useMe } from '@/hooks/useMe';
import { sumAmounts } from '@/lib/allocation';

import BreakdownCard from './components/BreakdownCard';
import NetWorthCard from './components/NetWorthCard';
import OverviewMetrics from './components/OverviewMetrics';
import OverviewWelcome from './components/OverviewWelcome';
import { OVERVIEW_SECTIONS } from './sections';

const LIQUID_CATEGORIES: AssetCategory[] = [AssetCategory.CASH, AssetCategory.SAVINGS];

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
  const assetsBreakdown = useBreakdown(ASSET_CATEGORIES, assets, category => tAssets(category));
  const debtsBreakdown = useBreakdown(DEBT_CATEGORIES, debts, category => tDebts(category));
  const debtStats = useDebtStats(debts ?? [], debtsBreakdown.uahAmounts);
  const liquidTotal = sumAmounts(
    (assets ?? []).map((asset, index) =>
      LIQUID_CATEGORIES.includes(asset.category) ? assetsBreakdown.uahAmounts[index] : 0
    )
  );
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
        <div className="flex flex-col gap-4 lg:gap-5">
          <NetWorthCard assetsTotal={assetsBreakdown.total} debtsTotal={debtsBreakdown.total} />
          {!!assets?.length && !!debts?.length && (
            <OverviewMetrics
              assetsTotal={assetsBreakdown.total}
              debtsTotal={debtsBreakdown.total}
              liquidTotal={liquidTotal}
              monthlyPayments={debtStats.monthlyPayments}
              averageRate={debtStats.averageRate}
              debtsCount={debts.length}
            />
          )}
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
        </div>
      )}
    </>
  );
}
