'use client';

import { useTranslations } from 'next-intl';
import { Fragment } from 'react';

import { Separator } from '@/components/ui/separator';
import { navItems } from '@/lib/navItems';

import { SidebarNavItem } from './SidebarNavItem';

export function SidebarNav() {
  const t = useTranslations('common.navigation');

  return (
    <nav className="mt-9 flex flex-col gap-1">
      {navItems.map(item => (
        <Fragment key={item.href}>
          {item.separatorBefore && <Separator className="mx-2 my-3.5 w-auto bg-white/8" />}
          <SidebarNavItem href={item.href} icon={item.icon} label={t(item.labelKey)} />
        </Fragment>
      ))}
    </nav>
  );
}
