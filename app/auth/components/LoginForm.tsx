import Link from 'next/link';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Typography } from '@/components/ui/typography';

export default function LoginForm() {
  const t = useTranslations('auth.loginForm');

  return (
    <form>
      <FieldGroup>
        <div className="text-center">
          <Typography variant="h1" className="text-2xl">
            {t('headline')}
          </Typography>
          <Typography variant="muted">{t('description')}</Typography>
        </div>
        <Field>
          <FieldLabel htmlFor="email">{t('emailLabel')}</FieldLabel>
          <Input id="email" type="email" placeholder={t('emailPlaceholder')} required />
        </Field>
        <Field>
          <div className="flex justify-between">
            <FieldLabel htmlFor="password">{t('passwordLabel')}</FieldLabel>
            <Link href="#" className="hover:underline">
              <Typography variant="small">{t('forgotPassword')}</Typography>
            </Link>
          </div>
          <Input id="password" type="password" required />
        </Field>
        <Button type="submit">{t('submit')}</Button>
      </FieldGroup>
    </form>
  );
}
