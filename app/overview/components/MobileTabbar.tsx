'use client';

import { Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { tabbarItems } from '@/lib/navItems';
import { cn } from '@/lib/utils';

const tabClassName =
  'h-full flex-col gap-1 rounded-none text-xs text-muted-foreground hover:bg-transparent hover:text-muted-foreground';

export default function MobileTabbar() {
  const t = useTranslations('common.navigation');
  const pathname = usePathname();

  return (
    <nav
      aria-label={t('mobileNav')}
      className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="grid h-16 auto-cols-fr grid-flow-col">
        {tabbarItems.map(item => {
          const isActive = pathname === item.href;
          return (
            <Button
              key={item.href}
              variant="ghost"
              className={cn(tabClassName, isActive && 'text-grove-forest hover:text-grove-forest')}
              asChild
            >
              <Link href={item.href} aria-current={isActive ? 'page' : undefined}>
                <item.icon className={cn('size-5.5', isActive && 'text-grove-growth')} strokeWidth={1.8} />
                {t(item.labelKey)}
              </Link>
            </Button>
          );
        })}
        <Button variant="ghost" className={tabClassName}>
          <Menu className="size-5.5" strokeWidth={1.8} />
          {t('more')}
        </Button>
      </div>
    </nav>
  );
}
