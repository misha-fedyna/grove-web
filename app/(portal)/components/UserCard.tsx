'use client';

import { Skeleton } from '@/components/ui/skeleton';
import { Typography } from '@/components/ui/typography';
import UserAvatar from '@/components/UserAvatar';
import { useMe } from '@/hooks/useMe';

import LogoutButton from './LogoutButton';

export default function UserCard() {
  const { data, isPending } = useMe();
  return (
    <div className="mt-auto flex items-center gap-2.5 rounded-xl bg-grove-forest-light p-2.5">
      <UserAvatar />
      {isPending ? (
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-24 bg-white/10" />
          <Skeleton className="h-3.5 w-32 bg-white/10" />
        </div>
      ) : (
        <div className="min-w-0">
          <Typography variant="muted" weight="semibold" className="truncate text-white">
            {data?.fullName}
          </Typography>
          <Typography variant="subtle" className="truncate text-grove-mint-muted">
            {data?.email}
          </Typography>
        </div>
      )}
      <LogoutButton className="ml-auto" />
    </div>
  );
}
