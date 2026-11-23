'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';

import { FieldGroup, Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { InputGroup, InputGroupInput, InputGroupAddon, InputGroupButton } from '@/components/ui/input-group';

import AuthHeader from './AuthHeader';
import PasswordStrength from './PasswordStrength';

const signUpSchema = z.object({
  password: z
    .string()
    .min(8)
    .regex(/\d/)
    .regex(/[^A-Za-z0-9]/)
    .regex(/[A-Z]/),
});

type SignUpValues = z.infer<typeof signUpSchema>;

export default function SignUpForm() {
  const t = useTranslations('auth');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const togglePasswordVisibility = () => setIsPasswordVisible(prev => !prev);
  const form = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { password: '' },
  });

  const password = useWatch({ control: form.control, name: 'password' });

  return (
    <form onSubmit={form.handleSubmit(values => console.log(values))}>
      <FieldGroup>
        <AuthHeader title={t('signUp.headline')} description={t('signUp.description')} />
        <div className="flex gap-2">
          <Field>
            <FieldLabel htmlFor="firstName">{t('fields.firstName')}</FieldLabel>
            <Input
              id="firstName"
              type="text"
              name="firstName"
              inputSize="lg"
              autoComplete="given-name"
              placeholder={t('fields.firstName')}
              required
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="lastName">{t('fields.lastName')}</FieldLabel>
            <Input
              id="lastName"
              type="text"
              name="lastName"
              inputSize="lg"
              autoComplete="family-name"
              placeholder={t('fields.lastName')}
              required
            />
          </Field>
        </div>
        <Field>
          <FieldLabel htmlFor="email">{t('fields.email')}</FieldLabel>
          <Input
            id="email"
            type="email"
            name="email"
            inputSize="lg"
            autoComplete="email"
            placeholder={t('fields.emailPlaceholder')}
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="password">{t('fields.password')}</FieldLabel>
          <InputGroup inputSize="lg">
            <InputGroupInput
              id="password"
              type={isPasswordVisible ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder={t('fields.passwordPlaceholder')}
              {...form.register('password')}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="icon-xs"
                onClick={togglePasswordVisibility}
                aria-label={isPasswordVisible ? t('fields.hidePassword') : t('fields.showPassword')}
              >
                {isPasswordVisible ? <EyeOffIcon /> : <EyeIcon />}
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>

          <PasswordStrength password={password} />
        </Field>
      </FieldGroup>
    </form>
  );
}
