'use client';

import { QueryClientProvider } from '@tanstack/react-query';

import { configureApiClient } from '@/lib/apiClient';
import { getQueryClient } from '@/lib/getQueryClient';

import type { PropsWithChildren } from 'react';

configureApiClient();

export function Providers({ children }: PropsWithChildren) {
  const queryClient = getQueryClient();

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
