import { useQuery } from '@tanstack/react-query';

import { CashflowService } from '@/clients';
import { entities } from '@/lib/entities';

export const useCashflowDebtPayments = (month: string) =>
  useQuery({
    queryKey: [entities.cashflow, 'debtPayments', month],
    queryFn: () => CashflowService.getDebtPayments(month),
  });
