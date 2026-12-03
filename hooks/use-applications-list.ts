"use client";

import { useQuery } from "@tanstack/react-query";

import { fetchApplications } from "@/lib/query/applications-api";
import { queryKeys } from "@/lib/query/keys";

export function useApplicationsList() {
  return useQuery({
    queryKey: queryKeys.applications.all,
    queryFn: fetchApplications,
  });
}
