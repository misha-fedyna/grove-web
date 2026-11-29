'use client';

import { CreditCard, Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import EmptyState from '@/app/(portal)/components/EmptyState';
import PageHeader from '@/app/(portal)/components/PageHeader';
import { Button } from '@/components/ui/button';
import { useDebts } from '@/hooks/useDebts';

import DebtDialog from './components/DebtDialog';

export default function DebtsPage() {
  const t = useTranslations('debts');
  const { data } = useDebts();
  const [dialogOpen, setDialogOpen] = useState(false);
  //   const [editingAsset, setEditingAsset] = useState<AssetResponse>();

  const openCreate = () => {
    // setEditingAsset(undefined);
    setDialogOpen(true);
  };

  //   const openEdit = (asset: AssetResponse) => {
  //     setEditingAsset(asset);
  //     setDialogOpen(true);
  //   };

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
          namespace="debts"
          tileClassName="bg-grove-terracotta/15 text-grove-terracotta-dark"
          icon={CreditCard}
        />
      )}
      <DebtDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </>
  );
}
