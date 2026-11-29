'use client';

import { useFormatter, useTranslations } from 'next-intl';

import SummaryCard from '@/app/(portal)/components/SummaryCard';
import { DEBT_CATEGORIES } from '@/app/(portal)/debts/categories';
import { Currency } from '@/clients';
import type { DebtResponse } from '@/clients';
import { Typography } from '@/components/ui/typography';
import { useFormatMoney } from '@/hooks/useFormatMoney';
import { useToUah } from '@/hooks/useToUah';
import { buildAllocations, sumAmounts } from '@/lib/allocation';
import { fromMinorUnits, fromBasisPoints } from '@/lib/money';

interface DebtsSummaryProps {
  debts: DebtResponse[];
}

export default function DebtsSummary({ debts }: DebtsSummaryProps) {
  const t = useTranslations('debts');
  const format = useFormatter();
  const formatMoney = useFormatMoney();
  const toUah = useToUah();

  const uahAmounts = debts.map(debt => toUah(fromMinorUnits(debt.balance), debt.currency));
  const total = sumAmounts(uahAmounts);
  const allocations = buildAllocations(
    DEBT_CATEGORIES,
    debts.map((debt, index) => ({ category: debt.category, uahAmount: uahAmounts[index] ?? 0 })),
    category => t(`dialog.categories.${category}`)
  );

  const monthlyPayments = sumAmounts(
    debts
      .filter(debt => debt.monthlyPayment != null)
      .map(debt => toUah(fromMinorUnits(debt.monthlyPayment!), debt.currency))
  );

  const ratedDebts = debts
    .map((debt, index) => ({ rate: debt.interestRate, uahAmount: uahAmounts[index] ?? 0 }))
    .filter(debt => debt.rate != null && debt.uahAmount > 0);
  const ratedTotal = ratedDebts.reduce((sum, debt) => sum + debt.uahAmount, 0);
  const averageRate =
    ratedTotal > 0
      ? ratedDebts.reduce((sum, debt) => sum + (fromBasisPoints(debt.rate!) / 100) * debt.uahAmount, 0) / ratedTotal
      : undefined;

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
