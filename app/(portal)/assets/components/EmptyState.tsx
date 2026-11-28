'use client';

import { Plus, Wallet } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { Typography } from '@/components/ui/typography';

interface EmptyStateProps {
  onAdd: () => void;
}

export default function EmptyState({ onAdd }: EmptyStateProps) {
  const t = useTranslations('assets');
  return (
    <div className="flex flex-col items-center rounded-2xl border border-border bg-white px-6 py-14 text-center">
      <div className="grid size-13 place-items-center rounded-2xl bg-grove-growth/10 text-grove-growth">
        <Wallet />
      </div>
      <Typography variant="h6" className="mt-4.5">
        {t('emptyState.title')}
      </Typography>
      <Typography variant="muted" className="mt-1.5 max-w-90 leading-normal">
        {t('emptyState.subtitle')}
      </Typography>
      <Button onClick={onAdd} size="action" className="mt-5">
        <Plus />
        {t('emptyState.buttonText')}
      </Button>
    </div>
  );
}
