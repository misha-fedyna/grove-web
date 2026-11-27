'use client';

import { useFormatter, useTranslations } from 'next-intl';

import PageHeader from '@/app/(portal)/components/PageHeader';
import { useMe } from '@/hooks/useMe';

function getGreetingKey(hour: number) {
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  return 'evening';
}

export default function OverviewPage() {
  const { data, isPending } = useMe();
  const t = useTranslations('overview');
  const format = useFormatter();
  const now = new Date();

  return (
    <PageHeader
      title={isPending ? undefined : t(`greeting.${getGreetingKey(now.getHours())}`, { name: data?.firstName ?? '' })}
      subtitle={t('subtitle', { date: format.dateTime(now, { dateStyle: 'long' }) })}
    />
  );
}
