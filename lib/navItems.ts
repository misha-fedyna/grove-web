import { ArrowLeftRight, CreditCard, LayoutDashboard, Settings } from 'lucide-react';
import { LucideIcon, Wallet } from 'lucide-react';

import { appPaths } from '@/lib/routesConfig';

export interface NavItem {
  href: string;
  icon: LucideIcon;
  labelKey: string;
  inTabbar?: boolean;
  separatorBefore?: boolean;
}

export const navItems: NavItem[] = [
  {
    href: appPaths.overview,
    icon: LayoutDashboard,
    labelKey: 'overview',
    inTabbar: true,
  },
  {
    href: appPaths.assets,
    icon: Wallet,
    labelKey: 'assets',
    inTabbar: true,
  },
  {
    href: appPaths.debts,
    icon: CreditCard,
    labelKey: 'debts',
    inTabbar: true,
  },
  {
    href: appPaths.cashflow,
    icon: ArrowLeftRight,
    labelKey: 'cashflow',
  },
  {
    href: appPaths.settings,
    icon: Settings,
    labelKey: 'settings',
    separatorBefore: true,
  },
];

export const tabbarItems = navItems.filter(item => item.inTabbar);

export const moreItems = navItems.filter(item => !item.inTabbar);
