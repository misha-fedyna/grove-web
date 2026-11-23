import Link from 'next/link';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { Typography } from '@/components/ui/typography';

import LoginForm from '../components/LoginForm';

export default function LoginPage() {
  const t = useTranslations('auth.loginPage');
  return (
    <>
      <div className="absolute top-10 right-10 flex items-center">
        <Typography variant="muted">{t('signupPrompt')}</Typography>
        <Button variant="link" size="sm" asChild>
          <Link href="/auth/sign-up">{t('signupLink')}</Link>
        </Button>
      </div>
      <LoginForm />
    </>
  );
}
