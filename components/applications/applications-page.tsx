"use client";

import { ApplicationsBrowser } from "@/components/applications/applications-browser";
import { ApplicationsTableSkeleton } from "@/components/applications/applications-table-skeleton";
import { PageContainer } from "@/components/layout/page-container";
import { PageErrorState } from "@/components/layout/page-error-state";
import { useApplicationsList } from "@/hooks/use-applications-list";

export function ApplicationsPage() {
  const { data, isPending, isError, error } = useApplicationsList();

  if (isPending && !data) {
    return (
      <PageContainer size="full">
        <ApplicationsTableSkeleton />
      </PageContainer>
    );
  }

  if (isError || !data) {
    return (
      <PageContainer size="full">
        <PageErrorState
          title="Couldn't load applications"
          description={
            error instanceof Error
              ? error.message
              : "We couldn't load your applications. Please try again."
          }
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer size="full">
      <ApplicationsBrowser applications={data} />
    </PageContainer>
  );
}
