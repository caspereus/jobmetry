import { createBrowserClient } from "@supabase/ssr";

import { getSupabaseEnv } from "@/lib/supabase-env";

export const createClient = () => {
  const { url, key } = getSupabaseEnv();
  return createBrowserClient(url!, key!);
};
