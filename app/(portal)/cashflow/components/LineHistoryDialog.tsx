'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Loader2, Plus, X } from 'lucide-react';
import { useFormatter, useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod';

import { getCategoryIcon, getTypeConfig } from '@/app/(portal)/cashflow/categories';
import { CashflowService, CashflowType } from '@/clients';
import type { CashflowLineResponse, CreateCashflowRecordRequest } from '@/clients';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from '@/components/ui/drawer';
import { FieldError } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input-group';
import { Typography } from '@/components/ui/typography';
import { useFormatMoney } from '@/hooks/useFormatMoney';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { entities } from '@/lib/entities';
import { fromMinorUnits, toMinorUnits } from '@/lib/money';
import { getDefaultDate, getMonthEnd, getMonthStart, toUtcDate } from '@/lib/month';
import { cn } from '@/lib/utils';

import type { LucideIcon } from 'lucide-react';

interface LineHistoryDialogProps {
  open: boolean;
  onClose: () => void;
  month: string;
  line?: CashflowLineResponse;
  onEdit: (line: CashflowLineResponse) => void;
}

const recordSchema = z.object({
  amount: z.number('required').positive('positiveAmount'),
  date: z.string().min(1, 'required'),
});

type RecordFormValues = z.infer<typeof recordSchema>;

const buttonClassName = 'h-11 flex-1 rounded-lg px-4 font-semibold lg:h-9.5 lg:flex-none';

function LineTile({ icon: Icon, className }: { icon: LucideIcon; className: string }) {
  return (
    <div className={cn('grid size-10 shrink-0 place-items-center rounded-xl', className)}>
      <Icon className="size-5" strokeWidth={1.8} />
    </div>
  );
}

export default function LineHistoryDialog({ open, onClose, month, line, onEdit }: LineHistoryDialogProps) {
  const t = useTranslations('cashflow');
  const tValidation = useTranslations('common.validation');
  const format = useFormatter();
  const formatMoney = useFormatMoney();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const queryClient = useQueryClient();
  const invalidateLines = () => queryClient.invalidateQueries({ queryKey: [entities.cashflow] });
  const showError = () => toast.error(t('history.error'));

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<RecordFormValues>({
    resolver: zodResolver(recordSchema),
    defaultValues: { date: getDefaultDate(month) },
  });

  useEffect(() => {
    if (open) reset({ date: getDefaultDate(month) });
  }, [open, month, reset]);

  const addMutation = useMutation({
    mutationFn: (body: CreateCashflowRecordRequest) => CashflowService.createRecord(line!.id, body),
    onSuccess: async () => {
      await invalidateLines();
      reset({ date: getDefaultDate(month) });
    },
    onError: showError,
  });

  const removeMutation = useMutation({
    mutationFn: (id: string) => CashflowService.deleteRecord(id),
    onSuccess: invalidateLines,
    onError: showError,
  });

  if (!line) return null;

  const monthName = format.dateTime(toUtcDate(month), { month: 'long', timeZone: 'UTC' });
  const title = line.name;
  const description = `${t(`dialog.categories.${line.category}`)} · ${format.dateTime(toUtcDate(month), {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })}`;

  const body = (
    <div className="mt-4 flex min-h-0 flex-col">
      <div className="flex items-baseline justify-between gap-3 rounded-xl border border-border/60 bg-background px-4 py-3.5">
        <Typography variant="muted" weight="medium">
          {line.type === CashflowType.INCOME
            ? t('history.received', { month: monthName })
            : t('history.spent', { month: monthName })}
        </Typography>
        <Typography variant="h6" weight="bold">
          {formatMoney(fromMinorUnits(line.total), line.currency)}
        </Typography>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(values =>
          addMutation.mutate({ amount: toMinorUnits(values.amount), date: values.date })
        )}
        className="mt-4"
      >
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-[1fr_auto_auto]">
          <InputGroup className="h-10.5 rounded-lg">
            <InputGroupInput
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0"
              placeholder="0.00"
              aria-label={t('history.amount')}
              aria-invalid={!!errors.amount}
              {...register('amount', { valueAsNumber: true })}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupText>{line.currency}</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
          <Input
            type="date"
            min={getMonthStart(month)}
            max={getMonthEnd(month)}
            aria-label={t('history.date')}
            aria-invalid={!!errors.date}
            className="h-10.5 rounded-lg px-3"
            {...register('date')}
          />
          <Button
            type="submit"
            size="action"
            disabled={addMutation.isPending}
            className="col-span-2 h-10.5 lg:col-span-1"
          >
            {addMutation.isPending ? <Loader2 className="animate-spin" /> : <Plus />}
            {t('history.add')}
          </Button>
        </div>
        <FieldError className="mt-1.5">
          {(errors.amount?.message && tValidation(errors.amount.message)) ||
            (errors.date?.message && tValidation(errors.date.message))}
        </FieldError>
      </form>

      <Typography variant="small" weight="semibold" className="mt-5 mb-1">
        {t('history.title')}
      </Typography>
      <div className="min-h-0 overflow-y-auto">
        {line.records.length === 0 && (
          <Typography variant="muted" className="py-2.5">
            {t('history.empty')}
          </Typography>
        )}
        {line.records.map(record => (
          <div key={record.id} className="flex items-center gap-3 border-t border-border/60 py-2 first:border-t-0">
            <Typography variant="muted">
              {format.dateTime(toUtcDate(record.date), { month: 'short', day: 'numeric', timeZone: 'UTC' })}
            </Typography>
            <Typography variant="small" weight="semibold" className="ml-auto">
              {formatMoney(fromMinorUnits(record.amount), line.currency)}
            </Typography>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={t('history.remove')}
              disabled={removeMutation.isPending}
              onClick={() => removeMutation.mutate(record.id)}
              className="text-muted-foreground hover:bg-destructive/5 hover:text-destructive"
            >
              <X />
            </Button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex shrink-0 gap-2.5 lg:justify-end">
        <Button type="button" variant="outline" onClick={() => onEdit(line)} className={buttonClassName}>
          {t('history.edit')}
        </Button>
        <Button type="button" onClick={onClose} className={buttonClassName}>
          {t('history.done')}
        </Button>
      </div>
    </div>
  );

  const tile = (
    <LineTile icon={getCategoryIcon(line.type, line.category)} className={getTypeConfig(line.type).tileClassName} />
  );

  const titleClassName = 'text-lg font-bold tracking-tight text-foreground';

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={isOpen => !isOpen && onClose()}>
        <DialogContent
          showCloseButton={false}
          className="flex max-h-[90vh] flex-col gap-0 rounded-2xl p-6 sm:max-w-130"
        >
          <DialogHeader className="flex-row items-center gap-3">
            {tile}
            <div className="min-w-0">
              <DialogTitle className={cn(titleClassName, 'truncate')}>{title}</DialogTitle>
              <DialogDescription>{description}</DialogDescription>
            </div>
          </DialogHeader>
          {body}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={isOpen => !isOpen && onClose()}>
      <DrawerContent className="rounded-t-2xl px-4 pb-[calc(--spacing(4)+env(safe-area-inset-bottom))]">
        <DrawerHeader className="flex-row items-center gap-3 px-0 pt-5 pb-0 text-left md:text-left">
          {tile}
          <div className="min-w-0">
            <DrawerTitle className={cn(titleClassName, 'truncate')}>{title}</DrawerTitle>
            <DrawerDescription>{description}</DrawerDescription>
          </div>
        </DrawerHeader>
        {body}
      </DrawerContent>
    </Drawer>
  );
}
