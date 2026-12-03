"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import { InterviewCalendarView } from "@/components/interviews/interview-calendar-view";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { PageErrorState } from "@/components/layout/page-error-state";
import { useCalendarData } from "@/hooks/use-calendar-data";
import { useTranslations } from "@/hooks/use-translations";
import { getPageMetaForRoute } from "@/lib/navigation";
import { replaceUrlSearchParams } from "@/lib/navigation/url-state";

function getMonth(value: string | null | undefined): string {
  if (value && /^\d{4}-(0[1-9]|1[0-2])$/.test(value)) {
    return value;
  }

  return new Date().toISOString().slice(0, 7);
}

function shiftMonth(month: string, amount: number): string {
  const [year, monthIndex] = month.split("-").map(Number);
  const date = new Date(Date.UTC(year, monthIndex - 1 + amount, 1));
  return date.toISOString().slice(0, 7);
}

export function CalendarPage() {
  const { t } = useTranslations();
  const searchParams = useSearchParams();
  const meta = getPageMetaForRoute(t, "/calendar");
  const [month, setMonth] = useState(() => getMonth(searchParams.get("month")));

  useEffect(() => {
    const handlePopState = () => {
      setMonth(getMonth(new URLSearchParams(window.location.search).get("month")));
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const updateMonth = useCallback((nextMonth: string) => {
    setMonth(nextMonth);
    const params = new URLSearchParams();
    const currentMonth = new Date().toISOString().slice(0, 7);
    if (nextMonth !== currentMonth) {
      params.set("month", nextMonth);
    }
    replaceUrlSearchParams("/calendar", params);
  }, []);

  const { data, isPending, isError, error } = useCalendarData(month);

  if (isError) {
    return (
      <PageContainer>
        <PageErrorState
          title="Couldn't load calendar"
          description={
            error instanceof Error
              ? error.message
              : "Something went wrong while loading your calendar."
          }
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer className="space-y-6 sm:space-y-8">
      <PageHeader title={meta.title} />

      <InterviewCalendarView
        interviews={data?.interviews ?? []}
        reminders={data?.reminders ?? []}
        month={month}
        isLoading={isPending && !data}
        onToday={() => updateMonth(new Date().toISOString().slice(0, 7))}
        onPreviousMonth={() => updateMonth(shiftMonth(month, -1))}
        onNextMonth={() => updateMonth(shiftMonth(month, 1))}
      />
    </PageContainer>
  );
}
