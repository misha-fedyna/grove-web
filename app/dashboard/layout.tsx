import AppSidebar from './components/AppSidebar';

import type { PropsWithChildren } from 'react';

export default function DashboardLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex min-h-svh flex-col">
      <AppSidebar />
      <main className="flex-1">{children}</main>
    </div>
  );
}
