'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';

import PasswordInput from '@/components/PasswordInput';
import PasswordStrength from '@/components/PasswordStrength';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { PASSWORD_RULES } from '@/lib/constants';
import { appPaths } from '@/lib/routesConfig';
import { createClient } from '@/lib/supabase/client';

import AuthHeader from './AuthHeader';

const signUpSchema = z.object({
  firstName: z.string().trim().min(1, 'required'),
  lastName: z.string().trim().min(1, 'required'),
  email: z.email('invalidEmail'),
  password: z.string().refine(value => PASSWORD_RULES.every(rule => rule.test(value)), 'weakPassword'),
  terms: z.boolean().refine(Boolean, 'acceptTerms'),
});

type SignUpValues = z.infer<typeof signUpSchema>;

const bold = (chunks: React.ReactNode) => <strong className="font-semibold text-foreground">{chunks}</strong>;

export default function SignUpForm() {
  const t = useTranslations('auth');
  const tValidation = useTranslations('common.validation');
  const router = useRouter();
  const form = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { firstName: '', lastName: '', email: '', password: '', terms: false },
  });

  const { errors } = form.formState;
  const password = useWatch({ control: form.control, name: 'password' });

  const onSubmit = async (values: SignUpValues) => {
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: { first_name: values.firstName, last_name: values.lastName },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      form.setError('root', { message: t.has(`errors.${error.code}`) ? error.code : 'unknown' });
      return;
    }

    router.push(appPaths.overview);
  };

  return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        <AuthHeader title={t('signUp.headline')} description={t('signUp.description')} />
        <div className="flex gap-2">
          <Field data-invalid={!!errors.firstName}>
            <FieldLabel htmlFor="firstName">{t('fields.firstName')}</FieldLabel>
            <Input
              id="firstName"
              type="text"
              inputSize="lg"
              autoComplete="given-name"
              placeholder={t('fields.firstNamePlaceholder')}
              required
              aria-invalid={!!errors.firstName}
              {...form.register('firstName')}
            />
            <FieldError>{errors.firstName?.message && tValidation(errors.firstName.message)}</FieldError>
          </Field>
          <Field data-invalid={!!errors.lastName}>
            <FieldLabel htmlFor="lastName">{t('fields.lastName')}</FieldLabel>
            <Input
              id="lastName"
              type="text"
              inputSize="lg"
              autoComplete="family-name"
              placeholder={t('fields.lastNamePlaceholder')}
              required
              aria-invalid={!!errors.lastName}
              {...form.register('lastName')}
            />
            <FieldError>{errors.lastName?.message && tValidation(errors.lastName.message)}</FieldError>
          </Field>
        </div>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="email">{t('fields.email')}</FieldLabel>
          <Input
            id="email"
            type="email"
            inputSize="lg"
            autoComplete="email"
            placeholder={t('fields.emailPlaceholder')}
            required
            aria-invalid={!!errors.email}
            {...form.register('email')}
          />
          <FieldError>{errors.email?.message && tValidation(errors.email.message)}</FieldError>
        </Field>
        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="password">{t('fields.password')}</FieldLabel>
          <PasswordInput
            id="password"
            inputSize="lg"
            autoComplete="new-password"
            placeholder={t('fields.passwordPlaceholder')}
            aria-invalid={!!errors.password}
            {...form.register('password')}
          />

          <PasswordStrength password={password} />
          <FieldError>{errors.password?.message && tValidation(errors.password.message)}</FieldError>
        </Field>
        <Field data-invalid={!!errors.terms}>
          <Field orientation="horizontal">
            <Controller
              control={form.control}
              name="terms"
              render={({ field }) => (
                <Checkbox
                  id="terms"
                  name={field.name}
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  aria-invalid={!!errors.terms}
                />
              )}
            />
            <FieldLabel htmlFor="terms" className="block font-normal text-muted-foreground">
              {t.rich('signUp.agreeToTerms', { terms: bold, privacy: bold })}
            </FieldLabel>
          </Field>
          <FieldError>{errors.terms?.message && tValidation(errors.terms.message)}</FieldError>
        </Field>
        <FieldError>{errors.root?.message && t(`errors.${errors.root.message}`)}</FieldError>
        <Button size="xl" type="submit" disabled={form.formState.isSubmitting}>
          {t('signUp.submit')}
        </Button>
      </FieldGroup>
    </form>
  );
}
