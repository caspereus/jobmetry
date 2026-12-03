import type { AdminMetrics } from "@/types/admin";

export async function fetchAdminMetrics(): Promise<AdminMetrics> {
  const response = await fetch("/api/admin/metrics");

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    throw new Error(payload?.error ?? "Failed to fetch admin metrics");
  }

  const data = (await response.json()) as { metrics: AdminMetrics };
  return data.metrics;
}
