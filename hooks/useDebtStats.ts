'use client';

import type { DebtResponse } from '@/clients';
import { useToUah } from '@/hooks/useToUah';
import { sumAmounts } from '@/lib/allocation';
import { fromBasisPoints, fromMinorUnits } from '@/lib/money';

export const useDebtStats = (debts: DebtResponse[], uahAmounts: (number | undefined)[]) => {
  const toUah = useToUah();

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

  return { monthlyPayments, averageRate };
};
