"use client";

import { useQuery } from "@tanstack/react-query";

import { fetchAdminMetrics } from "@/lib/query/admin-api";
import { queryKeys } from "@/lib/query/keys";

export function useAdminMetrics() {
  return useQuery({
    queryKey: queryKeys.admin.metrics,
    queryFn: fetchAdminMetrics,
  });
}
