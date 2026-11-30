'use client';

import { useFormatter, useTranslations } from 'next-intl';

import MetricCard from '@/app/(portal)/overview/components/MetricCard';
import { Currency } from '@/clients';
import { Progress } from '@/components/ui/progress';
import { Typography } from '@/components/ui/typography';
import { useFormatMoney } from '@/hooks/useFormatMoney';

const HEALTHY_DEBT_RATIO = 0.5;
const HEALTHY_RESERVE_MONTHS = 6;

interface OverviewMetricsProps {
  assetsTotal?: number;
  debtsTotal?: number;
  liquidTotal?: number;
  monthlyPayments?: number;
  averageRate?: number;
  debtsCount: number;
}

export default function OverviewMetrics({
  assetsTotal,
  debtsTotal,
  liquidTotal,
  monthlyPayments,
  averageRate,
  debtsCount,
}: OverviewMetricsProps) {
  const t = useTranslations('overview.metrics');
  const format = useFormatter();
  const formatMoney = useFormatMoney();

  const debtRatio =
    assetsTotal !== undefined && debtsTotal !== undefined && assetsTotal > 0 ? debtsTotal / assetsTotal : undefined;
  const reserveMonths =
    liquidTotal !== undefined && monthlyPayments ? Math.floor(liquidTotal / monthlyPayments) : undefined;
  const formatPercent = (value: number) => format.number(value, { style: 'percent', maximumFractionDigits: 1 });

  return (
    <div className="grid gap-3 sm:grid-cols-3 lg:gap-5">
      <MetricCard
        label={t('debtRatio.label')}
        hint={t('debtRatio.hint')}
        tag={
          debtRatio === undefined
            ? undefined
            : debtRatio > HEALTHY_DEBT_RATIO
              ? { label: t('debtRatio.high'), tone: 'warn' }
              : { label: t('debtRatio.healthy'), tone: 'ok' }
        }
        value={debtRatio === undefined ? undefined : formatPercent(debtRatio)}
      >
        {debtRatio !== undefined && (
          <Progress
            value={Math.min(debtRatio, 1) * 100}
            className="mt-3"
            indicatorClassName="rounded-full bg-grove-terracotta"
          />
        )}
      </MetricCard>

      <MetricCard
        label={t('payments.label')}
        value={monthlyPayments === undefined ? undefined : formatMoney(monthlyPayments, Currency.UAH)}
      >
        <Typography variant="muted" className="mt-1">
          {averageRate === undefined
            ? t('payments.count', { count: debtsCount })
            : t('payments.countWithRate', { count: debtsCount, rate: formatPercent(averageRate) })}
        </Typography>
      </MetricCard>

      <MetricCard
        label={t('liquid.label')}
        hint={t('liquid.hint')}
        tag={
          reserveMonths === undefined
            ? undefined
            : {
                label: reserveMonths < 1 ? t('liquid.lessThanMonth') : t('liquid.months', { count: reserveMonths }),
                tone: reserveMonths >= HEALTHY_RESERVE_MONTHS ? 'ok' : 'warn',
              }
        }
        value={liquidTotal === undefined ? undefined : formatMoney(liquidTotal, Currency.UAH)}
      >
        <Typography variant="muted" className="mt-1">
          {reserveMonths === undefined
            ? t('liquid.noPayments')
            : reserveMonths < 1
              ? t('liquid.coversLessThanMonth')
              : t('liquid.covers', { count: reserveMonths })}
        </Typography>
      </MetricCard>
    </div>
  );
}
