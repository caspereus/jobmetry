export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = (
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )?.trim();

  return { url, key };
}

/** Server-only secret. Prefer SUPABASE_SECRET_KEY; SERVICE_ROLE_KEY is legacy. */
export function getSupabaseAdminKey() {
  return (
    process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY
  )?.trim();
}

export function hasSupabaseEnv() {
  const { url, key } = getSupabaseEnv();
  return Boolean(url && key);
}

export function hasSupabaseAdminEnv() {
  const { url } = getSupabaseEnv();
  return Boolean(url && getSupabaseAdminKey());
}
