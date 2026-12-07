'use client';

import { useFormatter, useTranslations } from 'next-intl';

import SummaryCard from '@/app/(portal)/components/SummaryCard';
import { Currency } from '@/clients';
import { Typography } from '@/components/ui/typography';
import { useFormatMoney } from '@/hooks/useFormatMoney';
import { sumAmounts } from '@/lib/allocation';
import type { Allocation } from '@/lib/allocation';
import { toUtcDate } from '@/lib/month';
import { cn } from '@/lib/utils';

interface CashflowSummaryProps {
  month: string;
  income?: number;
  expenses?: number;
  debtPayments?: number;
  previousMonth: string;
  previousLeft?: number;
}

export default function CashflowSummary({
  month,
  income,
  expenses,
  debtPayments,
  previousMonth,
  previousLeft,
}: CashflowSummaryProps) {
  const t = useTranslations('cashflow.summary');
  const format = useFormatter();
  const formatMoney = useFormatMoney();

  const spending = sumAmounts([expenses, debtPayments]);
  const left = income !== undefined && spending !== undefined ? income - spending : undefined;
  const base = Math.max(income ?? 0, spending ?? 0);
  const difference = left !== undefined && previousLeft !== undefined ? left - previousLeft : undefined;
  const deltaKey =
    difference === undefined || difference === 0 ? 'deltaSame' : difference > 0 ? 'deltaMore' : 'deltaLess';
  const formatMonthName = (value: string) => format.dateTime(toUtcDate(value), { month: 'long', timeZone: 'UTC' });

  const allocations: Allocation[] = [
    { key: 'expenses', label: t('expenses'), barClassName: 'bg-grove-terracotta', amount: expenses ?? 0 },
    { key: 'debtPayments', label: t('debtPayments'), barClassName: 'bg-grove-clay', amount: debtPayments ?? 0 },
    { key: 'leftOver', label: t('leftOver'), barClassName: 'bg-grove-growth', amount: Math.max(left ?? 0, 0) },
  ]
    .filter(item => item.amount > 0)
    .map(item => ({ ...item, share: base > 0 ? item.amount / base : 0 }));

  const stats = [
    { key: 'income', amount: income },
    { key: 'spending', amount: spending },
  ] as const;

  return (
    <SummaryCard label={t('left', { month: formatMonthName(month) })} total={left} allocations={allocations}>
      {difference !== undefined && (
        <Typography
          variant="muted"
          weight="medium"
          className={cn(
            'mt-2.5',
            difference > 0 && 'text-grove-growth',
            difference < 0 && 'text-grove-terracotta-dark'
          )}
        >
          {t(deltaKey, {
            amount: formatMoney(Math.abs(difference), Currency.UAH),
            month: formatMonthName(previousMonth),
          })}
        </Typography>
      )}
      {left !== undefined && (
        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border/60 pt-4">
          {stats.map(stat => (
            <div key={stat.key}>
              <Typography variant="muted">{t(stat.key)}</Typography>
              <Typography variant="small" weight="semibold" className="mt-1 block">
                {stat.amount === undefined ? '—' : formatMoney(stat.amount, Currency.UAH)}
              </Typography>
            </div>
          ))}
        </div>
      )}
    </SummaryCard>
  );
}
