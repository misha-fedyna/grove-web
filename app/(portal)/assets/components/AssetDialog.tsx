'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient, useMutation } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod';

import { ASSET_CATEGORIES } from '@/app/(portal)/assets/categories';
import { AssetResponse } from '@/clients';
import { UpdateAssetRequest, CreateAssetRequest, AssetsService, AssetCategory, AssetKind, Currency } from '@/clients';
import { FormDialog, createSubmitHandler } from '@/components/FormDialog';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { entities } from '@/lib/entities';
import { cn } from '@/lib/utils';

interface AssetDialogProps {
  open: boolean;
  onClose: () => void;
  asset?: AssetResponse;
}

const assetSchema = z.object({
  category: z.enum(AssetCategory),
  kind: z.enum(AssetKind),
  name: z.string().trim().min(1, 'required').max(100),
  currency: z.enum(Currency),
  balance: z.number('required').min(0, 'negativeAmount'),
});

type AssetFormValues = z.infer<typeof assetSchema>;

const CURRENCIES = [Currency.UAH, Currency.USD, Currency.EUR];

const optionClassName =
  'cursor-pointer border border-border bg-white font-medium text-foreground transition-colors hover:bg-muted aria-pressed:border-grove-growth aria-pressed:bg-grove-growth/10 aria-pressed:text-grove-forest aria-pressed:ring-1 aria-pressed:ring-grove-growth';

const emptyValues: AssetFormValues = {
  category: AssetCategory.CASH,
  kind: AssetKind.CARD,
  name: '',
  currency: Currency.UAH,
  balance: 0,
};

export default function AssetDialog({ open, onClose, asset }: AssetDialogProps) {
  const t = useTranslations('assets.dialog');
  const tValidation = useTranslations('common.validation');

  const queryClient = useQueryClient();
  const invalidateAssets = () => queryClient.invalidateQueries({ queryKey: [entities.assets] });

  const {
    control,
    handleSubmit,
    register,
    reset,
    setValue,
    formState: { errors },
  } = useForm<AssetFormValues>({
    resolver: zodResolver(assetSchema),
    defaultValues: emptyValues,
  });

  const selectedCategory = useWatch({ control, name: 'category' });
  const kindOptions = ASSET_CATEGORIES.find(item => item.category === selectedCategory)?.kinds ?? [];

  useEffect(() => {
    if (!open) return;
    reset(
      asset
        ? {
            category: asset.category,
            kind: asset.kind,
            name: asset.name,
            currency: asset.currency,
            balance: asset.balance / 100,
          }
        : emptyValues
    );
  }, [open, asset, reset]);

  const showError = () => toast.error(t('error'));

  const createMutation = useMutation({
    mutationFn: (body: CreateAssetRequest) => AssetsService.createAsset(body),
    onSuccess: invalidateAssets,
    onError: showError,
  });

  const updateMutation = useMutation({
    mutationFn: (body: UpdateAssetRequest) => AssetsService.updateAsset(asset!.id, body),
    onSuccess: invalidateAssets,
    onError: showError,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => AssetsService.deleteAsset(id),
    onSuccess: invalidateAssets,
    onError: showError,
  });

  const onSubmit = async (values: AssetFormValues) => {
    const body = {
      name: values.name,
      kind: values.kind,
      currency: values.currency,
      balance: Math.round(values.balance * 100),
    };
    if (asset) {
      await updateMutation.mutateAsync(body);
    } else {
      await createMutation.mutateAsync(body);
    }
  };

  return (
    <FormDialog
      open={open}
      onClose={onClose}
      title={asset ? t('editTitle') : t('addTitle')}
      description={asset ? t('editHint') : t('addHint')}
      acceptText={asset ? t('save') : t('add')}
      onDelete={asset ? () => deleteMutation.mutateAsync(asset.id) : undefined}
      submittedCb={createSubmitHandler(handleSubmit, onSubmit)}
    >
      <Field>
        <FieldLabel>{t('fields.type')}</FieldLabel>
        <Controller
          control={control}
          name="category"
          render={({ field }) => (
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
              {ASSET_CATEGORIES.map(({ category, icon: Icon, kinds }) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={field.value === category}
                  onClick={() => {
                    field.onChange(category);
                    setValue('kind', kinds[0]);
                  }}
                  className={cn(
                    optionClassName,
                    'group flex h-14 items-center justify-center gap-2 rounded-xl px-1 text-sm leading-tight lg:h-18 lg:flex-col lg:gap-1.5 lg:text-center'
                  )}
                >
                  <Icon
                    className="size-4.5 text-muted-foreground group-aria-pressed:text-grove-growth"
                    strokeWidth={1.8}
                  />
                  {t(`categories.${category}`)}
                </button>
              ))}
            </div>
          )}
        />
      </Field>

      <Field>
        <FieldLabel>{t('fields.kind')}</FieldLabel>
        <Controller
          control={control}
          name="kind"
          render={({ field }) => (
            <div className="flex flex-wrap gap-2">
              {kindOptions.map(kind => (
                <button
                  key={kind}
                  type="button"
                  aria-pressed={field.value === kind}
                  onClick={() => field.onChange(kind)}
                  className={cn(optionClassName, 'h-8.5 rounded-full px-3.5 text-sm')}
                >
                  {t(`kinds.${kind}`)}
                </button>
              ))}
            </div>
          )}
        />
      </Field>

      <Field data-invalid={!!errors.name}>
        <FieldLabel htmlFor="asset-name">{t('fields.name')}</FieldLabel>
        <Input
          id="asset-name"
          autoComplete="off"
          placeholder={t('fields.namePlaceholder')}
          aria-invalid={!!errors.name}
          className="h-10.5 rounded-lg px-3"
          {...register('name')}
        />
        <FieldError>{errors.name?.message && tValidation(errors.name.message)}</FieldError>
      </Field>

      <Field data-invalid={!!errors.balance}>
        <FieldLabel htmlFor="asset-balance">{t('fields.balance')}</FieldLabel>
        <div className="flex flex-col gap-2.5 lg:flex-row">
          <Controller
            control={control}
            name="currency"
            render={({ field }) => (
              <div className="grid h-10.5 shrink-0 grid-cols-3 rounded-lg bg-muted p-0.75 lg:w-42">
                {CURRENCIES.map(currency => (
                  <button
                    key={currency}
                    type="button"
                    aria-pressed={field.value === currency}
                    onClick={() => field.onChange(currency)}
                    className="cursor-pointer rounded-md text-sm font-semibold text-muted-foreground transition-colors aria-pressed:bg-white aria-pressed:text-foreground aria-pressed:shadow-xs"
                  >
                    {currency}
                  </button>
                ))}
              </div>
            )}
          />
          <Input
            id="asset-balance"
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
    </FormDialog>
  );
}
