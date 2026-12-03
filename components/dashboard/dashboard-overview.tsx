"use client";

import Link from "next/link";

import { useTranslations } from "@/hooks/use-translations";
import type { DashboardStat, DashboardStatKey } from "@/types/dashboard";
import { cn } from "@/lib/utils";

const STAT_TONES: Record<DashboardStatKey, string> = {
  activeApplications: "text-foreground",
  submittedThisWeek: "text-foreground",
  activeInterviews: "text-foreground",
  offers: "text-success",
  rejections: "text-muted-foreground",
  overdueFollowUps: "text-warning",
};

type DashboardOverviewProps = {
  stats: DashboardStat[];
};

export function DashboardOverview({ stats }: DashboardOverviewProps) {
  const { t } = useTranslations();

  return (
    <div className="overflow-hidden rounded-2xl border border-border/60 bg-card">
      <div className="grid grid-cols-2 divide-border/50 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x">
        {stats.map((stat, index) => {
          const isAlert = stat.key === "overdueFollowUps" && stat.value > 0;
          const className = cn(
            "group flex min-w-0 flex-col gap-1 px-3.5 py-3.5 transition sm:px-5 sm:py-4",
            index >= 2 && "border-t border-border/50 sm:border-t-0",
            index >= 3 && "sm:border-t sm:border-border/50 lg:border-t-0",
            isAlert && "bg-warning/5",
            stat.href && "hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/40",
          );

          const content = (
            <>
              <p className="text-[0.6875rem] font-medium leading-snug text-muted-foreground">
                {stat.label}
              </p>
              <p
                className={cn(
                  "text-2xl font-semibold tracking-tight tabular-nums",
                  STAT_TONES[stat.key],
                )}
              >
                {stat.value}
              </p>
              {stat.hint ? (
                <p className="text-[0.6875rem] leading-snug text-muted-foreground">
                  {stat.hint}
                </p>
              ) : null}
            </>
          );

          if (stat.href) {
            return (
              <Link
                key={stat.key}
                href={stat.href}
                className={className}
                aria-label={t("dashboard.overview.statAria", {
                  label: stat.label,
                  value: stat.value,
                  hint: stat.hint ?? "",
                })}
              >
                {content}
              </Link>
            );
          }

          return (
            <div key={stat.key} className={className}>
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
}
