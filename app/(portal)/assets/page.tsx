'use client';

import { Plus } from 'lucide-react';
import { Wallet } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import EmptyState from '@/app/(portal)/components/EmptyState';
import PageHeader from '@/app/(portal)/components/PageHeader';
import type { AssetResponse } from '@/clients';
import { Button } from '@/components/ui/button';
import { useAssets } from '@/hooks/useAssets';

import AssetDialog from './components/AssetDialog';
import AssetsList from './components/AssetsList';
import AssetsSummary from './components/AssetsSummary';

export default function AssetsPage() {
  const t = useTranslations('assets');
  const { data } = useAssets();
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
      {data?.length === 0 && (
        <EmptyState
          onAdd={openCreate}
          namespace="assets"
          tileClassName="bg-grove-growth/10 text-grove-growth"
          icon={Wallet}
        />
      )}
      <div className="flex flex-col gap-4 lg:gap-5">
        {!!data?.length && <AssetsSummary assets={data} />}
        {!!data?.length && <AssetsList assets={data} onSelect={openEdit} />}
      </div>
      <AssetDialog open={dialogOpen} onClose={() => setDialogOpen(false)} asset={editingAsset} />
    </>
  );
}
