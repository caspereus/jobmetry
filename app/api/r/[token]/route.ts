import { NextResponse } from "next/server";

import { fetchSharedCvByToken } from "@/lib/cv/db";
import { createClient } from "@/utils/supabase/server";

type RouteContext = {
  params: Promise<{ token: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { token } = await context.params;
    const supabase = await createClient();
    const item = await fetchSharedCvByToken(supabase, token);

    if (!item) {
      return NextResponse.json({ error: "CV not found" }, { status: 404 });
    }

    return NextResponse.json({ item });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch shared CV",
      },
      { status: 500 },
    );
  }
}
