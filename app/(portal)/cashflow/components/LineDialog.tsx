'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { useEffect, useMemo } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod';

import { CASHFLOW_TYPES, getTypeConfig } from '@/app/(portal)/cashflow/categories';
import { CashflowCategory, CashflowService, CashflowType, Currency } from '@/clients';
import type { CashflowLineResponse, CreateCashflowLineRequest, UpdateCashflowLineRequest } from '@/clients';
import CurrencySwitch from '@/components/CurrencySwitch';
import { FormDialog, createSubmitHandler } from '@/components/FormDialog';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { entities } from '@/lib/entities';
import { toMinorUnits } from '@/lib/money';
import { getDefaultDate, getMonthEnd, getMonthStart } from '@/lib/month';

interface LineDialogProps {
  open: boolean;
  onClose: () => void;
  month: string;
  line?: CashflowLineResponse;
}

const buildSchema = (month: string, isEditing: boolean) =>
  z
    .object({
      type: z.enum(CashflowType),
      category: z.enum(CashflowCategory),
      name: z.string().trim().min(1, 'required').max(100),
      currency: z.enum(Currency),
      amount: z.number('required'),
      date: z.string(),
    })
    .superRefine((values, ctx) => {
      if (isEditing) return;
      if (values.amount <= 0) ctx.addIssue({ code: 'custom', path: ['amount'], message: 'positiveAmount' });
      if (!values.date.startsWith(month)) ctx.addIssue({ code: 'custom', path: ['date'], message: 'dateOutsideMonth' });
    });

type LineFormValues = z.infer<ReturnType<typeof buildSchema>>;

const getEmptyValues = (month: string): LineFormValues => ({
  type: CashflowType.EXPENSE,
  category: CashflowCategory.HOUSING,
  name: '',
  currency: Currency.UAH,
  amount: 0,
  date: getDefaultDate(month),
});

export default function LineDialog({ open, onClose, month, line }: LineDialogProps) {
  const t = useTranslations('cashflow.dialog');
  const tValidation = useTranslations('common.validation');
  const queryClient = useQueryClient();
  const invalidateLines = () => queryClient.invalidateQueries({ queryKey: [entities.cashflow] });
  const schema = useMemo(() => buildSchema(month, !!line), [month, line]);

  const {
    control,
    handleSubmit,
    register,
    reset,
    setValue,
    formState: { errors },
  } = useForm<LineFormValues>({
    resolver: zodResolver(schema),
    defaultValues: getEmptyValues(month),
  });

  const selectedType = useWatch({ control, name: 'type' });

  useEffect(() => {
    if (!open) return;
    reset(
      line
        ? {
            ...getEmptyValues(month),
            type: line.type,
            category: line.category,
            name: line.name,
            currency: line.currency,
          }
        : getEmptyValues(month)
    );
  }, [open, line, month, reset]);

  const showError = () => toast.error(t('error'));

  const createMutation = useMutation({
    mutationFn: (body: CreateCashflowLineRequest) => CashflowService.createLine(body),
    onSuccess: invalidateLines,
    onError: showError,
  });

  const updateMutation = useMutation({
    mutationFn: (body: UpdateCashflowLineRequest) => CashflowService.updateLine(line!.id, body),
    onSuccess: invalidateLines,
    onError: showError,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => CashflowService.deleteLine(id),
    onSuccess: invalidateLines,
    onError: showError,
  });

  const onSubmit = async (values: LineFormValues) => {
    if (line) {
      await updateMutation.mutateAsync({ name: values.name, category: values.category });
      return;
    }
    await createMutation.mutateAsync({
      type: values.type,
      category: values.category,
      name: values.name,
      currency: values.currency,
      month,
      amount: toMinorUnits(values.amount),
      date: values.date,
    });
  };

  return (
    <FormDialog
      open={open}
      onClose={onClose}
      title={line ? t('editTitle') : t('addTitle')}
      description={line ? t('editHint') : t('addHint')}
      acceptText={line ? t('save') : t('add')}
      onDelete={line ? () => deleteMutation.mutateAsync(line.id) : undefined}
      submittedCb={createSubmitHandler(handleSubmit, onSubmit)}
    >
      {!line && (
        <Controller
          control={control}
          name="type"
          render={({ field }) => (
            <div className="grid h-10.5 grid-cols-2 rounded-lg bg-muted p-0.75">
              {CASHFLOW_TYPES.map(({ type, categories }) => (
                <Button
                  key={type}
                  type="button"
                  variant="segment"
                  aria-pressed={field.value === type}
                  onClick={() => {
                    field.onChange(type);
                    setValue('category', categories[0].category);
                  }}
                >
                  {t(`types.${type}`)}
                </Button>
              ))}
            </div>
          )}
        />
      )}

      <Field>
        <FieldLabel>{t('fields.category')}</FieldLabel>
        <Controller
          control={control}
          name="category"
          render={({ field }) => (
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
              {getTypeConfig(selectedType).categories.map(({ category, icon: Icon }) => (
                <Button
                  key={category}
                  type="button"
                  variant="option"
                  size="tile"
                  aria-pressed={field.value === category}
                  onClick={() => field.onChange(category)}
                >
                  <Icon className="size-4.5" strokeWidth={1.8} />
                  {t(`categories.${category}`)}
                </Button>
              ))}
            </div>
          )}
        />
      </Field>

      <Field data-invalid={!!errors.name}>
        <FieldLabel htmlFor="line-name">{t('fields.name')}</FieldLabel>
        <Input
          id="line-name"
          autoComplete="off"
          placeholder={
            selectedType === CashflowType.INCOME ? t('fields.incomePlaceholder') : t('fields.expensePlaceholder')
          }
          aria-invalid={!!errors.name}
          className="h-10.5 rounded-lg px-3"
          {...register('name')}
        />
        <FieldError>{errors.name?.message && tValidation(errors.name.message)}</FieldError>
      </Field>

      {!line && (
        <>
          <Field data-invalid={!!errors.amount}>
            <FieldLabel htmlFor="line-amount">{t('fields.amount')}</FieldLabel>
            <div className="flex flex-col gap-2.5 lg:flex-row">
              <Controller
                control={control}
                name="currency"
                render={({ field }) => <CurrencySwitch value={field.value} onChange={field.onChange} />}
              />
              <Input
                id="line-amount"
                type="number"
                inputMode="decimal"
                step="0.01"
                min="0"
                placeholder="0.00"
                aria-invalid={!!errors.amount}
                className="h-10.5 rounded-lg px-3"
                {...register('amount', { valueAsNumber: true })}
              />
            </div>
            <FieldError>{errors.amount?.message && tValidation(errors.amount.message)}</FieldError>
          </Field>

          <Field data-invalid={!!errors.date}>
            <FieldLabel htmlFor="line-date">{t('fields.date')}</FieldLabel>
            <Input
              id="line-date"
              type="date"
              min={getMonthStart(month)}
              max={getMonthEnd(month)}
              aria-invalid={!!errors.date}
              className="h-10.5 rounded-lg px-3"
              {...register('date')}
            />
            <FieldError>{errors.date?.message && tValidation(errors.date.message)}</FieldError>
          </Field>
        </>
      )}
    </FormDialog>
  );
}
