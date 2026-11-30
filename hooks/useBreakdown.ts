'use client';

import type { Currency } from '@/clients';
import { useToUah } from '@/hooks/useToUah';
import { buildAllocations, sumAmounts } from '@/lib/allocation';
import { fromMinorUnits } from '@/lib/money';

interface BreakdownCategory<TCategory extends string> {
  category: TCategory;
  barClassName: string;
}

interface BreakdownItem<TCategory extends string> {
  category: TCategory;
  currency: Currency;
  balance: number;
}

export const useBreakdown = <TCategory extends string>(
  categories: BreakdownCategory<TCategory>[],
  items: BreakdownItem<TCategory>[] | undefined,
  getLabel: (category: TCategory) => string
) => {
  const toUah = useToUah();

  const uahAmounts = (items ?? []).map(item => toUah(fromMinorUnits(item.balance), item.currency));
  const total = items ? sumAmounts(uahAmounts) : undefined;
  const allocations = buildAllocations(
    categories,
    (items ?? []).map((item, index) => ({ category: item.category, uahAmount: uahAmounts[index] ?? 0 })),
    getLabel
  );

  return { uahAmounts, total, allocations };
};
