'use client';

import { ArrowLeftRight, Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import EmptyState from '@/app/(portal)/components/EmptyState';
import PageHeader from '@/app/(portal)/components/PageHeader';
import type { CashflowLineResponse } from '@/clients';
import { Button } from '@/components/ui/button';
import { useCashflowDebtPayments } from '@/hooks/useCashflowDebtPayments';
import { useCashflowLines } from '@/hooks/useCashflowLines';
import { useCashflowTotals } from '@/hooks/useCashflowTotals';
import { fromMinorUnits } from '@/lib/money';
import { getCurrentMonth, shiftMonth } from '@/lib/month';

import CashflowList from './components/CashflowList';
import CashflowSummary from './components/CashflowSummary';
import LineDialog from './components/LineDialog';
import LineHistoryDialog from './components/LineHistoryDialog';
import MonthEmptyState from './components/MonthEmptyState';
import MonthSwitcher from './components/MonthSwitcher';

export default function CashflowPage() {
  const t = useTranslations('cashflow');
  const currentMonth = getCurrentMonth();
  const [month, setMonth] = useState(currentMonth);
  const previousMonth = shiftMonth(month, -1);
  const isCurrentMonth = month === currentMonth;

  const { data: lines } = useCashflowLines(month);
  const { data: previousLines } = useCashflowLines(previousMonth);
  const { data: debtPaymentsData } = useCashflowDebtPayments(month);
  const { data: previousDebtPaymentsData } = useCashflowDebtPayments(previousMonth);
  const { uahTotals, income, expenses } = useCashflowTotals(lines);
  const previousTotals = useCashflowTotals(previousLines);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingLine, setEditingLine] = useState<CashflowLineResponse>();
  const [historyLineId, setHistoryLineId] = useState<string>();
  const historyLine = lines?.find(line => line.id === historyLineId);

  const debtPayments = debtPaymentsData && fromMinorUnits(debtPaymentsData.amount);
  const previousDebtPayments = previousDebtPaymentsData && fromMinorUnits(previousDebtPaymentsData.amount);
  const debtPaymentsRow =
    debtPayments !== undefined && debtPaymentsData?.debtsCount
      ? { amount: debtPayments, count: debtPaymentsData.debtsCount }
      : undefined;
  const previousLeft =
    previousLines?.length &&
    previousTotals.income !== undefined &&
    previousTotals.expenses !== undefined &&
    previousDebtPayments !== undefined
      ? previousTotals.income - previousTotals.expenses - previousDebtPayments
      : undefined;

  const openCreate = () => {
    setEditingLine(undefined);
    setDialogOpen(true);
  };

  const openEdit = (line: CashflowLineResponse) => {
    setHistoryLineId(undefined);
    setEditingLine(line);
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
            {t('header.addEntry')}
          </Button>
        }
      />
      <div className="flex flex-col gap-4 lg:gap-5">
        <MonthSwitcher month={month} canGoNext={!isCurrentMonth} onChange={setMonth} />
        {lines?.length === 0 &&
          previousLines !== undefined &&
          (previousLines.length > 0 ? (
            <MonthEmptyState
              month={month}
              previousMonth={previousMonth}
              previousCount={previousLines.length}
              onAdd={openCreate}
            />
          ) : (
            <EmptyState
              onAdd={openCreate}
              namespace="cashflow"
              tileClassName="bg-grove-growth/10 text-grove-growth"
              icon={ArrowLeftRight}
            />
          ))}
        {!!lines?.length && (
          <>
            <CashflowSummary
              month={month}
              income={income}
              expenses={expenses}
              debtPayments={debtPayments}
              previousMonth={previousMonth}
              previousLeft={previousLeft}
            />
            <CashflowList
              lines={lines}
              uahTotals={uahTotals}
              debtPayments={debtPaymentsRow}
              onSelect={line => setHistoryLineId(line.id)}
            />
          </>
        )}
      </div>
      <LineDialog open={dialogOpen} onClose={() => setDialogOpen(false)} month={month} line={editingLine} />
      <LineHistoryDialog
        open={!!historyLine}
        onClose={() => setHistoryLineId(undefined)}
        month={month}
        line={historyLine}
        onEdit={openEdit}
      />
    </>
  );
}
