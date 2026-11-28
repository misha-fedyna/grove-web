import GroveLogo from '@/components/GroveLogo';

import AuthBrandPanel from './components/AuthBrandPanel';

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <AuthBrandPanel />
      <main className="relative flex items-center justify-center p-6 md:p-10">
        <div className="flex w-full max-w-md flex-col">
          <GroveLogo className="mb-10 justify-center lg:hidden" />
          {children}
        </div>
      </main>
    </div>
  );
}
