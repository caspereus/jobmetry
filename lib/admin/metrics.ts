import type { SupabaseClient } from "@supabase/supabase-js";

import type {
  AdminMetrics,
  AdminMonthCount,
  AdminRecentUser,
} from "@/types/admin";

type AdminMetricsRow = {
  weeklyActiveUsers: number;
  monthlyActiveUsers: number;
  monthlyApplications: number;
  totalUsers: number;
  usersWithApplications: number;
  totalApplications: number;
  applicationsByMonth: AdminMonthCount[] | null;
  recentUsers: AdminRecentUser[] | null;
};

function toIsoString(value: unknown): string | null {
  if (value == null) {
    return null;
  }

  if (typeof value === "string") {
    return value;
  }

  if (value instanceof Date) {
    return value.toISOString();
  }

  return String(value);
}

function mapRecentUser(row: AdminRecentUser): AdminRecentUser {
  return {
    email: row.email ?? null,
    lastSignInAt: toIsoString(row.lastSignInAt),
    applicationCount: row.applicationCount ?? 0,
    lastApplicationAt: toIsoString(row.lastApplicationAt),
  };
}

export async function fetchAdminMetrics(
  supabase: SupabaseClient,
): Promise<AdminMetrics> {
  const { data, error } = await supabase.rpc("get_admin_metrics");

  if (error) {
    throw new Error(error.message);
  }

  const payload = data as AdminMetricsRow | null;

  if (!payload) {
    throw new Error("Admin metrics were empty");
  }

  return {
    weeklyActiveUsers: payload.weeklyActiveUsers ?? 0,
    monthlyActiveUsers: payload.monthlyActiveUsers ?? 0,
    monthlyApplications: payload.monthlyApplications ?? 0,
    totalUsers: payload.totalUsers ?? 0,
    usersWithApplications: payload.usersWithApplications ?? 0,
    totalApplications: payload.totalApplications ?? 0,
    applicationsByMonth: payload.applicationsByMonth ?? [],
    recentUsers: (payload.recentUsers ?? []).map(mapRecentUser),
  };
}
