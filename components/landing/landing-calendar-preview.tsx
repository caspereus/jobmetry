"use client";

import { Bell, ChevronLeft, ChevronRight, Video } from "lucide-react";

import { useTranslations } from "@/hooks/use-translations";
import { localeToIntl, type Locale, type Translator } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type PreviewEvent = {
  day: number;
  kind: "interview" | "reminder";
  hours: number;
  minutes: number;
  title: string;
};

const TODAY = 13;

function getPreviewEvents(t: Translator): PreviewEvent[] {
  return [
    {
      day: 8,
      kind: "reminder",
      hours: 9,
      minutes: 0,
      title: t("calendar.event.followUp", { name: "Unilever" }),
    },
    {
      day: 10,
      kind: "interview",
      hours: 14,
      minutes: 0,
      title: t("landing.previews.calendar.phoneScreenAccenture"),
    },
    {
      day: 13,
      kind: "interview",
      hours: 11,
      minutes: 0,
      title: t("landing.previews.calendar.panelSiloam"),
    },
    {
      day: 13,
      kind: "reminder",
      hours: 16,
      minutes: 0,
      title: t("landing.previews.calendar.prepIkea"),
    },
    {
      day: 15,
      kind: "interview",
      hours: 10,
      minutes: 30,
      title: t("landing.previews.calendar.hiringRuangguru"),
    },
    {
      day: 18,
      kind: "reminder",
      hours: 9,
      minutes: 0,
      title: t("landing.previews.calendar.offerSiloam"),
    },
    {
      day: 22,
      kind: "interview",
      hours: 15,
      minutes: 0,
      title: t("landing.previews.calendar.cultureMandiri"),
    },
    {
      day: 28,
      kind: "reminder",
      hours: 9,
      minutes: 0,
      title: t("calendar.event.followUp", { name: "Accenture" }),
    },
  ];
}

function buildCalendarDays() {
  const year = 2026;
  const monthIndex = 6;
  const firstGridDay = new Date(Date.UTC(year, monthIndex, 1));
  firstGridDay.setUTCDate(1 - firstGridDay.getUTCDay());

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(firstGridDay);
    date.setUTCDate(firstGridDay.getUTCDate() + index);
    return date;
  });
}

const calendarDays = buildCalendarDays();

const todayIndex = calendarDays.findIndex(
  (date) => date.getUTCMonth() === 6 && date.getUTCDate() === TODAY,
);
const previewWeekStart = Math.max(0, Math.floor(todayIndex / 7) * 7);
const previewWeek = calendarDays.slice(previewWeekStart, previewWeekStart + 7);

function eventsForDay(events: PreviewEvent[], day: number) {
  return events.filter((event) => event.day === day);
}

function formatMonthLabel(intlLocale: string) {
  return new Intl.DateTimeFormat(intlLocale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(2026, 6, 1)));
}

function formatWeekdayLabels(intlLocale: string) {
  return Array.from({ length: 7 }, (_, day) =>
    new Intl.DateTimeFormat(intlLocale, {
      weekday: "short",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(2026, 5, 7 + day))),
  );
}

function formatListDate(intlLocale: string, day: number) {
  return new Intl.DateTimeFormat(intlLocale, {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(2026, 6, day)));
}

function formatPreviewTime(
  locale: Locale,
  hours: number,
  minutes: number,
) {
  return new Intl.DateTimeFormat(localeToIntl(locale), {
    hour: "numeric",
    minute: "2-digit",
    hour12: locale === "en",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(2026, 6, 1, hours, minutes)));
}

function groupEvents(events: PreviewEvent[]) {
  return events.reduce<{ day: number; events: PreviewEvent[] }[]>(
    (groups, event) => {
      const last = groups.at(-1);
      if (last?.day === event.day) {
        last.events.push(event);
      } else {
        groups.push({ day: event.day, events: [event] });
      }
      return groups;
    },
    [],
  );
}

function PreviewHeader({
  monthLabel,
  todayLabel,
}: {
  monthLabel: string;
  todayLabel: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="min-w-0 text-lg font-semibold text-foreground sm:text-xl">
        {monthLabel}
      </h2>
      <div className="flex shrink-0 items-center gap-1">
        <span className="inline-flex h-8 items-center rounded-md border border-border/60 bg-background px-3 text-xs font-medium text-foreground">
          {todayLabel}
        </span>
        <div className="flex items-center text-muted-foreground">
          <span className="inline-flex size-8 items-center justify-center">
            <ChevronLeft className="size-4" />
          </span>
          <span className="inline-flex size-8 items-center justify-center">
            <ChevronRight className="size-4" />
          </span>
        </div>
      </div>
    </div>
  );
}

function PreviewLegend({
  interviewsLabel,
  remindersLabel,
}: {
  interviewsLabel: string;
  remindersLabel: string;
}) {
  return (
    <div className="flex items-center gap-4 text-xs text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <span className="size-2 rounded-full bg-primary" />
        {interviewsLabel}
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-2 rounded-full bg-amber-500" />
        {remindersLabel}
      </span>
    </div>
  );
}

