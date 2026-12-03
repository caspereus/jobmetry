import { NextResponse } from "next/server";

import { AuthError, requireUser } from "@/lib/applications/auth";
import { dismissInterviewReminder } from "@/lib/interviews/db";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const { supabase, user } = await requireUser();
    await dismissInterviewReminder(supabase, user.id, id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to dismiss reminder",
      },
      { status: 500 },
    );
  }
}
