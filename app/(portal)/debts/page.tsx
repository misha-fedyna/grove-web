'use client';

import { CreditCard, Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import EmptyState from '@/app/(portal)/components/EmptyState';
import PageHeader from '@/app/(portal)/components/PageHeader';
import type { DebtResponse } from '@/clients';
import { Button } from '@/components/ui/button';
import { useDebts } from '@/hooks/useDebts';

import DebtDialog from './components/DebtDialog';
import DebtsList from './components/DebtsList';
import DebtsSummary from './components/DebtsSummary';

export default function DebtsPage() {
  const t = useTranslations('debts');
  const { data } = useDebts();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingDebt, setEditingDebt] = useState<DebtResponse>();

  const openCreate = () => {
    setEditingDebt(undefined);
    setDialogOpen(true);
  };

  const openEdit = (debt: DebtResponse) => {
    setEditingDebt(debt);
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
            {t('header.addDebt')}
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
      {!!data?.length && (
        <div className="flex flex-col gap-4 lg:gap-5">
          <DebtsSummary debts={data} />
          <DebtsList debts={data} onSelect={openEdit} />
        </div>
      )}
      <DebtDialog open={dialogOpen} onClose={() => setDialogOpen(false)} debt={editingDebt} />
    </>
  );
}
