'use client';

import { useFormatter, useTranslations } from 'next-intl';

import PageHeader from '@/app/(portal)/components/PageHeader';
import { useAssets } from '@/hooks/useAssets';
import { useDebts } from '@/hooks/useDebts';
import { useMe } from '@/hooks/useMe';

import OverviewWelcome from './components/OverviewWelcome';

function getGreetingKey(hour: number) {
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  return 'evening';
}

export default function OverviewPage() {
  const { data, isPending } = useMe();
  const { data: assets } = useAssets();
  const { data: debts } = useDebts();
  const t = useTranslations('overview');
  const format = useFormatter();
  const now = new Date();

  return (
    <>
      <PageHeader
        title={isPending ? undefined : t(`greeting.${getGreetingKey(now.getHours())}`, { name: data?.firstName ?? '' })}
        subtitle={t('subtitle', { date: format.dateTime(now, { dateStyle: 'long' }) })}
      />
      {assets?.length === 0 && debts?.length === 0 && <OverviewWelcome />}
    </>
  );
}
