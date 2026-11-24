import { Typography } from '@/components/ui/typography';
import { createClient } from '@/lib/supabase/server';

import LogoutButton from './components/LogoutButton';

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div>
      <Typography>{user?.email}</Typography>
      <LogoutButton />
    </div>
  );
}
