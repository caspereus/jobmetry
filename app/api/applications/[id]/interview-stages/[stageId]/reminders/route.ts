import { NextResponse } from "next/server";

import { AuthError, requireUser } from "@/lib/applications/auth";
import {
  fetchInterviewStageById,
  insertInterviewReminder,
} from "@/lib/interviews/db";
import { createInterviewReminderSchema } from "@/lib/interviews/schemas";

type RouteContext = {
  params: Promise<{ id: string; stageId: string }>;
};

export async function POST(request: Request, context: RouteContext) {
  try {
    const { id, stageId } = await context.params;
    const { supabase, user } = await requireUser();
    const body = await request.json();
    const parsed = createInterviewReminderSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const stage = await fetchInterviewStageById(supabase, user.id, stageId);
    if (!stage || stage.applicationId !== id) {
      return NextResponse.json({ error: "Interview stage not found" }, { status: 404 });
    }

    const reminder = await insertInterviewReminder(
      supabase,
      user.id,
      stageId,
      parsed.data,
    );

    return NextResponse.json({ reminder }, { status: 201 });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    if (error instanceof Error && error.message === "Interview stage not found") {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to create reminder",
      },
      { status: 500 },
    );
  }
}
