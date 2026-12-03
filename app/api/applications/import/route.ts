import { NextResponse } from "next/server";

import { AuthError, requireUser } from "@/lib/applications/auth";
import { importApplicationsSchema } from "@/lib/applications/csv";
import { importApplications } from "@/lib/applications/import";

export async function POST(request: Request) {
  try {
    const { supabase, user } = await requireUser();
    const body = await request.json();
    const parsed = importApplicationsSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const result = await importApplications(
      supabase,
      user.id,
      parsed.data.applications,
    );

    return NextResponse.json(
      {
        imported: result.imported,
        failed: result.failed,
        importedCount: result.imported.length,
        failedCount: result.failed.length,
      },
      { status: result.imported.length > 0 ? 201 : 400 },
    );
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to import applications" },
      { status: 500 },
    );
  }
}
