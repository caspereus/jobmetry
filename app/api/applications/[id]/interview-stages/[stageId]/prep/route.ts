import { NextResponse } from "next/server";

import { AuthError, requireUser } from "@/lib/applications/auth";
import {
  fetchInterviewPrepPageData,
  updateInterviewPrep,
} from "@/lib/interview-prep/db";
import { updateInterviewPrepSchema } from "@/lib/interview-prep/schemas";
import { getTranslations } from "@/lib/i18n";

type RouteContext = {
  params: Promise<{ id: string; stageId: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { id, stageId } = await context.params;
    const { supabase, user } = await requireUser();
    const { t } = await getTranslations();
    const data = await fetchInterviewPrepPageData(
      supabase,
      user.id,
      id,
      stageId,
      t,
    );

    if (!data) {
      return NextResponse.json(
        { error: "Interview stage not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ data });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch interview prep",
      },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { id, stageId } = await context.params;
    const { supabase, user } = await requireUser();
    const { t } = await getTranslations();
    const body = await request.json();
    const parsed = updateInterviewPrepSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const data = await updateInterviewPrep(
      supabase,
      user.id,
      id,
      stageId,
      parsed.data,
      t,
    );

    return NextResponse.json({ data });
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
            : "Failed to update interview prep",
      },
      { status: 500 },
    );
  }
}
