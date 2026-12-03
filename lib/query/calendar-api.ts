import type {
  InterviewReminderWithStage,
  UpcomingInterviewStage,
} from "@/types/interviews";

export type CalendarData = {
  interviews: UpcomingInterviewStage[];
  reminders: InterviewReminderWithStage[];
  month: string;
};

export async function fetchCalendar(month: string): Promise<CalendarData> {
  const response = await fetch(
    `/api/calendar?month=${encodeURIComponent(month)}`,
  );

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    throw new Error(payload?.error ?? "Failed to fetch calendar");
  }

  return (await response.json()) as CalendarData;
}
