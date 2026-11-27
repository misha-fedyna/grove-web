import GroveLogo from '@/components/GroveLogo';

import { SidebarNav } from './SidebarNav';
import UserCard from './UserCard';

export default function AppSidebar() {
  return (
    <aside className="sticky top-0 hidden h-svh w-64 flex-col bg-grove-forest px-4.5 pt-7 pb-4.5 lg:flex">
      <GroveLogo className="text-white" />
      <SidebarNav variant="sidebar" />
      <UserCard />
    </aside>
  );
}
