import { useTranslations } from 'next-intl';

import AuthRedirectLink from '@/app/auth/components/AuthRedirectLink';
import SignUpForm from '@/app/auth/components/SignUpForm';
import { appPaths } from '@/lib/routesConfig';

export default function SignUpPage() {
  const t = useTranslations('auth.signUp');
  return (
    <>
      <AuthRedirectLink prompt={t('loginPrompt')} linkLabel={t('loginLink')} href={appPaths.auth.children.logIn} />
      <SignUpForm />
    </>
  );
}
