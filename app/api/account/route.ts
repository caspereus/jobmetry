import { NextResponse } from "next/server";

import { AuthError, requireUser } from "@/lib/applications/auth";
import { hasSupabaseAdminEnv } from "@/lib/supabase-env";
import { createAdminClient } from "@/utils/supabase/admin";

export async function DELETE() {
  try {
    if (!hasSupabaseAdminEnv()) {
      return NextResponse.json(
        {
          error:
            "Account deletion is not configured. Set SUPABASE_SECRET_KEY or SUPABASE_SERVICE_ROLE_KEY.",
        },
        { status: 503 },
      );
    }

    const { supabase, user } = await requireUser();
    const {
      data: { session },
    } = await supabase.auth.getSession();

    const admin = createAdminClient();

    if (session?.access_token) {
      const { error: signOutError } = await admin.auth.admin.signOut(
        session.access_token,
        "global",
      );

      if (signOutError) {
        console.error("[account] Failed to revoke sessions:", signOutError);
      }
    }

    const { error: deleteError } = await admin.auth.admin.deleteUser(user.id);

    if (deleteError) {
      return NextResponse.json(
        { error: deleteError.message || "Failed to delete account" },
        { status: 500 },
      );
    }

    await supabase.auth.signOut();

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to delete account",
      },
      { status: 500 },
    );
  }
}
