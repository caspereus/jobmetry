import type { Metadata } from "next";
import { Suspense } from "react";

import { CalendarPage } from "@/components/interviews/calendar-page";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { getPageMetaForRoute } from "@/lib/navigation";
import { getTranslations } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Calendar",
};

async function CalendarFallback() {
  const { t } = await getTranslations();
  const meta = getPageMetaForRoute(t, "/calendar");

  return (
    <PageContainer className="space-y-6">
      <PageHeader title={meta.title} />
      <div className="h-[28rem] animate-pulse rounded-xl bg-muted/50" />
    </PageContainer>
  );
}

export default function CalendarRoute() {
  return (
    <Suspense fallback={<CalendarFallback />}>
      <CalendarPage />
    </Suspense>
  );
}
