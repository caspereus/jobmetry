"use client";

import { useCallback, useState } from "react";
import Link from "next/link";

import { AnalyticsApplicationDrawer } from "@/components/analytics/analytics-application-drawer";
import {
  AnalyticsApplicationsBySource,
  AnalyticsApplicationsOverTime,
  AnalyticsConversionBreakdownTable,
  AnalyticsConversionBySource,
  AnalyticsInterviewFormats,
  AnalyticsInterviewStages,
  AnalyticsRejectionsByStage,
  AnalyticsRoleWorkplace,
  AnalyticsStatusDistribution,
} from "@/components/analytics/analytics-charts";
import { AnalyticsDateFilter } from "@/components/analytics/analytics-date-filter";
import { AnalyticsMetricCards } from "@/components/analytics/analytics-metric-cards";
import { AnalyticsPeriodComparisonCard } from "@/components/analytics/analytics-period-comparison";
import { DashboardEmptyState } from "@/components/dashboard/dashboard-panels";
import { PageEmptyState } from "@/components/layout/page-empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/hooks/use-translations";
import { getPageMetaForRoute } from "@/lib/navigation";
import type { AnalyticsParams } from "@/lib/analytics/params";
import type { AnalyticsData } from "@/types/analytics";

type AnalyticsViewProps = {
  data: AnalyticsData;
  params: AnalyticsParams;
  onParamsChange: (patch: Partial<AnalyticsParams>) => void;
};

type DrawerState = {
  title: string;
  description?: string;
  applicationIds: string[];
};

export function AnalyticsView({
  data,
  params,
  onParamsChange,
}: AnalyticsViewProps) {
  const { t } = useTranslations();
  const meta = getPageMetaForRoute(t, "/analytics");
  const [drawer, setDrawer] = useState<DrawerState | null>(null);

  const handleInspect = useCallback((payload: DrawerState) => {
    setDrawer(payload);
  }, []);

  const submittedLabel = data.hasFilteredApplications
    ? data.totalInRange === 1
      ? t("analytics.view.submittedInRangeOne", { count: data.totalInRange })
      : t("analytics.view.submittedInRangeMany", { count: data.totalInRange })
    : undefined;

  return (
    <div className="space-y-6 sm:space-y-8">
      <PageHeader
        title={meta.title}
        action={
          data.hasApplications ? (
            <Button
              render={
                <Link
                  href="/applications"
                  aria-label={meta.primaryAction.ariaLabel}
                />
              }
              variant="outline"
            >
              {meta.primaryAction.label}
            </Button>
          ) : undefined
        }
      />

      {!data.hasApplications ? (
        <DashboardEmptyState
          title={meta.emptyState.title}
          description={meta.emptyState.description}
          actionLabel={t("dashboard.panels.addFirstApplication")}
          actionAriaLabel={t("dashboard.panels.addFirstApplicationAria")}
        />
      ) : (
        <>
          <AnalyticsDateFilter
            dateRange={data.dateRange}
            params={params}
            onParamsChange={onParamsChange}
            submittedLabel={submittedLabel}
          />

          {!data.hasFilteredApplications ? (
            <PageEmptyState
              title={t("analytics.view.noApplicationsInRange")}
              description={t("analytics.view.noApplicationsInRangeDescription")}
              className="py-12"
            />
          ) : (
            <>
              <AnalyticsMetricCards
                funnelRates={data.funnelRates}
                durations={data.durations}
                outcomeRates={data.outcomeRates}
                interviewTimeToFirst={data.interviewMetrics.timeToFirstInterview}
                interviewPassRate={data.interviewMetrics.overallPassRate}
                onInspect={handleInspect}
              />

              <AnalyticsPeriodComparisonCard
                comparison={data.periodComparison}
              />

              <div className="grid gap-4 xl:grid-cols-2">
                <AnalyticsApplicationsOverTime
                  points={data.applicationsOverTime}
                  onInspect={handleInspect}
                />
                <AnalyticsStatusDistribution
                  items={data.statusDistribution}
                  onInspect={handleInspect}
                />
              </div>

              <div className="grid gap-4 xl:grid-cols-2">
                <AnalyticsApplicationsBySource
                  items={data.applicationsBySource}
                  onInspect={handleInspect}
                />
                <AnalyticsConversionBySource
                  items={data.applicationsBySource}
                  onInspect={handleInspect}
                />
              </div>

              <div className="grid gap-4 xl:grid-cols-2">
                <AnalyticsRejectionsByStage
                  items={data.rejectionsByStage}
                  onInspect={handleInspect}
                />
                <AnalyticsInterviewFormats
                  items={data.interviewMetrics.byFormat}
                  onInspect={handleInspect}
                />
              </div>

              <div className="grid gap-4 xl:grid-cols-2">
                <AnalyticsInterviewStages
                  items={data.interviewMetrics.byStageType}
                  onInspect={handleInspect}
                />
                <AnalyticsConversionBreakdownTable
                  title={t("analytics.charts.byWorkplace.title")}
                  empty={t("analytics.charts.byWorkplace.empty")}
                  dimensionLabel={t("analytics.charts.byWorkplace.dimension")}
                  items={data.applicationsByWorkplace}
                  onInspect={handleInspect}
                />
              </div>

              <div className="grid gap-4 xl:grid-cols-2">
                <AnalyticsConversionBreakdownTable
                  title={t("analytics.charts.byEmployment.title")}
                  empty={t("analytics.charts.byEmployment.empty")}
                  dimensionLabel={t("analytics.charts.byEmployment.dimension")}
                  items={data.applicationsByEmployment}
                  onInspect={handleInspect}
                />
                <AnalyticsConversionBreakdownTable
                  title={t("analytics.charts.byCompany.title")}
                  empty={t("analytics.charts.byCompany.empty")}
                  dimensionLabel={t("analytics.charts.byCompany.dimension")}
                  items={data.applicationsByCompany}
                  onInspect={handleInspect}
                />
              </div>

              <AnalyticsRoleWorkplace
                items={data.applicationsByRoleWorkplace}
                onInspect={handleInspect}
              />
            </>
          )}
        </>
      )}

      <AnalyticsApplicationDrawer
        open={drawer !== null}
        onOpenChange={(open) => {
          if (!open) {
            setDrawer(null);
          }
        }}
        title={drawer?.title ?? t("analytics.view.defaultDrawerTitle")}
        description={drawer?.description}
        applicationIds={drawer?.applicationIds ?? []}
        applicationIndex={data.applicationIndex}
      />
    </div>
  );
}
