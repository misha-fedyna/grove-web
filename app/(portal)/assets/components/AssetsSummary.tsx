import { useTranslations } from 'next-intl';

import { ASSET_CATEGORIES } from '@/app/(portal)/assets/categories';
import type { Allocation } from '@/app/(portal)/assets/categories';
import AllocationBar from '@/app/(portal)/components/AllocationBar';
import AllocationLegend from '@/app/(portal)/components/AllocationLegend';
import { AssetResponse, Currency } from '@/clients';
import { Skeleton } from '@/components/ui/skeleton';
import { Typography } from '@/components/ui/typography';
import { useCurrentRate } from '@/hooks/useCurrentRate';
import { useFormatMoney } from '@/hooks/useFormatMoney';
import { useToUah } from '@/hooks/useToUah';
import { fromMinorUnits } from '@/lib/money';

interface AssetsSummaryProps {
  assets: AssetResponse[];
}

export default function AssetsSummary({ assets }: AssetsSummaryProps) {
  const t = useTranslations('assets.allocationSection');
  const { data: rates } = useCurrentRate();
  const formatMoney = useFormatMoney();
  const toUah = useToUah();

  const usdRate = rates?.find(item => item.currency === Currency.USD)?.rate;
  const uahAmounts = assets.map(asset => toUah(fromMinorUnits(asset.balance), asset.currency));
  const hasAllRates = uahAmounts.every(amount => amount !== undefined);
  const totalBalance = uahAmounts.reduce<number>((sum, amount) => sum + (amount ?? 0), 0);

  const allocations: Allocation[] = ASSET_CATEGORIES.map(({ category, barClassName }) => {
    const amount = assets.reduce(
      (sum, asset, index) => (asset.category === category ? sum + (uahAmounts[index] ?? 0) : sum),
      0
    );
    return { category, barClassName, amount, share: totalBalance > 0 ? amount / totalBalance : 0 };
  }).filter(allocation => allocation.amount > 0);

  return (
    <div className="grid gap-5 rounded-2xl border border-border bg-white p-5 sm:p-6 lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-8">
      <div>
        <Typography variant="muted" weight="medium">
          {t('total')}
        </Typography>
        {hasAllRates ? (
          <Typography variant="h3" weight="bold" className="mt-1.5">
            {formatMoney(totalBalance, Currency.UAH)}
          </Typography>
        ) : (
          <Skeleton className="mt-1.5 h-9 w-48" />
        )}
        {hasAllRates && usdRate && (
          <Typography variant="muted" className="mt-1">
            {t('usdEquivalent', { amount: formatMoney(totalBalance / usdRate, Currency.USD) })}
          </Typography>
        )}
      </div>
      {hasAllRates ? (
        <div>
          <AllocationBar items={allocations} />
          <AllocationLegend items={allocations} />
        </div>
      ) : (
        <Skeleton className="h-2.5 w-full rounded-full" />
      )}
    </div>
  );
}
