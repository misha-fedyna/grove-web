'use client';

import { Typography } from '@/components/ui/typography';
import { useMe } from '@/hooks/useMe';

import LogoutButton from './components/LogoutButton';

export default function DashboardPage() {
  const { data } = useMe();

  return (
    <div>
      <Typography>{data?.fullName}</Typography>
      <LogoutButton />
    </div>
  );
}
