'use client';

import { CreditCard } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { CASHFLOW_TYPES, getCategoryIcon } from '@/app/(portal)/cashflow/categories';
import CategorySection from '@/app/(portal)/components/CategorySection';
import MoneyRow from '@/app/(portal)/components/MoneyRow';
import { CashflowType, Currency } from '@/clients';
import type { CashflowLineResponse } from '@/clients';
import { sumAmounts } from '@/lib/allocation';
import { toMinorUnits } from '@/lib/money';
import { appPaths } from '@/lib/routesConfig';

interface DebtPaymentsRow {
  amount: number;
  count: number;
}

interface CashflowListProps {
  lines: CashflowLineResponse[];
  uahTotals: (number | undefined)[];
  debtPayments?: DebtPaymentsRow;
  onSelect: (line: CashflowLineResponse) => void;
}

const SECTION_KEYS = { [CashflowType.INCOME]: 'income', [CashflowType.EXPENSE]: 'expenses' } as const;

export default function CashflowList({ lines, uahTotals, debtPayments, onSelect }: CashflowListProps) {
  const t = useTranslations('cashflow');
  const router = useRouter();

  const sections = CASHFLOW_TYPES.map(config => {
    const items = lines
      .map((line, index) => ({ line, uahAmount: uahTotals[index] }))
      .filter(item => item.line.type === config.type)
      .sort((a, b) => (b.uahAmount ?? 0) - (a.uahAmount ?? 0));
    const debtRow = config.type === CashflowType.EXPENSE ? debtPayments : undefined;

    return {
      ...config,
      items,
      debtRow,
      total: sumAmounts([...items.map(item => item.uahAmount), debtRow?.amount ?? 0]),
    };
  }).filter(section => section.items.length > 0 || section.debtRow);

  return (
    <div className="flex flex-col gap-4 lg:gap-5">
      {sections.map(section => (
        <CategorySection
          key={section.type}
          title={t(`list.${SECTION_KEYS[section.type]}`)}
          count={section.items.length}
          total={section.total}
        >
          {section.items.map(({ line, uahAmount }) => (
            <MoneyRow
              key={line.id}
              icon={getCategoryIcon(line.type, line.category)}
              tileClassName={section.tileClassName}
              name={line.name}
              meta={`${t(`dialog.categories.${line.category}`)} · ${t('list.records', { count: line.records.length })}`}
              currency={line.currency}
              balance={line.total}
              uahAmount={uahAmount}
              onClick={() => onSelect(line)}
            />
          ))}
          {section.debtRow && (
            <MoneyRow
              icon={CreditCard}
              tileClassName="bg-grove-sand/60 text-grove-forest"
              name={t('list.debtPayments')}
              meta={t('list.debtPaymentsMeta', { count: section.debtRow.count })}
              currency={Currency.UAH}
              balance={toMinorUnits(section.debtRow.amount)}
              onClick={() => router.push(appPaths.debts)}
            />
          )}
        </CategorySection>
      ))}
    </div>
  );
}
