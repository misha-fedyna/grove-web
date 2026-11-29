'use client';

import { useFormatter, useTranslations } from 'next-intl';

import CategorySection from '@/app/(portal)/components/CategorySection';
import MoneyRow from '@/app/(portal)/components/MoneyRow';
import { DEBT_CATEGORIES } from '@/app/(portal)/debts/categories';
import type { DebtResponse } from '@/clients';
import { useFormatMoney } from '@/hooks/useFormatMoney';
import { useToUah } from '@/hooks/useToUah';
import { sumAmounts } from '@/lib/allocation';
import { fromBasisPoints, fromMinorUnits } from '@/lib/money';

interface DebtsListProps {
  debts: DebtResponse[];
  onSelect: (debt: DebtResponse) => void;
}

export default function DebtsList({ debts, onSelect }: DebtsListProps) {
  const t = useTranslations('debts');
  const format = useFormatter();
  const formatMoney = useFormatMoney();
  const toUah = useToUah();

  const groups = DEBT_CATEGORIES.map(config => ({
    ...config,
    debts: debts.filter(debt => debt.category === config.category),
  })).filter(group => group.debts.length > 0);

  const getMeta = (debt: DebtResponse) =>
    [
      t(`dialog.kinds.${debt.kind}`),
      debt.interestRate != null &&
        format.number(fromBasisPoints(debt.interestRate) / 100, { style: 'percent', maximumFractionDigits: 2 }),
      debt.monthlyPayment != null
        ? t('list.perMonth', {
            amount: formatMoney(fromMinorUnits(debt.monthlyPayment), debt.currency, { maximumFractionDigits: 0 }),
          })
        : t('list.noPayment'),
    ]
      .filter(Boolean)
      .join(' · ');

  return (
    <div className="flex flex-col gap-4 lg:gap-5">
      {groups.map(group => {
        const uahAmounts = group.debts.map(debt => toUah(fromMinorUnits(debt.balance), debt.currency));

        return (
          <CategorySection
            key={group.category}
            title={t(`dialog.categories.${group.category}`)}
            count={group.debts.length}
            total={sumAmounts(uahAmounts)}
          >
            {group.debts.map((debt, index) => (
              <MoneyRow
                key={debt.id}
                icon={group.icon}
                tileClassName={group.tileClassName}
                name={debt.name}
                meta={getMeta(debt)}
                currency={debt.currency}
                balance={debt.balance}
                uahAmount={uahAmounts[index]}
                onClick={() => onSelect(debt)}
              />
            ))}
          </CategorySection>
        );
      })}
    </div>
  );
}
