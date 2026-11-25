'use client';

import { useQuery } from '@tanstack/react-query';

import { RatesService } from '@/clients';
import { entities } from '@/lib/entities';

export const useCurrentRate = () =>
  useQuery({ queryKey: [entities.rate], queryFn: () => RatesService.getCurrentRate(), staleTime: 6 * 60 * 60 * 1000 });
