import { useQuery } from '@tanstack/react-query';

import { CashflowService } from '@/clients';
import { entities } from '@/lib/entities';

export const useCashflowLines = (month: string) =>
  useQuery({ queryKey: [entities.cashflow, month], queryFn: () => CashflowService.getLines(month) });
