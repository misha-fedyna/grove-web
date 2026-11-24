'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { appPaths } from '@/lib/routesConfig';
import { createClient } from '@/lib/supabase/client';

export default function LogoutButton() {
  const t = useTranslations('dashboard');
  const router = useRouter();

  const logOut = async () => {
    await createClient().auth.signOut();
    router.push(appPaths.auth.children.logIn);
    router.refresh();
  };

  return (
    <Button variant="outline" onClick={logOut}>
      {t('logOut')}
    </Button>
  );
}
