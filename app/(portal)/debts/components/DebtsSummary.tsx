'use client';

import { useFormatter, useTranslations } from 'next-intl';

import SummaryCard from '@/app/(portal)/components/SummaryCard';
import { DEBT_CATEGORIES } from '@/app/(portal)/debts/categories';
import { Currency } from '@/clients';
import type { DebtResponse } from '@/clients';
import { Typography } from '@/components/ui/typography';
import { useBreakdown } from '@/hooks/useBreakdown';
import { useDebtStats } from '@/hooks/useDebtStats';
import { useFormatMoney } from '@/hooks/useFormatMoney';

interface DebtsSummaryProps {
  debts: DebtResponse[];
}

export default function DebtsSummary({ debts }: DebtsSummaryProps) {
  const t = useTranslations('debts');
  const format = useFormatter();
  const formatMoney = useFormatMoney();

  const { uahAmounts, total, allocations } = useBreakdown(DEBT_CATEGORIES, debts, category =>
    t(`dialog.categories.${category}`)
  );

  const { monthlyPayments, averageRate } = useDebtStats(debts, uahAmounts);

  return (
    <SummaryCard label={t('summary.total')} total={total} allocations={allocations}>
      {total !== undefined && (
        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border/60 pt-4">
          <div>
            <Typography variant="muted">{t('summary.monthlyPayments')}</Typography>
            <Typography variant="small" weight="semibold" className="mt-1 block">
              {monthlyPayments === undefined ? '—' : formatMoney(monthlyPayments, Currency.UAH)}
            </Typography>
          </div>
          <div>
            <Typography variant="muted">{t('summary.averageRate')}</Typography>
            <Typography variant="small" weight="semibold" className="mt-1 block">
              {averageRate === undefined
                ? '—'
                : format.number(averageRate, { style: 'percent', maximumFractionDigits: 1 })}
            </Typography>
          </div>
        </div>
      )}
    </SummaryCard>
  );
}
