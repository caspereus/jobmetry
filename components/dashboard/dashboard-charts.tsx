"use client";

import type { StageCount, WeeklyActivityDay } from "@/types/dashboard";
import {
  DashboardPanel,
  DashboardPanelEmpty,
} from "@/components/dashboard/dashboard-panels";
import { useTranslations } from "@/hooks/use-translations";
import { cn } from "@/lib/utils";

type DashboardStageBreakdownProps = {
  stageCounts: StageCount[];
  totalApplications: number;
};

export function DashboardStageBreakdown({
  stageCounts,
  totalApplications,
}: DashboardStageBreakdownProps) {
  const { t } = useTranslations();
  const maxCount = Math.max(...stageCounts.map((stage) => stage.count), 1);

  return (
    <DashboardPanel
      title={t("dashboard.panels.stageBreakdown")}
      headingLevel="h2"
    >
      {stageCounts.length === 0 ? (
        <DashboardPanelEmpty message={t("dashboard.panels.stageBreakdownEmpty")} />
      ) : (
        <ul className="space-y-3">
          {stageCounts.map((stage) => {
            const width = `${Math.max((stage.count / maxCount) * 100, 8)}%`;

            return (
              <li key={stage.status} className="space-y-1.5">
                <div className="flex min-w-0 items-center justify-between gap-3 text-xs">
                  <span className="min-w-0 truncate font-medium text-foreground">
                    {stage.label}
                  </span>
                  <span className="shrink-0 tabular-nums text-muted-foreground">
                    {stage.count}
                  </span>
                </div>
                <div
                  className="h-1.5 overflow-hidden rounded-full bg-muted/50"
                  role="presentation"
                >
                  <div
                    className="h-full rounded-full bg-foreground/70 transition-all"
                    style={{ width }}
                  />
                </div>
              </li>
            );
          })}
          <li className="border-t border-border/50 pt-3 text-xs text-muted-foreground">
            {t("dashboard.panels.totalApplications", {
              count: totalApplications,
            })}
          </li>
        </ul>
      )}
    </DashboardPanel>
  );
}

type DashboardWeeklyActivityProps = {
  weeklyActivity: WeeklyActivityDay[];
};

export function DashboardWeeklyActivity({
  weeklyActivity,
}: DashboardWeeklyActivityProps) {
  const { t } = useTranslations();
  const maxCount = Math.max(...weeklyActivity.map((day) => day.count), 1);
  const weekTotal = weeklyActivity.reduce((sum, day) => sum + day.count, 0);

  return (
    <DashboardPanel
      title={t("dashboard.panels.weeklyActivity")}
      headingLevel="h2"
    >
      {weekTotal === 0 ? (
        <DashboardPanelEmpty message={t("dashboard.panels.weeklyActivityEmpty")} />
      ) : (
        <div className="space-y-4">
          <div className="flex h-32 items-end justify-between gap-2">
            {weeklyActivity.map((day) => {
              const height =
                day.count === 0
                  ? "8%"
                  : `${Math.max((day.count / maxCount) * 100, 12)}%`;

              return (
                <div
                  key={day.dateKey}
                  className="flex min-w-0 flex-1 flex-col items-center gap-1.5"
                >
                  <span className="text-[0.6875rem] font-medium tabular-nums text-foreground">
                    {day.count}
                  </span>
                  <div className="flex h-24 w-full items-end">
                    <div
                      className={cn(
                        "w-full rounded-t-md bg-muted/40 transition-all",
                        day.count > 0 && "bg-accent/70",
                      )}
                      style={{ height }}
                      title={`${day.count} · ${day.label}`}
                    />
                  </div>
                  <span className="text-[0.6875rem] text-muted-foreground">
                    {day.label}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="border-t border-border/50 pt-3 text-xs text-muted-foreground">
            {t("dashboard.panels.weeklySubmissions", { count: weekTotal })}
          </p>
        </div>
      )}
    </DashboardPanel>
  );
}
