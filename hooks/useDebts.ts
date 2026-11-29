import { useQuery } from '@tanstack/react-query';

import { DebtsService } from '@/clients';
import { entities } from '@/lib/entities';

export const useDebts = () => useQuery({ queryKey: [entities.debts], queryFn: () => DebtsService.getDebts() });
