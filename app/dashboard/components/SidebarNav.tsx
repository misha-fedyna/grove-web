'use client';

import { LayoutDashboard, Settings } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Fragment } from 'react/jsx-runtime';

import { Separator } from '@/components/ui/separator';
import { appPaths } from '@/lib/routesConfig';

import { SidebarNavItem } from './SidebarNavItem';

export function SidebarNav() {
  const t = useTranslations('dashboard.nav');

  const navItems = [
    {
      href: appPaths.dashboard,
      icon: LayoutDashboard,
      labelKey: 'overview',
    },
    {
      href: 'settings',
      icon: Settings,
      labelKey: 'settings',
      separatorBefore: true,
    },
  ];

  return (
    <nav className="mt-9 flex flex-col gap-1">
      {navItems.map(item => (
        <Fragment key={item.href}>
          {item.separatorBefore && <Separator className="mx-2 my-3.5 w-auto bg-white/8" />}
          <SidebarNavItem key={item.href} href={item.href} icon={item.icon} label={t(item.labelKey)} />
        </Fragment>
      ))}
    </nav>
  );
}
