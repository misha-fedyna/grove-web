'use client';

import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

import type { OverviewSection } from '@/app/(portal)/overview/sections';
import { Typography } from '@/components/ui/typography';
import { cn } from '@/lib/utils';

interface OverviewWelcomeProps {
  steps: OverviewSection[];
}

export default function OverviewWelcome({ steps }: OverviewWelcomeProps) {
  const t = useTranslations('overview.welcome');

  return (
    <section className="grid items-center gap-5 rounded-2xl border border-border bg-white p-5 lg:grid-cols-2 lg:gap-8 lg:p-8">
      <div>
        <Typography variant="h5" weight="bold">
          {t('title')}
        </Typography>
        <Typography variant="muted" className="mt-2 max-w-95 leading-relaxed">
          {t('subtitle')}
        </Typography>
      </div>
      <div className="flex flex-col gap-2.5">
        {steps.map(({ key, href, icon: Icon, tileClassName }) => (
          <Link
            key={key}
            href={href}
            className="flex items-center gap-3.5 rounded-xl border border-border px-4 py-3.5 transition-colors outline-none hover:bg-muted/40 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <div className={cn('grid size-10 shrink-0 place-items-center rounded-xl', tileClassName)}>
              <Icon className="size-5" strokeWidth={1.8} />
            </div>
            <div className="min-w-0 flex-1">
              <Typography variant="small" weight="semibold" className="block">
                {t(`steps.${key}.title`)}
              </Typography>
              <Typography variant="muted" className="mt-1">
                {t(`steps.${key}.description`)}
              </Typography>
            </div>
            <ChevronRight className="size-4.5 shrink-0 text-muted-foreground" />
          </Link>
        ))}
      </div>
    </section>
  );
}
