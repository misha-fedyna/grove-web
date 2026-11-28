'use client';

import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';

import PageHeader from '@/app/(portal)/components/PageHeader';
import { Button } from '@/components/ui/button';

export default function AssetsPage() {
  const t = useTranslations('assets');

  return (
    <PageHeader
      title={t('header.title')}
      subtitle={t('header.subtitle')}
      action={
        <Button className="h-8.5 gap-2 rounded-lg px-4 font-semibold hover:bg-grove-forest-light lg:h-9.5">
          <Plus />
          {t('header.addAsset')}
        </Button>
      }
    />
  );
}
