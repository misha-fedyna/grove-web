'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';

import type { LucideIcon } from 'lucide-react';

interface SidebarNavItemProps {
  href: string;
  icon: LucideIcon;
  label: string;
}

export function SidebarNavItem({ href, icon: Icon, label }: SidebarNavItemProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'flex h-10 items-center gap-3 rounded-lg px-3.5 text-sm font-medium whitespace-nowrap text-grove-mint transition-colors hover:bg-white/5 hover:text-white',
        isActive && 'bg-grove-forest-active text-white hover:bg-grove-forest-active'
      )}
    >
      <Icon className={cn('size-4.5 text-grove-mint-muted', isActive && 'text-grove-sand')} strokeWidth={1.8} />
      {label}
    </Link>
  );
}
