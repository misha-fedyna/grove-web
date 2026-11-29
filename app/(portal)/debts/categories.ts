import { Banknote, CreditCard, House, Users } from 'lucide-react';

import { DebtCategory, DebtKind } from '@/clients';

import type { LucideIcon } from 'lucide-react';

interface DebtCategoryConfig {
  category: DebtCategory;
  icon: LucideIcon;
  kinds: DebtKind[];
  tileClassName: string;
  barClassName: string;
}

export const DEBT_CATEGORIES: DebtCategoryConfig[] = [
  {
    category: DebtCategory.CREDIT_CARDS,
    icon: CreditCard,
    kinds: [DebtKind.CREDIT_CARD, DebtKind.INSTALLMENTS],
    tileClassName: 'bg-grove-terracotta/15 text-grove-terracotta-dark',
    barClassName: 'bg-grove-terracotta',
  },
  {
    category: DebtCategory.LOANS,
    icon: Banknote,
    kinds: [DebtKind.CONSUMER_LOAN, DebtKind.CAR_LOAN, DebtKind.STUDENT_LOAN],
    tileClassName: 'bg-grove-sand/60 text-grove-forest',
    barClassName: 'bg-grove-clay',
  },
  {
    category: DebtCategory.MORTGAGE,
    icon: House,
    kinds: [DebtKind.MORTGAGE],
    tileClassName: 'bg-grove-forest/10 text-grove-forest',
    barClassName: 'bg-grove-forest',
  },
  {
    category: DebtCategory.PERSONAL,
    icon: Users,
    kinds: [DebtKind.PERSONAL_LOAN],
    tileClassName: 'bg-grove-mint/40 text-grove-forest',
    barClassName: 'bg-grove-mint-muted',
  },
];
