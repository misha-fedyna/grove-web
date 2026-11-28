'use client';

import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import PageHeader from '@/app/(portal)/components/PageHeader';
import type { AssetResponse } from '@/clients';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useAssets } from '@/hooks/useAssets';

import AssetDialog from './components/AssetDialog';
import AssetsList from './components/AssetsList';
import EmptyState from './components/EmptyState';

export default function AssetsPage() {
  const t = useTranslations('assets');
  const { data, isPending } = useAssets();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState<AssetResponse>();

  const openCreate = () => {
    setEditingAsset(undefined);
    setDialogOpen(true);
  };

  const openEdit = (asset: AssetResponse) => {
    setEditingAsset(asset);
    setDialogOpen(true);
  };

  return (
    <>
      <PageHeader
        title={t('header.title')}
        subtitle={t('header.subtitle')}
        action={
          <Button onClick={openCreate} size="action">
            <Plus />
            {t('header.addAsset')}
          </Button>
        }
      />
      {isPending && <Skeleton className="h-72 rounded-2xl bg-border" />}
      {data?.length === 0 && <EmptyState onAdd={openCreate} />}
      {!!data?.length && <AssetsList assets={data} onSelect={openEdit} />}
      <AssetDialog open={dialogOpen} onClose={() => setDialogOpen(false)} asset={editingAsset} />
    </>
  );
}
