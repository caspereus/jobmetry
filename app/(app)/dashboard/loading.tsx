import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton";
import { PageContainer } from "@/components/layout/page-container";

export default function DashboardLoading() {
  return (
    <PageContainer>
      <DashboardSkeleton />
    </PageContainer>
  );
}
