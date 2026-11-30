'use client';

import { ChevronRight, Plus } from 'lucide-react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

import AllocationBar from '@/app/(portal)/components/AllocationBar';
import AllocationList from '@/app/(portal)/components/AllocationList';
import type { OverviewSection } from '@/app/(portal)/overview/sections';
import { Currency } from '@/clients';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Typography } from '@/components/ui/typography';
import { useFormatMoney } from '@/hooks/useFormatMoney';
import type { Allocation } from '@/lib/allocation';
import { cn } from '@/lib/utils';

interface BreakdownCardProps {
  section: OverviewSection;
  isEmpty: boolean;
  total?: number;
  allocations: Allocation[];
}

export default function BreakdownCard({
  section: { key, href, icon: Icon, tileClassName },
  isEmpty,
  total,
  allocations,
}: BreakdownCardProps) {
  const t = useTranslations(`overview.sections.${key}`);
  const tCommon = useTranslations('overview.sections');
  const formatMoney = useFormatMoney();

  return (
    <section className="flex flex-col rounded-2xl border border-border bg-white p-4 lg:p-5">
      <div className="flex items-center gap-3">
        <div className={cn('grid size-8.5 shrink-0 place-items-center rounded-lg', tileClassName)}>
          <Icon className="size-4.5" strokeWidth={1.8} />
        </div>
        <Typography variant="small" weight="semibold">
          {t('title')}
        </Typography>
        {!isEmpty && (
          <Link
            href={href}
            className="ml-auto flex items-center gap-1 rounded-md text-sm font-semibold text-grove-growth outline-none hover:text-grove-forest focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {tCommon('viewAll')}
            <ChevronRight className="size-4" />
          </Link>
        )}
      </div>

      {isEmpty ? (
        <div className="flex flex-1 flex-col items-center justify-center pt-7 text-center">
          <Typography variant="muted" className="max-w-70 leading-normal">
            {t('empty')}
          </Typography>
          <Button asChild variant="outline" size="action" className="mt-3.5">
            <Link href={href}>
              <Plus />
              {t('add')}
            </Link>
          </Button>
        </div>
      ) : total === undefined ? (
        <>
          <Skeleton className="mt-4 h-8 w-44" />
          <Skeleton className="mt-3.5 h-2.5 w-full rounded-full" />
        </>
      ) : (
        <>
          <Typography variant="h4" weight="bold" className="mt-4">
            {formatMoney(total, Currency.UAH)}
          </Typography>
          <div className="mt-3.5">
            <AllocationBar items={allocations} />
          </div>
          <AllocationList items={allocations} />
        </>
      )}
    </section>
  );
}
