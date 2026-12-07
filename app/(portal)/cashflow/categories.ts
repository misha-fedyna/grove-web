import {
  Briefcase,
  Car,
  Coins,
  Ellipsis,
  Heart,
  House,
  Laptop,
  ShoppingBag,
  ShoppingCart,
  Ticket,
  Zap,
} from 'lucide-react';

import { CashflowCategory, CashflowType } from '@/clients';

import type { LucideIcon } from 'lucide-react';

interface CashflowCategoryConfig {
  category: CashflowCategory;
  icon: LucideIcon;
}

interface CashflowTypeConfig {
  type: CashflowType;
  tileClassName: string;
  categories: CashflowCategoryConfig[];
}

export const CASHFLOW_TYPES: CashflowTypeConfig[] = [
  {
    type: CashflowType.INCOME,
    tileClassName: 'bg-grove-growth/10 text-grove-growth',
    categories: [
      { category: CashflowCategory.SALARY, icon: Briefcase },
      { category: CashflowCategory.FREELANCE, icon: Laptop },
      { category: CashflowCategory.RENTAL, icon: House },
      { category: CashflowCategory.OTHER_INCOME, icon: Coins },
    ],
  },
  {
    type: CashflowType.EXPENSE,
    tileClassName: 'bg-grove-terracotta/15 text-grove-terracotta-dark',
    categories: [
      { category: CashflowCategory.HOUSING, icon: House },
      { category: CashflowCategory.FOOD, icon: ShoppingCart },
      { category: CashflowCategory.TRANSPORT, icon: Car },
      { category: CashflowCategory.UTILITIES, icon: Zap },
      { category: CashflowCategory.HEALTH, icon: Heart },
      { category: CashflowCategory.SHOPPING, icon: ShoppingBag },
      { category: CashflowCategory.LEISURE, icon: Ticket },
      { category: CashflowCategory.OTHER_EXPENSE, icon: Ellipsis },
    ],
  },
];

export const getTypeConfig = (type: CashflowType) => CASHFLOW_TYPES.find(config => config.type === type)!;

export const getCategoryIcon = (type: CashflowType, category: CashflowCategory) =>
  getTypeConfig(type).categories.find(config => config.category === category)?.icon ?? Ellipsis;
