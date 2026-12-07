'use client';

import { CashflowType } from '@/clients';
import type { CashflowLineResponse } from '@/clients';
import { useToUah } from '@/hooks/useToUah';
import { sumAmounts } from '@/lib/allocation';
import { fromMinorUnits } from '@/lib/money';

export const useCashflowTotals = (lines: CashflowLineResponse[] | undefined) => {
  const toUah = useToUah();

  const uahTotals = (lines ?? []).map(line => toUah(fromMinorUnits(line.total), line.currency));
  const sumByType = (type: CashflowType) =>
    lines ? sumAmounts(uahTotals.filter((_, index) => lines[index]?.type === type)) : undefined;

  return { uahTotals, income: sumByType(CashflowType.INCOME), expenses: sumByType(CashflowType.EXPENSE) };
};
