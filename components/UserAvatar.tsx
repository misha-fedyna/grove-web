'use client';

import { cn } from 'cn';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { useMe } from '@/hooks/useMe';

interface UserAvatarProps {
  avatarSize?: string;
}

export default function UserAvatar({ avatarSize = 'size-8.5' }: UserAvatarProps) {
  const { data, isPending } = useMe();
  const initials = `${data?.firstName?.[0] ?? ''}${data?.lastName?.[0] ?? ''}`.toUpperCase();

  if (isPending) {
    return <Skeleton className={cn(avatarSize, 'shrink-0 rounded-full bg-white/10')} />;
  }

  return (
    <Avatar className={avatarSize}>
      <AvatarFallback
        className={cn('bg-grove-sand font-bold text-grove-forest', avatarSize !== 'size-8.5' && 'text-lg')}
      >
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}
