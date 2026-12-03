import { NextResponse } from "next/server";

import { AuthError, requireUser } from "@/lib/applications/auth";
import { fetchUpcomingInterviewStages } from "@/lib/interviews/db";

export async function GET(request: Request) {
  try {
    const { supabase, user } = await requireUser();
    const url = new URL(request.url);
    const limit = Number(url.searchParams.get("limit") ?? "10");
    const from = url.searchParams.get("from") ?? undefined;

    const stages = await fetchUpcomingInterviewStages(supabase, user.id, {
      limit: Number.isFinite(limit) ? limit : 10,
      from,
    });

    return NextResponse.json({ stages });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch upcoming interviews",
      },
      { status: 500 },
    );
  }
}
