import GroveLogo from '@/components/GroveLogo';
import UserAvatar from '@/components/UserAvatar';

export default function MobileTopbar() {
  return (
    <div className="sticky top-0 z-20 flex h-14 items-center justify-between bg-grove-forest px-4 pt-[env(safe-area-inset-top)] text-white lg:hidden">
      <GroveLogo className="size-7.5 gap-2.5" />
      <UserAvatar />
    </div>
  );
}
