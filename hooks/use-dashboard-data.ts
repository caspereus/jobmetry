"use client";

import { useQuery } from "@tanstack/react-query";

import { fetchDashboard } from "@/lib/query/dashboard-api";
import { queryKeys } from "@/lib/query/keys";

export function useDashboardData() {
  return useQuery({
    queryKey: queryKeys.dashboard.all,
    queryFn: fetchDashboard,
  });
}
