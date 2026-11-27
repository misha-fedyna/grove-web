import { LayoutDashboard, Settings } from 'lucide-react';

import { appPaths } from '@/lib/routesConfig';

import type { LucideIcon } from 'lucide-react';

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
    href: 'settings',
    icon: Settings,
    labelKey: 'settings',
    inTabbar: true,
    separatorBefore: true,
  },
];

export const tabbarItems = navItems.filter(item => item.inTabbar);

export const moreItems = navItems.filter(item => !item.inTabbar);
