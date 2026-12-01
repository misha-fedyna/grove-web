'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod';

import { ProfileService } from '@/clients';
import type { ProfileResponse, UpdateProfileRequest } from '@/clients';
import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useMe } from '@/hooks/useMe';
import { entities } from '@/lib/entities';

const profileSchema = z.object({
  firstName: z.string().trim().min(1, 'required').max(100),
  lastName: z.string().trim().min(1, 'required').max(100),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ProfileForm() {
  const { data } = useMe();
  const t = useTranslations('settings.profileForm');
  const tValidation = useTranslations('common.validation');
  const queryClient = useQueryClient();

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { firstName: '', lastName: '' },
  });

  const resetToProfile = (profile: ProfileResponse) =>
    reset({ firstName: profile.firstName, lastName: profile.lastName });

  useEffect(() => {
    if (data) reset({ firstName: data.firstName, lastName: data.lastName });
  }, [data, reset]);

  const updateMutation = useMutation({
    mutationFn: (body: UpdateProfileRequest) => ProfileService.updateProfile(body),
    onSuccess: profile => {
      queryClient.setQueryData([entities.me], profile);
      resetToProfile(profile);
      toast.success(t('saved'));
    },
    onError: () => toast.error(t('error')),
  });

  return (
    <form onSubmit={handleSubmit(values => updateMutation.mutate(values))} noValidate>
      <div>
        <div className="grid grid-cols-2 gap-3">
          <Field className="mt-4.5" data-invalid={!!errors.firstName}>
            <FieldLabel htmlFor="profile-first-name">{t('fields.firstName')}</FieldLabel>
            <Input
              id="profile-first-name"
              autoComplete="given-name"
              aria-invalid={!!errors.firstName}
              inputSize="lg"
              {...register('firstName')}
            />
            <FieldError>{errors.firstName?.message && tValidation(errors.firstName.message)}</FieldError>
          </Field>
          <Field className="mt-4.5" data-invalid={!!errors.lastName}>
            <FieldLabel htmlFor="profile-last-name">{t('fields.lastName')}</FieldLabel>
            <Input
              id="profile-last-name"
              autoComplete="family-name"
              aria-invalid={!!errors.lastName}
              inputSize="lg"
              {...register('lastName')}
            />
            <FieldError>{errors.lastName?.message && tValidation(errors.lastName.message)}</FieldError>
          </Field>
        </div>
        <Field className="mt-4.5">
          <FieldLabel htmlFor="profile-email">{t('fields.email')}</FieldLabel>
          <Input
            id="profile-email"
            value={data?.email ?? ''}
            readOnly
            disabled
            inputSize="lg"
            className="disabled:bg-background disabled:text-muted-foreground disabled:opacity-100"
          />
          <FieldDescription>{t('fields.emailHint')}</FieldDescription>
        </Field>
      </div>
      <div className="mt-5.5 flex justify-end gap-2.5">
        <Button
          type="button"
          variant="outline"
          size="action"
          disabled={!isDirty || updateMutation.isPending}
          onClick={() => data && resetToProfile(data)}
          className="flex-1 lg:flex-none"
        >
          {t('cancel')}
        </Button>
        <Button
          type="submit"
          size="action"
          disabled={!isDirty || updateMutation.isPending}
          className="flex-1 lg:flex-none"
        >
          {t('save')}
        </Button>
      </div>
    </form>
  );
}
