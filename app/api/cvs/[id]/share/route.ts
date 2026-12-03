import { NextResponse } from "next/server";

import { AuthError, requireUser } from "@/lib/applications/auth";
import { disableCvShare, enableCvShare } from "@/lib/cv/db";
import { sharedCvPath } from "@/lib/cv/share";
import { absoluteUrl } from "@/lib/site";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const { supabase, user } = await requireUser();
    const item = await enableCvShare(supabase, user.id, id);

    if (!item.shareToken) {
      return NextResponse.json(
        { error: "Failed to create share link" },
        { status: 500 },
      );
    }

    return NextResponse.json({
      item,
      shareUrl: absoluteUrl(sharedCvPath(item.shareToken)),
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    if (error instanceof Error && error.message === "CV not found") {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to enable CV share",
      },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const { supabase, user } = await requireUser();
    const item = await disableCvShare(supabase, user.id, id);

    return NextResponse.json({ item });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    if (error instanceof Error && error.message === "CV not found") {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to disable CV share",
      },
      { status: 500 },
    );
  }
}
