import { createClient } from "@supabase/supabase-js";

import { getSupabaseAdminKey, getSupabaseEnv } from "@/lib/supabase-env";

/**
 * Privileged Supabase client for Auth Admin APIs.
 * Only import from server code (Route Handlers, Server Actions).
 * Never expose the secret / service-role key to the browser.
 */
export function createAdminClient() {
  const { url } = getSupabaseEnv();
  const adminKey = getSupabaseAdminKey();

  if (!url || !adminKey) {
    throw new Error(
      "Missing Supabase admin env. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY (or SUPABASE_SERVICE_ROLE_KEY).",
    );
  }

  return createClient(url, adminKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
