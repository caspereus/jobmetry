import { NextResponse } from "next/server";

import { fetchAnalyticsData } from "@/lib/analytics/data";
import { parseAnalyticsParams } from "@/lib/analytics/params";
import { AuthError, requireUser } from "@/lib/applications/auth";
import { getTranslations } from "@/lib/i18n";

export async function GET(request: Request) {
  try {
    const { supabase, user } = await requireUser();
    const { t } = await getTranslations();
    const params = parseAnalyticsParams(new URL(request.url).searchParams);
    const analytics = await fetchAnalyticsData(supabase, user.id, params, t);

    return NextResponse.json({ analytics });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch analytics",
      },
      { status: 500 },
    );
  }
}
