'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Copy, Loader2, Plus } from 'lucide-react';
import { useFormatter, useTranslations } from 'next-intl';
import { toast } from 'sonner';

import { CashflowService } from '@/clients';
import { Button } from '@/components/ui/button';
import { Typography } from '@/components/ui/typography';
import { entities } from '@/lib/entities';
import { toUtcDate } from '@/lib/month';

interface MonthEmptyStateProps {
  month: string;
  previousMonth: string;
  previousCount: number;
  onAdd: () => void;
}

export default function MonthEmptyState({ month, previousMonth, previousCount, onAdd }: MonthEmptyStateProps) {
  const t = useTranslations('cashflow.monthEmpty');
  const format = useFormatter();
  const queryClient = useQueryClient();

  const formatMonthName = (value: string) => format.dateTime(toUtcDate(value), { month: 'long', timeZone: 'UTC' });
  const previous = formatMonthName(previousMonth);

  const copyMutation = useMutation({
    mutationFn: () => CashflowService.copyMonth({ from: previousMonth, to: month }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [entities.cashflow] }),
    onError: () => toast.error(t('copyError')),
  });

  return (
    <div className="flex flex-col items-center rounded-2xl border border-border bg-white px-6 py-14 text-center">
      <div className="grid size-13 place-items-center rounded-2xl bg-grove-growth/10 text-grove-growth">
        <Copy />
      </div>
      <Typography variant="h6" className="mt-4.5">
        {t('title', { month: formatMonthName(month) })}
      </Typography>
      <Typography variant="muted" className="mt-1.5 max-w-90 leading-normal">
        {t('subtitle', { previous, count: previousCount })}
      </Typography>
      <div className="mt-5 flex flex-wrap justify-center gap-2.5">
        <Button variant="outline" size="action" onClick={onAdd}>
          <Plus />
          {t('add')}
        </Button>
        <Button size="action" disabled={copyMutation.isPending} onClick={() => copyMutation.mutate()}>
          {copyMutation.isPending ? <Loader2 className="animate-spin" /> : <Copy />}
          {t('copy', { previous })}
        </Button>
      </div>
    </div>
  );
}
