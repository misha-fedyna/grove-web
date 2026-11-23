import Link from 'next/link';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Typography } from '@/components/ui/typography';

export default function LoginForm() {
  const t = useTranslations('auth.loginForm');

  return (
    <form>
      <FieldGroup>
        <div className="mb-4">
          <Typography variant="h1" className="text-2xl text-primary">
            {t('headline')}
          </Typography>
          <Typography variant="muted">{t('description')}</Typography>
        </div>
        <Field>
          <FieldLabel htmlFor="email">{t('emailLabel')}</FieldLabel>
          <Input
            id="email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder={t('emailPlaceholder')}
            required
          />
        </Field>
        <Field>
          <div className="flex justify-between">
            <FieldLabel htmlFor="password">{t('passwordLabel')}</FieldLabel>
            <Button variant="link" size="xs" asChild>
              <Link href="#">{t('forgotPassword')}</Link>
            </Button>
          </div>
          <Input id="password" type="password" name="password" autoComplete="current-password" required />
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="remember" name="remember" />
          <FieldLabel htmlFor="remember" className="font-normal text-muted-foreground">
            {t('keepSignin')}
          </FieldLabel>
        </Field>
        <Button size="xl" type="submit">
          {t('submit')}
        </Button>
        <Typography className="text-center" variant="subtle">
          {t('security')}
        </Typography>
      </FieldGroup>
    </form>
  );
}
