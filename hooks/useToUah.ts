'use client';

import { Currency } from '@/clients';
import { useCurrentRate } from '@/hooks/useCurrentRate';

export const useToUah = () => {
  const { data: rates } = useCurrentRate();

  return (amount: number, currency: Currency) => {
    if (currency === Currency.UAH) return amount;
    const rate = rates?.find(item => item.currency === currency)?.rate;
    return rate === undefined ? undefined : amount * rate;
  };
};
