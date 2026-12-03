"use client";

import Link from "next/link";
import {
  Bell,
  Clock,
  ExternalLink,
  Video,
  X,
} from "lucide-react";

import { InterviewStatusBadge } from "@/components/interviews/interview-status-badge";
import { BottomSheet } from "@/components/motion/bottom-sheet";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/hooks/use-translations";
import { interviewPrepPath } from "@/lib/interview-prep/defaults";
import {
  formatDuration,
  formatScheduledAt,
} from "@/lib/interviews/format";
import { getInterviewFormatLabels } from "@/lib/i18n/labels/interviews";
import { getInterviewStageTypeLabel } from "@/types/interviews";
import type {
  InterviewFormat,
  InterviewReminderWithStage,
  UpcomingInterviewStage,
} from "@/types/interviews";

export type CalendarEventSelection =
  | { kind: "interview"; interview: UpcomingInterviewStage }
  | { kind: "reminder"; reminder: InterviewReminderWithStage }
  | { kind: "day"; dateKey: string; events: CalendarEventSummary[] };

export type CalendarEventSummary = {
  id: string;
  kind: "interview" | "reminder";
  startsAt: string;
  title: string;
  subtitle: string;
  interview?: UpcomingInterviewStage;
  reminder?: InterviewReminderWithStage;
};

type CalendarEventSheetProps = {
  selection: CalendarEventSelection | null;
  onOpenChange: (open: boolean) => void;
  onSelectEvent: (event: CalendarEventSummary) => void;
};

function formatTime(value: string, timeZone?: string | null) {
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
    timeZone: timeZone ?? undefined,
  }).format(new Date(value));
}

function formatDayHeading(dateKey: string) {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${dateKey}T12:00:00Z`));
}

export function CalendarEventSheet({
  selection,
  onOpenChange,
  onSelectEvent,
}: CalendarEventSheetProps) {
  const { t } = useTranslations();
  const open = selection !== null;
  const formatLabels = getInterviewFormatLabels(t);

  const title =
    selection?.kind === "day"
      ? formatDayHeading(selection.dateKey)
      : selection?.kind === "interview"
        ? selection.interview.name
        : selection?.kind === "reminder"
          ? (selection.reminder.message ??
            t("calendar.event.followUp", {
              name: selection.reminder.stage.name,
            }))
          : t("calendar.event.details");

  return (
    <BottomSheet
      open={open}
      onOpenChange={onOpenChange}
      ariaLabel={title}
      className="max-w-md"
    >
      <div className="flex items-start justify-between gap-3 border-b border-border/60 px-4 py-3">
        <div className="min-w-0 space-y-0.5">
          <p className="text-xs font-medium text-muted-foreground">
            {selection?.kind === "day"
              ? t("calendar.event.daySchedule")
              : selection?.kind === "interview"
                ? t("calendar.legend.interviews")
                : t("calendar.legend.reminders")}
          </p>
          <h2 className="truncate text-base font-semibold text-foreground">
            {title}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onOpenChange(false)}
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted/60 hover:text-foreground"
          aria-label={t("calendar.event.closeAria")}
        >
          <X className="size-4" aria-hidden />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        {selection?.kind === "day" ? (
          <ul className="space-y-1">
            {selection.events.length === 0 ? (
              <li className="py-8 text-center text-sm text-muted-foreground">
                {t("calendar.event.noEventsThatDay")}
              </li>
            ) : (
              selection.events.map((event) => (
                <li key={`${event.kind}-${event.id}`}>
                  <button
                    type="button"
                    onClick={() => onSelectEvent(event)}
                    className="flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-muted/40"
                  >
                    <span
                      className={
                        event.kind === "interview"
                          ? "mt-0.5 text-foreground"
                          : "mt-0.5 text-amber-600 dark:text-amber-300"
                      }
                    >
                      {event.kind === "interview" ? (
                        <Video className="size-4" aria-hidden />
                      ) : (
                        <Bell className="size-4" aria-hidden />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-semibold text-foreground">
                        {event.title}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {formatTime(event.startsAt)} · {event.subtitle}
                      </span>
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
        ) : null}

        {selection?.kind === "interview" ? (
          <InterviewEventDetails
            interview={selection.interview}
            formatLabels={formatLabels}
          />
        ) : null}

        {selection?.kind === "reminder" ? (
          <ReminderEventDetails reminder={selection.reminder} />
        ) : null}
      </div>
    </BottomSheet>
  );
}

function InterviewEventDetails({
  interview,
  formatLabels,
}: {
  interview: UpcomingInterviewStage;
  formatLabels: Record<InterviewFormat, string>;
}) {
  const { t } = useTranslations();
  const typeLabel = getInterviewStageTypeLabel(interview, t);
  const prepHref = interviewPrepPath(interview.application.id, interview.id);

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <InterviewStatusBadge status={interview.status} />
          {typeLabel !== interview.name ? (
            <span className="text-xs text-muted-foreground">{typeLabel}</span>
          ) : null}
        </div>
        <p className="text-sm text-muted-foreground">
          {interview.application.position} · {interview.application.companyName}
        </p>
        <p className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
          <Clock className="size-3.5 text-muted-foreground" aria-hidden />
          {formatScheduledAt(interview.scheduledAt, interview.timezone)}
        </p>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
          {interview.interviewFormat ? (
            <span>{formatLabels[interview.interviewFormat]}</span>
          ) : null}
          {interview.durationMinutes ? (
            <span>{formatDuration(interview.durationMinutes)}</span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Button
          nativeButton={false}
          render={<Link href={prepHref} />}
        >
          {t("calendar.event.prepare")}
        </Button>
        {interview.meetingLink ? (
          <Button
            variant="outline"
            nativeButton={false}
            render={
              <Link
                href={interview.meetingLink}
                target="_blank"
                rel="noreferrer"
              />
            }
          >
            {t("calendar.event.joinMeeting")}
            <ExternalLink className="size-3.5" />
          </Button>
        ) : null}
        <Button
          variant="ghost"
          nativeButton={false}
          render={<Link href={`/applications/${interview.application.id}`} />}
        >
          {t("calendar.event.viewApplication")}
        </Button>
      </div>
    </div>
  );
}

function ReminderEventDetails({
  reminder,
}: {
  reminder: InterviewReminderWithStage;
}) {
  const { t } = useTranslations();

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">
          {reminder.stage.application.position} ·{" "}
          {reminder.stage.application.companyName}
        </p>
        <p className="text-sm text-muted-foreground">
          {t("calendar.event.forStage", { name: reminder.stage.name })}
        </p>
        <p className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
          <Clock className="size-3.5 text-muted-foreground" aria-hidden />
          {formatScheduledAt(reminder.remindAt, null)}
        </p>
        {reminder.message ? (
          <p className="rounded-xl bg-muted/40 px-3 py-2 text-sm text-foreground">
            {reminder.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <Button
          nativeButton={false}
          render={
            <Link
              href={interviewPrepPath(
                reminder.stage.applicationId,
                reminder.stage.id,
              )}
            />
          }
        >
          {t("calendar.event.prepare")}
        </Button>
        <Button
          variant="ghost"
          nativeButton={false}
          render={
            <Link href={`/applications/${reminder.stage.applicationId}`} />
          }
        >
          {t("calendar.event.viewApplication")}
        </Button>
      </div>
    </div>
  );
}
