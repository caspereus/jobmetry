"use client";

import Link from "next/link";

import { DashboardEmptyState } from "@/components/dashboard/dashboard-panels";
import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import {
  DashboardAttention,
  DashboardNextInterview,
  DashboardRecentActivity,
  DashboardUpcomingInterviews,
} from "@/components/dashboard/dashboard-sections";
import {
  DashboardStageBreakdown,
  DashboardWeeklyActivity,
} from "@/components/dashboard/dashboard-charts";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/hooks/use-translations";
import { getPageMetaForRoute } from "@/lib/navigation";
import type { DashboardData } from "@/types/dashboard";

type DashboardViewProps = {
  data: DashboardData;
};

export function DashboardView({ data }: DashboardViewProps) {
  const { t } = useTranslations();
  const meta = getPageMetaForRoute(t, "/dashboard");
  const totalApplications = data.stageCounts.reduce(
    (sum, stage) => sum + stage.count,
    0,
  );
  const nextInterview = data.upcomingInterviews[0] ?? null;
  const attentionCount =
    data.overdueFollowUps.length + data.insights.length;

  const subtitle =
    attentionCount > 0
      ? t("dashboard.summary.withAttention", {
          interviews: data.upcomingInterviews.length,
          attention: attentionCount,
        })
      : data.upcomingInterviews.length > 0
        ? t("dashboard.summary.withInterviews", {
            count: data.upcomingInterviews.length,
          })
        : meta.description;

  return (
    <div className="min-w-0 space-y-6 sm:space-y-8">
      <PageHeader
        title={meta.title}
        description={subtitle}
        action={
          data.hasApplications ? (
            <Button
              render={
                <Link
                  href="/applications/new"
                  aria-label={meta.primaryAction.ariaLabel}
                />
              }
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
          <DashboardOverview stats={data.stats} />

          <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <DashboardNextInterview interview={nextInterview} />
            <DashboardAttention
              overdue={data.overdueFollowUps}
              insights={data.insights}
            />
          </div>

          <div className="grid min-w-0 gap-4 xl:grid-cols-3">
            <DashboardUpcomingInterviews interviews={data.upcomingInterviews} />
            <DashboardStageBreakdown
              stageCounts={data.stageCounts}
              totalApplications={totalApplications}
            />
            <DashboardWeeklyActivity weeklyActivity={data.weeklyActivity} />
          </div>

          <DashboardRecentActivity items={data.recentActivity} />
        </>
      )}
    </div>
  );
}
