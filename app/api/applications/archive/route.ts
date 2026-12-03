import { NextResponse } from "next/server";

import { AuthError, requireUser } from "@/lib/applications/auth";
import { archiveApplications } from "@/lib/applications/db";
import { archiveApplicationsSchema } from "@/lib/applications/schemas";

export async function POST(request: Request) {
  try {
    const { supabase, user } = await requireUser();
    const body = await request.json();
    const parsed = archiveApplicationsSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const result = await archiveApplications(supabase, user.id, parsed.data);

    return NextResponse.json({
      archivedIds: result.archivedIds,
      archivedCount: result.archivedIds.length,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to archive applications",
      },
      { status: 500 },
    );
  }
}
