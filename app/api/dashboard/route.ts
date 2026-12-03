import { NextResponse } from "next/server";

import { AuthError, requireUser } from "@/lib/applications/auth";
import { fetchDashboardData } from "@/lib/dashboard/data";
import { getTranslations } from "@/lib/i18n";

export async function GET() {
  try {
    const { supabase, user } = await requireUser();
    const { t } = await getTranslations();
    const dashboard = await fetchDashboardData(supabase, user.id, t);

    return NextResponse.json({ dashboard });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch dashboard",
      },
      { status: 500 },
    );
  }
}
