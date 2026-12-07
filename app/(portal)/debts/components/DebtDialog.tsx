'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod';

import { DEBT_CATEGORIES } from '@/app/(portal)/debts/categories';
import { Currency, DebtCategory, DebtKind, DebtsService } from '@/clients';
import type { CreateDebtRequest, DebtResponse, UpdateDebtRequest } from '@/clients';
import CurrencySwitch from '@/components/CurrencySwitch';
import { FormDialog, createSubmitHandler } from '@/components/FormDialog';
import InfoHint from '@/components/InfoHint';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input-group';
import { entities } from '@/lib/entities';
import { fromBasisPoints, fromMinorUnits, toBasisPoints, toMinorUnits } from '@/lib/money';

interface DebtDialogProps {
  open: boolean;
  onClose: () => void;
  debt?: DebtResponse;
}

const debtSchema = z.object({
  category: z.enum(DebtCategory),
  kind: z.enum(DebtKind),
  name: z.string().trim().min(1, 'required').max(100),
  currency: z.enum(Currency),
  balance: z.number('required').min(0, 'negativeAmount'),
  interestRate: z.number().min(0, 'negativeAmount').nullable(),
  monthlyPayment: z.number().min(0, 'negativeAmount').nullable(),
});

type DebtFormValues = z.infer<typeof debtSchema>;

const emptyValues: DebtFormValues = {
  category: DebtCategory.CREDIT_CARDS,
  kind: DebtKind.CREDIT_CARD,
  name: '',
  currency: Currency.UAH,
  balance: 0,
  interestRate: null,
  monthlyPayment: null,
};

const toOptionalNumber = (value: string) => (value === '' ? null : Number(value));