export function LandingCalendarPreview({ className }: { className?: string }) {
  const { locale, t } = useTranslations();
  const intlLocale = localeToIntl(locale);
  const previewEvents = getPreviewEvents(t);
  const weekdays = formatWeekdayLabels(intlLocale);
  const scheduleGroups = groupEvents(previewEvents);
  const todayLabel = t("calendar.controls.today");

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border/60 bg-card p-4 shadow-[0_12px_40px_-24px_rgba(0,0,0,0.1)] ring-1 ring-foreground/[0.03] dark:shadow-[0_16px_40px_-20px_rgba(0,0,0,0.3)] sm:p-5",
        className,
      )}
      aria-hidden
    >
      <div className="space-y-4">
        <PreviewHeader
          monthLabel={formatMonthLabel(intlLocale)}
          todayLabel={todayLabel}
        />
        <PreviewLegend
          interviewsLabel={t("calendar.legend.interviews")}
          remindersLabel={t("calendar.legend.reminders")}
        />

        <div className="sm:hidden">
          <div className="grid grid-cols-7 gap-1">
            {previewWeek.map((date) => {
              const day = date.getUTCDate();
              const isCurrentMonth = date.getUTCMonth() === 6;
              const isToday = isCurrentMonth && day === TODAY;
              const dayEvents = isCurrentMonth
                ? eventsForDay(previewEvents, day)
                : [];

              return (
                <div
                  key={date.toISOString()}
                  className="flex flex-col items-center gap-1.5 py-1"
                >
                  <span className="text-[0.625rem] font-medium text-muted-foreground">
                    {weekdays[date.getUTCDay()]?.slice(0, 2)}
                  </span>
                  <span
                    className={cn(
                      "flex size-8 items-center justify-center rounded-full text-sm font-medium",
                      isToday
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground",
                    )}
                  >
                    {day}
                  </span>
                  <span className="flex h-1.5 items-center gap-0.5">
                    {dayEvents.slice(0, 3).map((event) => (
                      <span
                        key={`${event.day}-${event.hours}-${event.minutes}-${event.title}`}
                        className={cn(
                          "size-1 rounded-full",
                          event.kind === "interview"
                            ? "bg-primary"
                            : "bg-amber-500",
                        )}
                      />
                    ))}
                  </span>
                </div>
              );
            })}
          </div>

          <ul className="mt-4 divide-y divide-border/50 overflow-hidden rounded-xl border border-border/60">
            {scheduleGroups
              .filter((group) =>
                previewWeek.some(
                  (date) =>
                    date.getUTCMonth() === 6 && date.getUTCDate() === group.day,
                ),
              )
              .map((group) => (
              <li key={group.day} className="px-3 py-3">
                <p className="text-xs font-medium text-muted-foreground">
                  {formatListDate(intlLocale, group.day)}
                  {group.day === TODAY ? (
                    <span className="ml-1.5 text-accent">· {todayLabel}</span>
                  ) : null}
                </p>
                <ul className="mt-2 space-y-2">
                  {group.events.map((event) => (
                    <li
                      key={`${event.day}-${event.hours}-${event.minutes}-${event.title}`}
                      className="flex items-start gap-2.5"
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
                          <Video className="size-3.5" />
                        ) : (
                          <Bell className="size-3.5" />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-foreground">
                          {event.title}
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                          {formatPreviewTime(locale, event.hours, event.minutes)}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden overflow-x-auto rounded-xl border border-border bg-border sm:block">
          <div className="min-w-[760px]">
            <div className="grid grid-cols-7 gap-px">
              {weekdays.map((weekday) => (
                <div
                  key={weekday}
                  className="bg-muted px-2 py-2 text-center text-xs font-medium text-muted-foreground"
                >
                  {weekday}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-px">
              {calendarDays.map((date) => {
                const day = date.getUTCDate();
                const isCurrentMonth = date.getUTCMonth() === 6;
                const isToday = isCurrentMonth && day === TODAY;
                const dayEvents = isCurrentMonth
                  ? eventsForDay(previewEvents, day)
                  : [];
                const visibleEvents = dayEvents.slice(0, 3);

                return (
                  <div
                    key={date.toISOString()}
                    className={cn(
                      "min-h-28 bg-card p-2",
                      !isCurrentMonth && "bg-muted/40",
                    )}
                  >
                    <div className="mb-1.5 flex justify-end">
                      <span
                        className={cn(
                          "flex size-7 items-center justify-center rounded-full text-xs font-medium",
                          isCurrentMonth
                            ? "text-foreground"
                            : "text-muted-foreground/60",
                          isToday && "bg-primary text-primary-foreground",
                        )}
                      >
                        {day}
                      </span>
                    </div>

                    <div className="space-y-1">
                      {visibleEvents.map((event) => (
                        <div
                          key={`${event.day}-${event.hours}-${event.minutes}-${event.title}`}
                          className={cn(
                            "flex min-w-0 items-center gap-1 rounded px-1.5 py-1 text-[11px] leading-tight",
                            event.kind === "interview"
                              ? "bg-primary/10 text-primary"
                              : "bg-amber-500/15 text-amber-700 dark:text-amber-300",
                          )}
                        >
                          {event.kind === "interview" ? (
                            <Video className="size-3 shrink-0" />
                          ) : (
                            <Bell className="size-3 shrink-0" />
                          )}
                          <span className="shrink-0 font-medium">
                            {formatPreviewTime(locale, event.hours, event.minutes)}
                          </span>
                          <span className="truncate">{event.title}</span>
                        </div>
                      ))}
                      {dayEvents.length > visibleEvents.length ? (
                        <p className="px-1.5 text-[11px] font-medium text-muted-foreground">
                          {t("calendar.event.more", {
                            count: dayEvents.length - visibleEvents.length,
                          })}
                        </p>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
