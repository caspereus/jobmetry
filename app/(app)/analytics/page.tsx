import type { Metadata } from "next";
import { Suspense } from "react";

import { AnalyticsPage } from "@/components/analytics/analytics-page";
import { AnalyticsSkeleton } from "@/components/analytics/analytics-skeleton";
import { PageContainer } from "@/components/layout/page-container";
import { getTranslations } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getTranslations();
  return {
    title: t("pages.analytics.title"),
  };
}

export default function AnalyticsRoute() {
  return (
    <Suspense
      fallback={
        <PageContainer>
          <AnalyticsSkeleton />
        </PageContainer>
      }
    >
      <AnalyticsPage />
    </Suspense>
  );
}
