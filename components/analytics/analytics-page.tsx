"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import { AnalyticsSkeleton } from "@/components/analytics/analytics-skeleton";
import { AnalyticsView } from "@/components/analytics/analytics-view";
import { PageContainer } from "@/components/layout/page-container";
import { PageErrorState } from "@/components/layout/page-error-state";
import { useAnalyticsData } from "@/hooks/use-analytics-data";
import { useTranslations } from "@/hooks/use-translations";
import {
  parseAnalyticsParams,
  serializeAnalyticsParams,
  type AnalyticsParams,
} from "@/lib/analytics/params";
import { replaceUrlSearchParams } from "@/lib/navigation/url-state";

export function AnalyticsPage() {
  const { t } = useTranslations();
  const searchParams = useSearchParams();
  const [params, setParams] = useState<AnalyticsParams>(() =>
    parseAnalyticsParams(searchParams),
  );

  useEffect(() => {
    const handlePopState = () => {
      setParams(
        parseAnalyticsParams(new URLSearchParams(window.location.search)),
      );
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const updateParams = useCallback((patch: Partial<AnalyticsParams>) => {
    setParams((current) => {
      const next = { ...current, ...patch };
      replaceUrlSearchParams(
        "/analytics",
        serializeAnalyticsParams(next),
      );
      return next;
    });
  }, []);

  const { data, isPending, isError, error } = useAnalyticsData(params);

  if (isPending && !data) {
    return (
      <PageContainer>
        <AnalyticsSkeleton />
      </PageContainer>
    );
  }

  if (isError || !data) {
    return (
      <PageContainer>
        <PageErrorState
          title={t("analytics.errors.loadFailed")}
          description={
            error instanceof Error
              ? error.message
              : t("analytics.errors.loadFailedDescription")
          }
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <AnalyticsView data={data} params={params} onParamsChange={updateParams} />
    </PageContainer>
  );
}