export default function DebtDialog({ open, onClose, debt }: DebtDialogProps) {
  const t = useTranslations('debts.dialog');
  const tValidation = useTranslations('common.validation');

  const queryClient = useQueryClient();
  const invalidateDebts = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: [entities.debts] }),
      queryClient.invalidateQueries({ queryKey: [entities.cashflow, 'debtPayments'] }),
    ]);

  const {
    control,
    handleSubmit,
    register,
    reset,
    setValue,
    formState: { errors },
  } = useForm<DebtFormValues>({
    resolver: zodResolver(debtSchema),
    defaultValues: emptyValues,
  });

  const selectedCategory = useWatch({ control, name: 'category' });
  const selectedCurrency = useWatch({ control, name: 'currency' });
  const kindOptions = DEBT_CATEGORIES.find(item => item.category === selectedCategory)?.kinds ?? [];

  useEffect(() => {
    if (!open) return;
    reset(
      debt
        ? {
            category: debt.category,
            kind: debt.kind,
            name: debt.name,
            currency: debt.currency,
            balance: fromMinorUnits(debt.balance),
            interestRate: debt.interestRate == null ? null : fromBasisPoints(debt.interestRate),
            monthlyPayment: debt.monthlyPayment == null ? null : fromMinorUnits(debt.monthlyPayment),
          }
        : emptyValues
    );
  }, [open, debt, reset]);

  const showError = () => toast.error(t('error'));

  const createMutation = useMutation({
    mutationFn: (body: CreateDebtRequest) => DebtsService.createDebt(body),
    onSuccess: invalidateDebts,
    onError: showError,
  });

  const updateMutation = useMutation({
    mutationFn: (body: UpdateDebtRequest) => DebtsService.updateDebt(debt!.id, body),
    onSuccess: invalidateDebts,
    onError: showError,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => DebtsService.deleteDebt(id),
    onSuccess: invalidateDebts,
    onError: showError,
  });

  const onSubmit = async (values: DebtFormValues) => {
    const body = {
      name: values.name,
      kind: values.kind,
      currency: values.currency,
      balance: toMinorUnits(values.balance),
      interestRate: values.interestRate === null ? null : toBasisPoints(values.interestRate),
      monthlyPayment: values.monthlyPayment === null ? null : toMinorUnits(values.monthlyPayment),
    };
    if (debt) {
      await updateMutation.mutateAsync(body);
    } else {
      await createMutation.mutateAsync(body);
    }
  };

  return (
    <FormDialog
      open={open}
      onClose={onClose}
      title={debt ? t('editTitle') : t('addTitle')}
      description={debt ? t('editHint') : t('addHint')}
      acceptText={debt ? t('save') : t('add')}
      onDelete={debt ? () => deleteMutation.mutateAsync(debt.id) : undefined}
      submittedCb={createSubmitHandler(handleSubmit, onSubmit)}
    >
      <Field>
        <FieldLabel>{t('fields.type')}</FieldLabel>
        <Controller
          control={control}
          name="category"
          render={({ field }) => (
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
              {DEBT_CATEGORIES.map(({ category, icon: Icon, kinds }) => (
                <Button
                  key={category}
                  type="button"
                  variant="option"
                  size="tile"
                  aria-pressed={field.value === category}
                  onClick={() => {
                    field.onChange(category);
                    setValue('kind', kinds[0]);
                  }}
                >
                  <Icon className="size-4.5" strokeWidth={1.8} />
                  {t(`categories.${category}`)}
                </Button>
              ))}
            </div>
          )}
        />
      </Field>

      {kindOptions.length > 1 && (
        <Field>
          <FieldLabel>{t('fields.kind')}</FieldLabel>
          <Controller
            control={control}
            name="kind"
            render={({ field }) => (
              <div className="flex flex-wrap gap-2">
                {kindOptions.map(kind => (
                  <Button
                    key={kind}
                    type="button"
                    variant="option"
                    size="chip"
                    aria-pressed={field.value === kind}
                    onClick={() => field.onChange(kind)}
                  >
                    {t(`kinds.${kind}`)}
                  </Button>
                ))}
              </div>
            )}
          />
        </Field>
      )}

      <Field data-invalid={!!errors.name}>
        <FieldLabel htmlFor="debt-name">{t('fields.name')}</FieldLabel>
        <Input
          id="debt-name"
          autoComplete="off"
          placeholder={t('fields.namePlaceholder')}
          aria-invalid={!!errors.name}
          className="h-10.5 rounded-lg px-3"
          {...register('name')}
        />
        <FieldError>{errors.name?.message && tValidation(errors.name.message)}</FieldError>
      </Field>

      <Field data-invalid={!!errors.balance}>
        <FieldLabel htmlFor="debt-balance">{t('fields.balance')}</FieldLabel>
        <div className="flex flex-col gap-2.5 lg:flex-row">
          <Controller
            control={control}
            name="currency"
            render={({ field }) => <CurrencySwitch value={field.value} onChange={field.onChange} />}
          />
          <Input
            id="debt-balance"
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0"
            placeholder="0.00"
            aria-invalid={!!errors.balance}
            className="h-10.5 rounded-lg px-3"
            {...register('balance', { valueAsNumber: true })}
          />
        </div>
        <FieldError>{errors.balance?.message && tValidation(errors.balance.message)}</FieldError>
      </Field>

      <div className="grid grid-cols-2 gap-2.5">
        <Field data-invalid={!!errors.interestRate}>
          <div className="flex items-center gap-1">
            <FieldLabel htmlFor="debt-rate">{t('fields.interestRate')}</FieldLabel>
            <InfoHint label={t('fields.interestRateHintLabel')}>{t('fields.interestRateHint')}</InfoHint>
          </div>
          <InputGroup className="h-10.5 rounded-lg">
            <InputGroupInput
              id="debt-rate"
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0"
              placeholder="0"
              aria-invalid={!!errors.interestRate}
              {...register('interestRate', { setValueAs: toOptionalNumber })}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupText>%</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
          <FieldError>{errors.interestRate?.message && tValidation(errors.interestRate.message)}</FieldError>
        </Field>

        <Field data-invalid={!!errors.monthlyPayment}>
          <FieldLabel htmlFor="debt-payment">{t('fields.monthlyPayment')}</FieldLabel>
          <InputGroup className="h-10.5 rounded-lg">
            <InputGroupInput
              id="debt-payment"
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0"
              placeholder="0.00"
              aria-invalid={!!errors.monthlyPayment}
              {...register('monthlyPayment', { setValueAs: toOptionalNumber })}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupText>{selectedCurrency}</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
          <FieldError>{errors.monthlyPayment?.message && tValidation(errors.monthlyPayment.message)}</FieldError>
        </Field>
      </div>
    </FormDialog>
  );
}
