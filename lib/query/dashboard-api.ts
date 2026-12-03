import type { DashboardData } from "@/types/dashboard";

export async function fetchDashboard(): Promise<DashboardData> {
  const response = await fetch("/api/dashboard");

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    throw new Error(payload?.error ?? "Failed to fetch dashboard");
  }

  const data = (await response.json()) as { dashboard: DashboardData };
  return data.dashboard;
}
