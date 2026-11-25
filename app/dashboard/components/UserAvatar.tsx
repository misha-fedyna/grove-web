'use client';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useMe } from '@/hooks/useMe';

export default function UserAvatar() {
  const { data } = useMe();
  const initials = `${data?.firstName?.[0] ?? ''}${data?.lastName?.[0] ?? ''}`.toUpperCase();

  return (
    <Avatar className="size-8.5">
      <AvatarFallback className="bg-grove-sand font-bold text-grove-forest">{initials}</AvatarFallback>
    </Avatar>
  );
}
