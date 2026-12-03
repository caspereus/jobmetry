"use client";

import { Bell, ChevronLeft, ChevronRight, Video } from "lucide-react";
import { useMemo, useState } from "react";

import {
  CalendarEventSheet,
  type CalendarEventSelection,
  type CalendarEventSummary,
} from "@/components/interviews/calendar-event-sheet";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/hooks/use-translations";
import { cn } from "@/lib/utils";
import type {
  InterviewReminderWithStage,
  UpcomingInterviewStage,
} from "@/types/interviews";

type InterviewCalendarViewProps = {
  interviews: UpcomingInterviewStage[];
  reminders: InterviewReminderWithStage[];
  month: string;
  isLoading?: boolean;
  onToday: () => void;
  onPreviousMonth: () => void;
  onNextMonth: () => void;
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function toDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function formatTime(value: string): string {
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

function formatListDate(dateKey: string): string {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${dateKey}T12:00:00Z`));
}

function buildEvents(
  interviews: UpcomingInterviewStage[],
  reminders: InterviewReminderWithStage[],
  t: (key: string, params?: Record<string, string | number>) => string,
): Map<string, CalendarEventSummary[]> {
  const groups = new Map<string, CalendarEventSummary[]>();

  const addEvent = (dateKey: string, event: CalendarEventSummary) => {
    const events = groups.get(dateKey) ?? [];
    events.push(event);
    groups.set(dateKey, events);
  };

  for (const interview of interviews) {
    if (!interview.scheduledAt) continue;
    addEvent(interview.scheduledAt.slice(0, 10), {
      id: interview.id,
      kind: "interview",
      startsAt: interview.scheduledAt,
      title: interview.name,
      subtitle: interview.application.companyName,
      interview,
    });
  }

  for (const reminder of reminders) {
    addEvent(reminder.remindAt.slice(0, 10), {
      id: reminder.id,
      kind: "reminder",
      startsAt: reminder.remindAt,
      title:
        reminder.message ??
        t("calendar.event.followUp", { name: reminder.stage.name }),
      subtitle: reminder.stage.application.companyName,
      reminder,
    });
  }

  for (const events of groups.values()) {
    events.sort(
      (a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime(),
    );
  }

  return groups;
}

function selectionFromSummary(
  event: CalendarEventSummary,
): CalendarEventSelection | null {
  if (event.kind === "interview" && event.interview) {
    return { kind: "interview", interview: event.interview };
  }
  if (event.kind === "reminder" && event.reminder) {
    return { kind: "reminder", reminder: event.reminder };
  }
  return null;
}

export function InterviewCalendarView({
  interviews,
  reminders,
  month,
  isLoading = false,
  onToday,
  onPreviousMonth,
  onNextMonth,
}: InterviewCalendarViewProps) {
  const { t } = useTranslations();
  const [selection, setSelection] = useState<CalendarEventSelection | null>(
    null,
  );
  const [year, monthIndex] = month.split("-").map(Number);
  const activeMonth = useMemo(
    () => new Date(Date.UTC(year, monthIndex - 1, 1)),
    [monthIndex, year],
  );
  const todayKey = toDateKey(new Date());

  const days = useMemo(() => {
    const firstGridDay = new Date(activeMonth);
    firstGridDay.setUTCDate(1 - activeMonth.getUTCDay());

    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(firstGridDay);
      date.setUTCDate(firstGridDay.getUTCDate() + index);
      return date;
    });
  }, [activeMonth]);

  const eventsByDate = useMemo(
    () => buildEvents(interviews, reminders, t),
    [interviews, reminders, t],
  );

  const scheduleGroups = useMemo(() => {
    return Array.from(eventsByDate.entries())
      .filter(([dateKey]) => dateKey.startsWith(month))
      .sort(([a], [b]) => a.localeCompare(b));
  }, [eventsByDate, month]);

  const monthEventCount = scheduleGroups.reduce(
    (sum, [, events]) => sum + events.length,
    0,
  );

  function openEvent(event: CalendarEventSummary) {
    setSelection(selectionFromSummary(event));
  }

  function openDay(dateKey: string) {
    setSelection({
      kind: "day",
      dateKey,
      events: eventsByDate.get(dateKey) ?? [],
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={onToday}>
            {t("calendar.controls.today")}
          </Button>
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={onPreviousMonth}
              aria-label={t("calendar.controls.previousMonth")}
              title={t("calendar.controls.previousMonth")}
            >
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onNextMonth}
              aria-label={t("calendar.controls.nextMonth")}
              title={t("calendar.controls.nextMonth")}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
          <h2 className="min-w-0 text-base font-semibold text-foreground sm:ml-1 sm:text-lg lg:text-xl">
            {new Intl.DateTimeFormat(undefined, {
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            }).format(activeMonth)}
          </h2>
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-foreground" />
            {t("calendar.legend.interviews")}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-amber-500" />
            {t("calendar.legend.reminders")}
          </span>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div
          className={cn(
            "min-w-0 max-w-full overflow-x-auto rounded-2xl border border-border/60 bg-border/60",
            isLoading && "opacity-60",
          )}
        >
          <div className="min-w-[760px]">
            <div className="grid grid-cols-7 gap-px">
              {WEEKDAYS.map((weekday) => (
                <div
                  key={weekday}
                  className="bg-muted/80 px-2 py-2 text-center text-xs font-medium text-muted-foreground"
                >
                  {weekday}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-px">
              {days.map((date) => {
                const dateKey = toDateKey(date);
                const dayEvents = eventsByDate.get(dateKey) ?? [];
                const isCurrentMonth =
                  date.getUTCMonth() === activeMonth.getUTCMonth();
                const isToday = dateKey === todayKey;
                const visibleEvents = dayEvents.slice(0, 3);
                const hiddenCount = dayEvents.length - visibleEvents.length;

                return (
                  <div
                    key={dateKey}
                    className={cn(
                      "min-h-28 bg-card p-2",
                      !isCurrentMonth && "bg-muted/30",
                    )}
                  >
                    <div className="mb-1.5 flex justify-end">
                      <button
                        type="button"
                        onClick={() => openDay(dateKey)}
                        className={cn(
                          "flex size-7 items-center justify-center rounded-full text-xs font-medium transition",
                          isCurrentMonth
                            ? "text-foreground hover:bg-muted/60"
                            : "text-muted-foreground/60 hover:bg-muted/40",
                          isToday &&
                            "bg-foreground text-background hover:bg-foreground/90 hover:text-background",
                        )}
                        aria-label={t("calendar.event.openDayAria", {
                          date: formatListDate(dateKey),
                        })}
                      >
                        <time dateTime={dateKey}>{date.getUTCDate()}</time>
                      </button>
                    </div>

                    <div className="space-y-1">
                      {visibleEvents.map((event) => (
                        <button
                          key={`${event.kind}-${event.id}`}
                          type="button"
                          title={`${event.title} · ${event.subtitle}`}
                          onClick={() => openEvent(event)}
                          className={cn(
                            "flex min-h-9 min-w-0 w-full items-center gap-1 rounded-md px-1.5 py-1.5 text-left text-xs leading-tight transition-colors sm:min-h-0 sm:py-1",
                            event.kind === "interview"
                              ? "bg-foreground/8 text-foreground hover:bg-foreground/12"
                              : "bg-amber-500/15 text-amber-800 hover:bg-amber-500/25 dark:text-amber-200",
                          )}
                        >
                          {event.kind === "interview" ? (
                            <Video className="size-3 shrink-0" aria-hidden />
                          ) : (
                            <Bell className="size-3 shrink-0" aria-hidden />
                          )}
                          <span className="shrink-0 font-medium">
                            {formatTime(event.startsAt)}
                          </span>
                          <span className="truncate">{event.title}</span>
                        </button>
                      ))}
                      {hiddenCount > 0 ? (
                        <button
                          type="button"
                          onClick={() => openDay(dateKey)}
                          className="px-1.5 text-xs font-medium text-muted-foreground transition hover:text-foreground"
                        >
                          {t("calendar.event.more", { count: hiddenCount })}
                        </button>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <aside className="min-w-0 rounded-2xl border border-border/60 bg-card xl:sticky xl:top-4 xl:self-start">
          <div className="border-b border-border/50 px-4 py-3">
            <h3 className="text-base font-semibold text-foreground">
              {t("calendar.schedule.title")}
            </h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {monthEventCount === 0
                ? t("calendar.schedule.emptyDescription")
                : t("calendar.schedule.count", { count: monthEventCount })}
            </p>
          </div>

          {scheduleGroups.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-muted-foreground">
              {t("calendar.schedule.empty")}
            </p>
          ) : (
            <div className="max-h-[min(70vh,40rem)] overflow-y-auto">
              <ul className="divide-y divide-border/50">
                {scheduleGroups.map(([dateKey, events]) => (
                  <li key={dateKey} className="px-2 py-2">
                    <button
                      type="button"
                      onClick={() => openDay(dateKey)}
                      className="mb-1 w-full rounded-lg px-2 py-1 text-left text-xs font-medium text-muted-foreground transition hover:bg-muted/40 hover:text-foreground"
                    >
                      {formatListDate(dateKey)}
                      {dateKey === todayKey ? (
                        <span className="ml-1.5 text-accent">
                          · {t("calendar.controls.today")}
                        </span>
                      ) : null}
                    </button>
                    <ul className="space-y-0.5">
                      {events.map((event) => (
                        <li key={`${event.kind}-${event.id}`}>
                          <button
                            type="button"
                            onClick={() => openEvent(event)}
                            className="flex w-full items-start gap-2.5 rounded-xl px-2 py-2 text-left transition hover:bg-muted/40"
                          >
                            <span
                              className={cn(
                                "mt-0.5",
                                event.kind === "interview"
                                  ? "text-foreground"
                                  : "text-amber-600 dark:text-amber-300",
                              )}
                            >
                              {event.kind === "interview" ? (
                                <Video className="size-3.5" aria-hidden />
                              ) : (
                                <Bell className="size-3.5" aria-hidden />
                              )}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-lg font-semibold text-foreground">
                                {event.title}
                              </span>
                              <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                                {formatTime(event.startsAt)} · {event.subtitle}
                              </span>
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      <CalendarEventSheet
        selection={selection}
        onOpenChange={(open) => {
          if (!open) setSelection(null);
        }}
        onSelectEvent={openEvent}
      />
    </div>
  );
}
