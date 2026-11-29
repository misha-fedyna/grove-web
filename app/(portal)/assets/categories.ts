import { CreditCard, House, Landmark, TrendingUp } from 'lucide-react';

import { AssetCategory, AssetKind } from '@/clients';

import type { LucideIcon } from 'lucide-react';

interface AssetCategoryConfig {
  category: AssetCategory;
  icon: LucideIcon;
  kinds: AssetKind[];
  tileClassName: string;
  barClassName: string;
}

export interface Allocation {
  category: AssetCategory;
  barClassName: string;
  amount: number;
  share: number;
}

export const ASSET_CATEGORIES: AssetCategoryConfig[] = [
  {
    category: AssetCategory.CASH,
    icon: CreditCard,
    kinds: [AssetKind.CARD, AssetKind.CASH],
    tileClassName: 'bg-grove-sand/60 text-grove-forest',
    barClassName: 'bg-grove-clay',
  },
  {
    category: AssetCategory.SAVINGS,
    icon: Landmark,
    kinds: [AssetKind.SAVINGS_ACCOUNT, AssetKind.TERM_DEPOSIT],
    tileClassName: 'bg-grove-growth/10 text-grove-growth',
    barClassName: 'bg-grove-growth',
  },
  {
    category: AssetCategory.INVESTMENTS,
    icon: TrendingUp,
    kinds: [AssetKind.BROKERAGE, AssetKind.BONDS, AssetKind.CRYPTO],
    tileClassName: 'bg-grove-forest/10 text-grove-forest',
    barClassName: 'bg-grove-forest',
  },
  {
    category: AssetCategory.REAL_ESTATE,
    icon: House,
    kinds: [AssetKind.APARTMENT, AssetKind.HOUSE, AssetKind.LAND],
    tileClassName: 'bg-grove-mint/40 text-grove-forest',
    barClassName: 'bg-grove-mint-muted',
  },
];
