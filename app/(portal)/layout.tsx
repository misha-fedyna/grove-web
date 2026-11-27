import AppSidebar from './components/AppSidebar';
import MobileTabbar from './components/MobileTabbar';
import MobileTopbar from './components/MobileTopbar';

import type { PropsWithChildren } from 'react';

export default function PortalLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex min-h-svh flex-col lg:flex-row">
      <MobileTopbar />
      <AppSidebar />
      <main className="min-w-0 flex-1 px-4 pb-[calc(--spacing(22)+env(safe-area-inset-bottom))] sm:px-6 lg:px-10 lg:pb-8">
        {children}
      </main>
      <MobileTabbar />
    </div>
  );
}
