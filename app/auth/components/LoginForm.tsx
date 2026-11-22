import Link from 'next/link';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Typography } from '@/components/ui/typography';
import { cn } from '@/lib/utils';

export default function LoginForm() {
  const t = useTranslations('auth.loginForm');

  return (
    <form className={cn('flex flex-col gap-6')}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <Typography variant="h1" weight="bold" className="text-2xl">
            {t('headline')}
          </Typography>
          <Typography variant="muted" className="text-balance">
            {t('description')}
          </Typography>
        </div>
        <Field>
          <FieldLabel htmlFor="email">{t('emailLabel')}</FieldLabel>
          <Input id="email" type="email" placeholder={t('emailPlaceholder')} required />
        </Field>
        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">{t('passwordLabel')}</FieldLabel>
            <Link href="#" className="ml-auto underline-offset-4 hover:underline">
              <Typography variant="small" weight="normal">
                {t('forgotPassword')}
              </Typography>
            </Link>
          </div>
          <Input id="password" type="password" required />
        </Field>
        <Field>
          <Button type="submit">{t('submit')}</Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
