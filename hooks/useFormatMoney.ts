'use client';

import { useFormatter } from 'next-intl';

import type { Currency } from '@/clients';

import type { NumberFormatOptions } from 'next-intl';

export const useFormatMoney = () => {
  const format = useFormatter();

  return (value: number, currency: Currency, options?: NumberFormatOptions) =>
    format.number(value, { style: 'currency', currency, currencyDisplay: 'narrowSymbol', ...options });
};
