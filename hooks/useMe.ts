'use client';

import { useQuery } from '@tanstack/react-query';

import { ProfileService } from '@/clients';
import { entities } from '@/lib/entities';

export const useMe = () => useQuery({ queryKey: [entities.me], queryFn: () => ProfileService.getMe() });
