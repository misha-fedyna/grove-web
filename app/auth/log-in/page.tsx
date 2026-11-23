import { useTranslations } from 'next-intl';

import AuthRedirectLink from '@/app/auth/components/AuthRedirectLink';
import LoginForm from '@/app/auth/components/LoginForm';
import { appPaths } from '@/lib/routesConfig';

export default function LoginPage() {
  const t = useTranslations('auth.logIn');
  return (
    <>
      <AuthRedirectLink prompt={t('signupPrompt')} linkLabel={t('signupLink')} href={appPaths.auth.children.signUp} />
      <LoginForm />
    </>
  );
}
