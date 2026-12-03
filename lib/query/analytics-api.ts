import type { AnalyticsParams } from "@/lib/analytics/params";
import { serializeAnalyticsParams } from "@/lib/analytics/params";
import type { AnalyticsData } from "@/types/analytics";

export async function fetchAnalytics(
  params: AnalyticsParams,
): Promise<AnalyticsData> {
  const queryString = serializeAnalyticsParams(params).toString();
  const response = await fetch(
    queryString ? `/api/analytics?${queryString}` : "/api/analytics",
  );

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    throw new Error(payload?.error ?? "Failed to fetch analytics");
  }

  const data = (await response.json()) as { analytics: AnalyticsData };
  return data.analytics;
}
