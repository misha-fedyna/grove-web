'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Typography } from '@/components/ui/typography';

import AuthHeader from './AuthHeader';
import PasswordInput from './PasswordInput';

const logInSchema = z.object({
  email: z.email('invalidEmail'),
  password: z.string().min(1, 'required'),
  remember: z.boolean(),
});

type LogInValues = z.infer<typeof logInSchema>;

export default function LoginForm() {
  const t = useTranslations('auth');
  const tValidation = useTranslations('common.validation');
  const form = useForm<LogInValues>({
    resolver: zodResolver(logInSchema),
    defaultValues: { email: '', password: '', remember: false },
  });

  const { errors } = form.formState;

  return (
    <form noValidate onSubmit={form.handleSubmit(values => console.log(values))}>
      <FieldGroup>
        <AuthHeader title={t('logIn.headline')} description={t('logIn.description')} />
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
          <div className="flex justify-between">
            <FieldLabel htmlFor="password">{t('fields.password')}</FieldLabel>
            <Button variant="link" size="xs" asChild>
              <Link href="#">{t('logIn.forgotPassword')}</Link>
            </Button>
          </div>
          <PasswordInput
            id="password"
            inputSize="lg"
            autoComplete="current-password"
            placeholder={t('fields.passwordPlaceholder')}
            aria-invalid={!!errors.password}
            {...form.register('password')}
          />
          <FieldError>{errors.password?.message && tValidation(errors.password.message)}</FieldError>
        </Field>
        <Field orientation="horizontal">
          <Controller
            control={form.control}
            name="remember"
            render={({ field }) => (
              <Checkbox id="remember" name={field.name} checked={field.value} onCheckedChange={field.onChange} />
            )}
          />
          <FieldLabel htmlFor="remember" className="font-normal text-muted-foreground">
            {t('logIn.rememberMe')}
          </FieldLabel>
        </Field>
        <Button size="xl" type="submit">
          {t('logIn.submit')}
        </Button>
        <Typography className="text-center" variant="subtle">
          {t('security')}
        </Typography>
      </FieldGroup>
    </form>
  );
}
