import Link from 'next/link';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Typography } from '@/components/ui/typography';

import AuthHeader from './AuthHeader';

export default function LoginForm() {
  const t = useTranslations('auth');

  return (
    <form>
      <FieldGroup>
        <AuthHeader title={t('logIn.headline')} description={t('logIn.description')} />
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
          <div className="flex justify-between">
            <FieldLabel htmlFor="password">{t('fields.password')}</FieldLabel>
            <Button variant="link" size="xs" asChild>
              <Link href="#">{t('logIn.forgotPassword')}</Link>
            </Button>
          </div>
          <Input
            id="password"
            type="password"
            name="password"
            autoComplete="current-password"
            required
            inputSize="lg"
          />
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="remember" name="remember" />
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
