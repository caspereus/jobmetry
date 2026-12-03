import { NextResponse } from "next/server";

import { AuthError, requireUser } from "@/lib/applications/auth";
import {
  fetchOwnerPublicProfile,
  upsertOwnerPublicProfile,
} from "@/lib/profile/db";
import { upsertPublicProfileSchema } from "@/lib/profile/schemas";
import { publicProfilePath } from "@/lib/profile/share";
import { absoluteUrl } from "@/lib/site";

export async function GET() {
  try {
    const { supabase, user } = await requireUser();
    const profile = await fetchOwnerPublicProfile(supabase, user.id);

    return NextResponse.json({ profile });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to load profile",
      },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  try {
    const { supabase, user } = await requireUser();
    const body = await request.json();
    const parsed = upsertPublicProfileSchema.safeParse(body);

    if (!parsed.success) {
      const fieldError = Object.values(parsed.error.flatten().fieldErrors)
        .flat()
        .find((message): message is string => Boolean(message));
      const formError = parsed.error.flatten().formErrors[0];

      return NextResponse.json(
        {
          error: fieldError || formError || "Invalid profile payload",
          details: parsed.error.flatten(),
        },
        { status: 400 },
      );
    }

    const profile = await upsertOwnerPublicProfile(
      supabase,
      user.id,
      parsed.data,
    );

    return NextResponse.json({
      profile,
      shareUrl: profile.isPublished
        ? absoluteUrl(publicProfilePath(profile.username))
        : null,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    if (error instanceof Error) {
      if (error.message === "Username is already taken") {
        return NextResponse.json({ error: error.message }, { status: 409 });
      }
      if (
        error.message === "Featured CV not found" ||
        error.message === "Featured CV must have sharing enabled"
      ) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to save profile",
      },
      { status: 500 },
    );
  }
}
