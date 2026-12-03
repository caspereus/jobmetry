import { NextResponse } from "next/server";

import { AuthError, requireUser } from "@/lib/applications/auth";
import {
  fetchInterviewStagesByApplicationId,
  insertInterviewStage,
  reorderInterviewStages,
} from "@/lib/interviews/db";
import {
  createInterviewStageSchema,
  reorderInterviewStagesSchema,
} from "@/lib/interviews/schemas";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const { supabase, user } = await requireUser();
    const stages = await fetchInterviewStagesByApplicationId(
      supabase,
      user.id,
      id,
    );

    return NextResponse.json({ stages });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    if (error instanceof Error && error.message === "Application not found") {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch interview stages",
      },
      { status: 500 },
    );
  }
}

export async function POST(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const { supabase, user } = await requireUser();
    const body = await request.json();
    const parsed = createInterviewStageSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const stage = await insertInterviewStage(
      supabase,
      user.id,
      id,
      parsed.data,
    );

    return NextResponse.json({ stage }, { status: 201 });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    if (error instanceof Error && error.message === "Application not found") {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to create interview stage",
      },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const { supabase, user } = await requireUser();
    const body = await request.json();
    const parsed = reorderInterviewStagesSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const stages = await reorderInterviewStages(
      supabase,
      user.id,
      id,
      parsed.data.stageIds,
    );

    return NextResponse.json({ stages });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    if (
      error instanceof Error &&
      (error.message === "Application not found" ||
        error.message ===
          "Stage order must include every stage for this application")
    ) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to reorder interview stages",
      },
      { status: 500 },
    );
  }
}
