import type { InterviewStageWithReminders } from "@/types/interviews";
import { getInterviewStageTypeLabel } from "@/types/interviews";
import type { Translator } from "@/lib/i18n";

export function formatInterviewers(interviewers: string[]): string {
  if (interviewers.length === 0) {
    return "None";
  }

  return interviewers.join(", ");
}

export function formatDuration(minutes: number | null): string {
  if (minutes == null) {
    return "None";
  }

  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;

  if (remainder === 0) {
    return `${hours} hr`;
  }

  return `${hours} hr ${remainder} min`;
}

export function formatScheduledAt(
  scheduledAt: string | null,
  timezone: string | null,
): string {
  if (!scheduledAt) {
    return "Not scheduled";
  }

  const date = new Date(scheduledAt);
  const options: Intl.DateTimeFormatOptions = {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: timezone ?? undefined,
  };

  const formatted = new Intl.DateTimeFormat(undefined, options).format(date);

  if (timezone) {
    return `${formatted} (${timezone})`;
  }

  return formatted;
}

export function formatRelativeScheduledAt(scheduledAt: string): string {
  const target = new Date(scheduledAt);
  const now = new Date();
  const diffMs = target.getTime() - now.getTime();
  const diffMinutes = Math.round(diffMs / 60_000);

  if (Math.abs(diffMinutes) < 60) {
    if (diffMinutes === 0) return "Starting now";
    if (diffMinutes > 0) {
      return diffMinutes === 1 ? "In 1 minute" : `In ${diffMinutes} minutes`;
    }
    const past = Math.abs(diffMinutes);
    return past === 1 ? "1 minute ago" : `${past} minutes ago`;
  }

  const diffHours = Math.round(diffMinutes / 60);
  if (Math.abs(diffHours) < 48) {
    if (diffHours > 0) {
      return diffHours === 1 ? "In 1 hour" : `In ${diffHours} hours`;
    }
    const past = Math.abs(diffHours);
    return past === 1 ? "1 hour ago" : `${past} hours ago`;
  }

  const diffDays = Math.round(diffHours / 24);
  if (diffDays > 0) {
    return diffDays === 1 ? "Tomorrow" : `In ${diffDays} days`;
  }

  const past = Math.abs(diffDays);
  return past === 1 ? "Yesterday" : `${past} days ago`;
}

export function getNextUpcomingStage(
  stages: InterviewStageWithReminders[],
): InterviewStageWithReminders | null {
  const now = Date.now();

  const upcoming = stages
    .filter(
      (stage) =>
        stage.scheduledAt &&
        ["scheduled", "pending"].includes(stage.status) &&
        new Date(stage.scheduledAt).getTime() >= now,
    )
    .sort(
      (a, b) =>
        new Date(a.scheduledAt!).getTime() - new Date(b.scheduledAt!).getTime(),
    );

  return upcoming[0] ?? null;
}

export function getNextActivityFromStages(
  stages: InterviewStageWithReminders[],
  t: Translator,
): string | null {
  const nextStage = getNextUpcomingStage(stages);

  if (!nextStage?.scheduledAt) {
    const pendingStage = stages.find((stage) => stage.status === "pending");
    if (pendingStage) {
      return t("interviews.prepareFor", { name: pendingStage.name });
    }
    return null;
  }

  const typeLabel = getInterviewStageTypeLabel(nextStage, t);
  const relative = formatRelativeScheduledAt(nextStage.scheduledAt);
  return `${typeLabel}: ${relative}`;
}

export function toLocalDatetimeInputValue(iso: string | null): string {
  if (!iso) return "";

  const date = new Date(iso);
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60_000);
  return local.toISOString().slice(0, 16);
}

export function fromLocalDatetimeInputValue(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  return new Date(trimmed).toISOString();
}

export function getDefaultTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return "UTC";
  }
}

export function groupByDate<T extends { scheduledAt?: string | null; remindAt?: string }>(
  items: T[],
  key: "scheduledAt" | "remindAt",
): Map<string, T[]> {
  const groups = new Map<string, T[]>();

  for (const item of items) {
    const value = item[key];
    if (!value) continue;

    const dateKey = new Date(value).toISOString().slice(0, 10);
    const existing = groups.get(dateKey) ?? [];
    existing.push(item);
    groups.set(dateKey, existing);
  }

  return groups;
}

export function formatCalendarDayLabel(dateKey: string): string {
  const date = new Date(`${dateKey}T12:00:00`);
  return new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(date);
}
