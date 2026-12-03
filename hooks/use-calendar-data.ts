"use client";

import { useQuery } from "@tanstack/react-query";

import { fetchCalendar } from "@/lib/query/calendar-api";
import { queryKeys } from "@/lib/query/keys";

export function useCalendarData(month: string) {
  return useQuery({
    queryKey: queryKeys.calendar.byMonth(month),
    queryFn: () => fetchCalendar(month),
    placeholderData: (previousData) =>
      previousData?.month === month ? previousData : undefined,
  });
}
