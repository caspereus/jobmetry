import { NextResponse } from "next/server";

import { fetchAdminMetrics } from "@/lib/admin/metrics";
import { requireAdmin } from "@/lib/auth/admin";
import { AuthError } from "@/lib/applications/auth";

export async function GET() {
  try {
    const { supabase } = await requireAdmin();
    const metrics = await fetchAdminMetrics(supabase);

    return NextResponse.json({ metrics });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to fetch admin metrics",
      },
      { status: 500 },
    );
  }
}
