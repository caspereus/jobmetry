import { ApplicationsTableSkeleton } from "@/components/applications/applications-table-skeleton";
import { PageContainer } from "@/components/layout/page-container";

export default function ApplicationsLoading() {
  return (
    <PageContainer size="full">
      <ApplicationsTableSkeleton />
    </PageContainer>
  );
}
