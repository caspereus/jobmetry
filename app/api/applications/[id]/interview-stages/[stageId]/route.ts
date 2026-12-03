import { NextResponse } from "next/server";

import { AuthError, requireUser } from "@/lib/applications/auth";
import {
  deleteInterviewStage,
  fetchInterviewStageById,
  updateInterviewStage,
} from "@/lib/interviews/db";
import {
  quickStatusUpdateSchema,
  updateInterviewStageSchema,
} from "@/lib/interviews/schemas";

type RouteContext = {
  params: Promise<{ id: string; stageId: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { stageId } = await context.params;
    const { supabase, user } = await requireUser();
    const stage = await fetchInterviewStageById(supabase, user.id, stageId);

    if (!stage) {
      return NextResponse.json({ error: "Interview stage not found" }, { status: 404 });
    }

    return NextResponse.json({ stage });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch interview stage",
      },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { id, stageId } = await context.params;
    const { supabase, user } = await requireUser();
    const body = await request.json();

    const existing = await fetchInterviewStageById(supabase, user.id, stageId);
    if (!existing || existing.applicationId !== id) {
      return NextResponse.json({ error: "Interview stage not found" }, { status: 404 });
    }

    const parsed =
      Object.keys(body).length === 1 && body.status
        ? quickStatusUpdateSchema.safeParse(body)
        : updateInterviewStageSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const stage = await updateInterviewStage(
      supabase,
      user.id,
      stageId,
      parsed.data,
    );

    return NextResponse.json({ stage });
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
            : "Failed to update interview stage",
      },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const { id, stageId } = await context.params;
    const { supabase, user } = await requireUser();

    const existing = await fetchInterviewStageById(supabase, user.id, stageId);
    if (!existing || existing.applicationId !== id) {
      return NextResponse.json({ error: "Interview stage not found" }, { status: 404 });
    }

    await deleteInterviewStage(supabase, user.id, stageId);
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to delete interview stage",
      },
      { status: 500 },
    );
  }
}
