import type { QueryClient } from "@tanstack/react-query";

import type { AppRoute } from "@/lib/navigation";
import { fetchAdminMetrics } from "@/lib/query/admin-api";
import { fetchAnalytics } from "@/lib/query/analytics-api";
import { fetchApplications } from "@/lib/query/applications-api";
import { fetchCalendar } from "@/lib/query/calendar-api";
import { fetchDashboard } from "@/lib/query/dashboard-api";
import { fetchCvs } from "@/lib/query/cv-api";
import { fetchAnswerBankItems } from "@/lib/query/prep-api";
import { queryKeys } from "@/lib/query/keys";
import { DEFAULT_ANALYTICS_PRESET } from "@/lib/analytics/params";

function currentMonthKey() {
  return new Date().toISOString().slice(0, 7);
}

export function prefetchAppRoute(queryClient: QueryClient, href: AppRoute) {
  switch (href) {
    case "/dashboard":
      return queryClient.prefetchQuery({
        queryKey: queryKeys.dashboard.all,
        queryFn: fetchDashboard,
      });
    case "/applications":
      return queryClient.prefetchQuery({
        queryKey: queryKeys.applications.all,
        queryFn: fetchApplications,
      });
    case "/calendar":
      return queryClient.prefetchQuery({
        queryKey: queryKeys.calendar.byMonth(currentMonthKey()),
        queryFn: () => fetchCalendar(currentMonthKey()),
      });
    case "/cv":
      return queryClient.prefetchQuery({
        queryKey: queryKeys.cvs.all,
        queryFn: fetchCvs,
      });
    case "/prep":
      return queryClient.prefetchQuery({
        queryKey: queryKeys.prep.answers,
        queryFn: fetchAnswerBankItems,
      });
    case "/analytics":
      return queryClient.prefetchQuery({
        queryKey: queryKeys.analytics.byParams({
          preset: DEFAULT_ANALYTICS_PRESET,
          from: null,
          to: null,
        }),
        queryFn: () =>
          fetchAnalytics({
            preset: DEFAULT_ANALYTICS_PRESET,
            from: null,
            to: null,
          }),
      });
    case "/admin":
      return queryClient.prefetchQuery({
        queryKey: queryKeys.admin.metrics,
        queryFn: fetchAdminMetrics,
      });
    default:
      return Promise.resolve();
  }
}
