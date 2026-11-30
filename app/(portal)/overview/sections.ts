import { CreditCard, Wallet } from 'lucide-react';

import { appPaths } from '@/lib/routesConfig';

import type { LucideIcon } from 'lucide-react';

export type OverviewSectionKey = 'assets' | 'debts';

export interface OverviewSection {
  key: OverviewSectionKey;
  href: string;
  icon: LucideIcon;
  tileClassName: string;
}

export const OVERVIEW_SECTIONS: Record<OverviewSectionKey, OverviewSection> = {
  assets: {
    key: 'assets',
    href: appPaths.assets,
    icon: Wallet,
    tileClassName: 'bg-grove-growth/10 text-grove-growth',
  },
  debts: {
    key: 'debts',
    href: appPaths.debts,
    icon: CreditCard,
    tileClassName: 'bg-grove-terracotta/15 text-grove-terracotta-dark',
  },
};
