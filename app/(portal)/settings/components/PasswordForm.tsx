'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod';

import PasswordInput from '@/components/PasswordInput';
import PasswordStrength from '@/components/PasswordStrength';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { PASSWORD_RULES } from '@/lib/constants';
import { createClient } from '@/lib/supabase/client';

import type { AuthError } from '@supabase/supabase-js';

const passwordSchema = z
  .object({
    newPassword: z.string().refine(value => PASSWORD_RULES.every(rule => rule.test(value)), 'weakPassword'),
    confirmPassword: z.string().min(1, 'required'),
  })
  .refine(values => values.newPassword === values.confirmPassword, {
    message: 'passwordsMismatch',
    path: ['confirmPassword'],
  });

type PasswordFormValues = z.infer<typeof passwordSchema>;

export default function PasswordForm() {
  const t = useTranslations('settings.passwordForm');
  const tValidation = useTranslations('common.validation');

  const {
    register,
    reset,
    control,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { newPassword: '', confirmPassword: '' },
  });

  const newPassword = useWatch({ control, name: 'newPassword' });

  const updateMutation = useMutation({
    mutationFn: async (password: string) => {
      const { error } = await createClient().auth.updateUser({ password });
      if (error) throw error;
    },
    onSuccess: () => {
      reset();
      toast.success(t('updated'));
    },
    onError: (error: AuthError) => toast.error(t.has(`errors.${error.code}`) ? t(`errors.${error.code}`) : t('error')),
  });

  return (
    <form onSubmit={handleSubmit(values => updateMutation.mutate(values.newPassword))} noValidate>
      <FieldGroup>
        <Field data-invalid={!!errors.newPassword}>
          <FieldLabel htmlFor="password-new">{t('fields.newPassword')}</FieldLabel>
          <PasswordInput
            id="password-new"
            inputSize="lg"
            autoComplete="new-password"
            aria-invalid={!!errors.newPassword}
            {...register('newPassword')}
          />
          <PasswordStrength password={newPassword} />
          <FieldError>{errors.newPassword?.message && tValidation(errors.newPassword.message)}</FieldError>
        </Field>
        <Field data-invalid={!!errors.confirmPassword}>
          <FieldLabel htmlFor="password-confirm">{t('fields.confirmPassword')}</FieldLabel>
          <PasswordInput
            id="password-confirm"
            inputSize="lg"
            autoComplete="new-password"
            aria-invalid={!!errors.confirmPassword}
            {...register('confirmPassword')}
          />
          <FieldError>{errors.confirmPassword?.message && tValidation(errors.confirmPassword.message)}</FieldError>
        </Field>
      </FieldGroup>
      <div className="mt-5.5 flex justify-end">
        <Button
          type="submit"
          size="action"
          disabled={!isDirty || updateMutation.isPending}
          className="flex-1 lg:flex-none"
        >
          {t('update')}
        </Button>
      </div>
    </form>
  );
}
