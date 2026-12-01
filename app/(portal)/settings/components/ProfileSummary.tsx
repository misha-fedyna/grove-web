'use client';

import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Typography } from '@/components/ui/typography';
import UserAvatar from '@/components/UserAvatar';
import { useMe } from '@/hooks/useMe';

export default function ProfileSummary() {
  const { data, isPending } = useMe();

  return (
    <>
      <div className="flex items-center gap-3.5 pb-4.5">
        <UserAvatar avatarSize="size-12" />
        <div className="min-w-0">
          {isPending ? (
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-3.5 w-32" />
            </div>
          ) : (
            <>
              <Typography variant="small" weight="semibold" className="block truncate">
                {data?.fullName}
              </Typography>
              <Typography variant="muted" className="mt-0.5 truncate">
                {data?.email}
              </Typography>
            </>
          )}
        </div>
      </div>
      <Separator />
    </>
  );
}
