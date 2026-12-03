import { NextResponse } from "next/server";

import { AuthError, requireUser } from "@/lib/applications/auth";
import {
  fetchInterviewRemindersInRange,
  fetchScheduledInterviewStagesInRange,
} from "@/lib/interviews/db";

function getMonth(value: string | null): string {
  if (value && /^\d{4}-(0[1-9]|1[0-2])$/.test(value)) {
    return value;
  }

  return new Date().toISOString().slice(0, 7);
}

function getRange(month: string) {
  const [year, monthIndex] = month.split("-").map(Number);
  const from = new Date(Date.UTC(year, monthIndex - 1, 1));
  from.setUTCDate(1 - from.getUTCDay());

  const to = new Date(from);
  to.setUTCDate(to.getUTCDate() + 42);

  return {
    from: from.toISOString(),
    to: to.toISOString(),
  };
}

export async function GET(request: Request) {
  try {
    const { supabase, user } = await requireUser();
    const month = getMonth(new URL(request.url).searchParams.get("month"));
    const { from, to } = getRange(month);

    const [interviews, reminders] = await Promise.all([
      fetchScheduledInterviewStagesInRange(supabase, user.id, from, to),
      fetchInterviewRemindersInRange(supabase, user.id, from, to),
    ]);

    return NextResponse.json({ interviews, reminders, month });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch calendar",
      },
      { status: 500 },
    );
  }
}
