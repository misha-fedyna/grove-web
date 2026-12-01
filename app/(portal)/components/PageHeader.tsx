import { ReactNode } from 'react';

import { Skeleton } from '@/components/ui/skeleton';
import { Typography } from '@/components/ui/typography';

import CurrencyChip from './CurrencyChip';

interface PageHeaderProps {
  title?: string;
  subtitle: string;
  action?: ReactNode;
  hideChip?: boolean;
}

export default function PageHeader({ title, subtitle, action, hideChip = false }: PageHeaderProps) {
  return (
    <header className="flex flex-col items-start gap-3 pt-5 pb-4 sm:flex-row sm:items-center sm:justify-between sm:pt-6 sm:pb-5 lg:gap-4 lg:pt-7 lg:pb-6">
      <div>
        {title ? (
          <Typography variant="h3" weight="bold">
            {title}
          </Typography>
        ) : (
          <Skeleton className="h-9 w-72 bg-border" />
        )}
        <Typography variant="muted" className="mt-1">
          {subtitle}
        </Typography>
      </div>
      {hideChip || (
        <div className="flex w-full flex-wrap items-center justify-between gap-2.5 sm:w-auto">
          <CurrencyChip />
          {action}
        </div>
      )}
    </header>
  );
}
