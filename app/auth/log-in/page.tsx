import { useTranslations } from 'next-intl';

import AuthRedirectLink from '../components/AuthRedirectLink';
import LoginForm from '../components/LoginForm';

export default function LoginPage() {
  const t = useTranslations('auth.logIn');
  return (
    <>
      <AuthRedirectLink prompt={t('signupPrompt')} linkLabel={t('signupLink')} href="/auth/sign-up" />
      <LoginForm />
    </>
  );
}
