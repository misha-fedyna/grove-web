'use client';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { useMe } from '@/hooks/useMe';

export default function UserAvatar() {
  const { data, isPending } = useMe();
  const initials = `${data?.firstName?.[0] ?? ''}${data?.lastName?.[0] ?? ''}`.toUpperCase();

  if (isPending) {
    return <Skeleton className="size-8.5 shrink-0 rounded-full bg-white/10" />;
  }

  return (
    <Avatar className="size-8.5">
      <AvatarFallback className="bg-grove-sand font-bold text-grove-forest">{initials}</AvatarFallback>
    </Avatar>
  );
}
