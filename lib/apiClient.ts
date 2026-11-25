import { OpenAPI } from '@/clients';
import { createClient } from '@/lib/supabase/client';

export const configureApiClient = () => {
  OpenAPI.BASE = process.env.NEXT_PUBLIC_CORE_URL as string;

  OpenAPI.TOKEN = async () => {
    const {
      data: { session },
    } = await createClient().auth.getSession();
    return session?.access_token ?? '';
  };
};
