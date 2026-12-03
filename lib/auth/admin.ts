import type { User } from "@supabase/supabase-js";

import { AuthError, requireUser } from "@/lib/applications/auth";
import { createClient } from "@/utils/supabase/server";
import { hasSupabaseAdminEnv } from "@/lib/supabase-env";
import { createAdminClient } from "@/utils/supabase/admin";

export const ADMIN_ROLE = "admin";

// Comma-separated list, set server-side only.
const ADMIN_EMAILS = new Set(
  (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean),
);

export function isAdminUser(user: User | null | undefined): boolean {
  if (!user) {
    return false;
  }

  if (user.app_metadata?.role === ADMIN_ROLE) {
    return true;
  }

  const email = user.email?.trim().toLowerCase();
  return email ? ADMIN_EMAILS.has(email) : false;
}

async function hasAdminRoleRow(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string,
) {
  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    return false;
  }

  return data?.role === ADMIN_ROLE;
}

async function hasAdminRoleRpc(
  supabase: Awaited<ReturnType<typeof createClient>>,
) {
  const { data, error } = await supabase.rpc("is_admin");
  return !error && data === true;
}

async function hasAdminRoleFromAuthApi(userId: string) {
  if (!hasSupabaseAdminEnv()) {
    return false;
  }

  try {
    const { data, error } = await createAdminClient().auth.admin.getUserById(
      userId,
    );
    if (error || !data.user) {
      return false;
    }

    return isAdminUser(data.user);
  } catch {
    return false;
  }
}

export async function userHasAdminRole() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { supabase, user: null, isAdmin: false };
  }

  const isAdmin =
    isAdminUser(user) ||
    (await hasAdminRoleRow(supabase, user.id)) ||
    (await hasAdminRoleFromAuthApi(user.id)) ||
    (await hasAdminRoleRpc(supabase));

  return { supabase, user, isAdmin };
}

export async function requireAdmin() {
  const auth = await requireUser();

  if (isAdminUser(auth.user)) {
    return { ...auth, isAdmin: true as const };
  }

  const isAdmin =
    (await hasAdminRoleRow(auth.supabase, auth.user.id)) ||
    (await hasAdminRoleFromAuthApi(auth.user.id)) ||
    (await hasAdminRoleRpc(auth.supabase));

  if (!isAdmin) {
    throw new AuthError("Forbidden", 403);
  }

  return { ...auth, isAdmin: true as const };
}
