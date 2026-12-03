import { NextResponse } from "next/server";

import { AuthError, requireUser } from "@/lib/applications/auth";
import {
  createAnswerBankItem,
  fetchAnswerBankItems,
} from "@/lib/prep/db";
import { createAnswerBankItemSchema } from "@/lib/prep/schemas";

export async function GET() {
  try {
    const { supabase, user } = await requireUser();
    const items = await fetchAnswerBankItems(supabase, user.id);

    return NextResponse.json({ items });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch answer bank",
      },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const { supabase, user } = await requireUser();
    const body = await request.json();
    const parsed = createAnswerBankItemSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const item = await createAnswerBankItem(supabase, user.id, parsed.data);

    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to create answer bank item",
      },
      { status: 500 },
    );
  }
}
