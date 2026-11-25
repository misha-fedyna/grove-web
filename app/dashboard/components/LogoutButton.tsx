'use client';
import { useQueryClient } from '@tanstack/react-query';
import { cn } from 'cn';
import { LogOutIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { appPaths } from '@/lib/routesConfig';
import { createClient } from '@/lib/supabase/client';

export default function LogoutButton({ className }: { className?: string }) {
  const t = useTranslations('dashboard');
  const router = useRouter();
  const queryClient = useQueryClient();

  const logOut = async () => {
    await createClient().auth.signOut();
    queryClient.clear();
    router.push(appPaths.auth.children.logIn);
    router.refresh();
  };

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={t('logOut')}
      className={cn('text-grove-mint-muted hover:bg-white/6 hover:text-white', className)}
      onClick={logOut}
    >
      <LogOutIcon strokeWidth={1.8} />
    </Button>
  );
}
