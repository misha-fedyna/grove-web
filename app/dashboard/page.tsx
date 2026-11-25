'use client';

import { useFormatter, useTranslations } from 'next-intl';

import { useMe } from '@/hooks/useMe';

import PageHeader from './components/PageHeader';

function getGreetingKey(hour: number) {
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  return 'evening';
}

export default function DashboardPage() {
  const { data, isPending } = useMe();
  const t = useTranslations('dashboard.overview');
  const format = useFormatter();
  const now = new Date();

  return (
    <PageHeader
      title={isPending ? undefined : t(`greeting.${getGreetingKey(now.getHours())}`, { name: data?.firstName ?? '' })}
      subtitle={t('subtitle', { date: format.dateTime(now, { dateStyle: 'long' }) })}
    />
  );
}
