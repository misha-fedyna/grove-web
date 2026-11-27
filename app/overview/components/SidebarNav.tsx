'use client';

import { useTranslations } from 'next-intl';
import { Fragment } from 'react';

import { Separator } from '@/components/ui/separator';
import { moreItems, navItems } from '@/lib/navItems';

import { SidebarNavItem } from './SidebarNavItem';

const itemsByVariant = {
  sidebar: navItems,
  more: moreItems,
};

interface SidebarNavProps {
  variant: keyof typeof itemsByVariant;
}

export function SidebarNav({ variant }: SidebarNavProps) {
  const t = useTranslations('common.navigation');
  const items = itemsByVariant[variant];
  const showSeparators = variant === 'sidebar';

  return (
    <nav className="mt-4 flex flex-col gap-1 lg:mt-9">
      {items.map(item => (
        <Fragment key={item.href}>
          {showSeparators && item.separatorBefore && <Separator className="mx-2 my-3.5 w-auto bg-white/8" />}
          <SidebarNavItem href={item.href} icon={item.icon} label={t(item.labelKey)} />
        </Fragment>
      ))}
    </nav>
  );
}
