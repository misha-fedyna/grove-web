'use client';

import { Typography } from '@/components/ui/typography';
import { useMe } from '@/hooks/useMe';

import LogoutButton from './LogoutButton';
import UserAvatar from './UserAvatar';

export default function UserCard() {
  const { data } = useMe();
  return (
    <div className="mt-auto flex items-center gap-2.5 rounded-xl bg-grove-forest-light p-2.5">
      <UserAvatar />
      <div className="min-w-0">
        <Typography variant="muted" weight="semibold" className="truncate text-white">
          {data?.fullName}
        </Typography>
        <Typography variant="subtle" className="truncate text-grove-mint-muted">
          {data?.email}
        </Typography>
      </div>
      <LogoutButton className="ml-auto" />
    </div>
  );
}
