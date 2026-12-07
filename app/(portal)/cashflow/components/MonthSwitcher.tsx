'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useFormatter, useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { Typography } from '@/components/ui/typography';
import { shiftMonth, toUtcDate } from '@/lib/month';

interface MonthSwitcherProps {
  month: string;
  canGoNext: boolean;
  onChange: (month: string) => void;
}

export default function MonthSwitcher({ month, canGoNext, onChange }: MonthSwitcherProps) {
  const t = useTranslations('cashflow.monthSwitcher');
  const format = useFormatter();

  return (
    <div className="flex">
      <div className="inline-flex items-center gap-1 rounded-lg border border-border bg-white p-0.75">
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={t('previous')}
          onClick={() => onChange(shiftMonth(month, -1))}
        >
          <ChevronLeft />
        </Button>
        <Typography variant="small" weight="semibold" className="min-w-34 text-center">
          {format.dateTime(toUtcDate(month), { month: 'long', year: 'numeric', timeZone: 'UTC' })}
        </Typography>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={t('next')}
          disabled={!canGoNext}
          onClick={() => onChange(shiftMonth(month, 1))}
        >
          <ChevronRight />
        </Button>
      </div>
    </div>
  );
}
