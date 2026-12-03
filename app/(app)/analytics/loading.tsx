import { AnalyticsSkeleton } from "@/components/analytics/analytics-skeleton";
import { PageContainer } from "@/components/layout/page-container";

export default function AnalyticsLoading() {
  return (
    <PageContainer>
      <AnalyticsSkeleton />
    </PageContainer>
  );
}
