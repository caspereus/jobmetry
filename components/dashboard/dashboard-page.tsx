"use client";

import type { ReactNode } from "react";

import { DashboardDecoration } from "@/components/dashboard/dashboard-decoration";
import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton";
import { DashboardView } from "@/components/dashboard/dashboard-view";
import { PageContainer } from "@/components/layout/page-container";
import { PageErrorState } from "@/components/layout/page-error-state";
import { useDashboardData } from "@/hooks/use-dashboard-data";

function DashboardFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-full">
      <DashboardDecoration />
      <PageContainer className="relative">{children}</PageContainer>
    </div>
  );
}

export function DashboardPage() {
  const { data, isPending, isError, error } = useDashboardData();

  if (isPending && !data) {
    return (
      <DashboardFrame>
        <DashboardSkeleton />
      </DashboardFrame>
    );
  }

  if (isError || !data) {
    return (
      <DashboardFrame>
        <PageErrorState
          title="Couldn't load dashboard"
          description={
            error instanceof Error
              ? error.message
              : "Something went wrong while loading your dashboard."
          }
        />
      </DashboardFrame>
    );
  }

  return (
    <DashboardFrame>
      <DashboardView data={data} />
    </DashboardFrame>
  );
}
