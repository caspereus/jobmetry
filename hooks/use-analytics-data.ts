"use client";

import { useQuery } from "@tanstack/react-query";

import type { AnalyticsParams } from "@/lib/analytics/params";
import { fetchAnalytics } from "@/lib/query/analytics-api";
import { queryKeys } from "@/lib/query/keys";

export function useAnalyticsData(params: AnalyticsParams) {
  return useQuery({
    queryKey: queryKeys.analytics.byParams(params),
    queryFn: () => fetchAnalytics(params),
    placeholderData: (previousData) => previousData,
  });
}
