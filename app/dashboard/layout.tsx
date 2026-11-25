import AppSidebar from './components/AppSidebar';

import type { PropsWithChildren } from 'react';

export default function DashboardLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex min-h-svh">
      <AppSidebar />
      <main className="min-w-0 flex-1 px-4 pb-8 sm:px-6 lg:px-10">{children}</main>
    </div>
  );
}
