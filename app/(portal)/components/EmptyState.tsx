'use client';

import { cn } from 'cn';
import { Plus } from 'lucide-react';
import { LucideIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { Typography } from '@/components/ui/typography';

interface EmptyStateProps {
  onAdd: () => void;
  tileClassName: string;
  icon: LucideIcon;
  namespace: string;
}

export default function EmptyState({ onAdd, tileClassName, icon: Icon, namespace }: EmptyStateProps) {
  const t = useTranslations(namespace);
  return (
    <div className="flex flex-col items-center rounded-2xl border border-border bg-white px-6 py-14 text-center">
      <div className={cn('grid size-13 place-items-center rounded-2xl', tileClassName)}>
        <Icon />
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
