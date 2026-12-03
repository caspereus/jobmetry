import type { Metadata } from "next";
import { Suspense } from "react";

import { ApplicationsPage } from "@/components/applications/applications-page";
import { ApplicationsTableSkeleton } from "@/components/applications/applications-table-skeleton";
import { PageContainer } from "@/components/layout/page-container";

export const metadata: Metadata = {
  title: "Applications",
};

export default function ApplicationsRoute() {
  return (
    <Suspense
      fallback={
        <PageContainer size="full">
          <ApplicationsTableSkeleton />
        </PageContainer>
      }
    >
      <ApplicationsPage />
    </Suspense>
  );
}
