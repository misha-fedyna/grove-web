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
import CurrencySwitch from '@/components/CurrencySwitch';
import { FormDialog, createSubmitHandler } from '@/components/FormDialog';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { entities } from '@/lib/entities';
import { fromMinorUnits, toMinorUnits } from '@/lib/money';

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
            balance: fromMinorUnits(asset.balance),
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
      balance: toMinorUnits(values.balance),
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
            render={({ field }) => <CurrencySwitch value={field.value} onChange={field.onChange} />}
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
