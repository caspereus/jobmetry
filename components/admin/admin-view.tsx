"use client";

import {
  DashboardPanel,
  DashboardPanelEmpty,
} from "@/components/dashboard/dashboard-panels";
import { PageHeader } from "@/components/layout/page-header";
import { useTranslations } from "@/hooks/use-translations";
import type { Translator } from "@/lib/i18n";
import { getPageMetaForRoute } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import type { AdminMetrics } from "@/types/admin";

type AdminViewProps = {
  data: AdminMetrics;
};

const USAGE_STAT_KEYS = [
  "weeklyActiveUsers",
  "monthlyActiveUsers",
  "monthlyApplications",
] as const;

export function AdminView({ data }: AdminViewProps) {
  const { t, locale } = useTranslations();
  const meta = getPageMetaForRoute(t, "/admin");
  const monthTotal = data.applicationsByMonth.reduce(
    (sum, month) => sum + month.count,
    0,
  );
  const maxMonthCount = Math.max(
    ...data.applicationsByMonth.map((month) => month.count),
    1,
  );
  const dateLocale = locale === "id" ? "id-ID" : "en-US";
  const usersWithApplicationsHint = t("admin.stats.usersWithApplications.hint", {
    count: data.usersWithApplications,
    users: data.totalUsers,
  });

  const usageStats = USAGE_STAT_KEYS.map((key) => ({
    key,
    label: t(`admin.stats.${key}.label`),
    hint: t(`admin.stats.${key}.hint`),
    value:
      key === "weeklyActiveUsers"
        ? data.weeklyActiveUsers
        : key === "monthlyActiveUsers"
          ? data.monthlyActiveUsers
          : data.monthlyApplications,
  }));

  const coverageStats = [
    {
      key: "usersWithApplications",
      label: t("admin.stats.usersWithApplications.label"),
      hint: usersWithApplicationsHint,
      value: data.usersWithApplications,
    },
    {
      key: "totalApplications",
      label: t("admin.stats.totalApplications.label"),
      hint: t("admin.stats.totalApplications.hint"),
      value: data.totalApplications,
    },
  ];

  return (
    <div className="min-w-0 space-y-6 sm:space-y-8">
      <PageHeader
        title={meta.title}
        description={t("admin.summary", { users: data.totalUsers })}
        showOnMobile
      />

      <MetricRow stats={usageStats} t={t} />
      <MetricRow stats={coverageStats} t={t} columns={2} />

      <DashboardPanel title={t("admin.recentActivity.title")}>
        {data.recentUsers.length === 0 ? (
          <DashboardPanelEmpty message={t("admin.recentActivity.empty")} />
        ) : (
          <div className="space-y-3">
            <div className="min-w-0 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border/60 text-xs text-muted-foreground">
                    <th scope="col" className="px-2 py-2 font-medium">
                      {t("admin.recentActivity.account")}
                    </th>
                    <th scope="col" className="px-2 py-2 text-right font-medium">
                      {t("admin.recentActivity.applications")}
                    </th>
                    <th scope="col" className="px-2 py-2 font-medium">
                      {t("admin.recentActivity.lastSignedIn")}
                    </th>
                    <th scope="col" className="px-2 py-2 font-medium">
                      {t("admin.recentActivity.lastApplication")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentUsers.map((user, index) => {
                    const account = user.email ?? t("admin.recentActivity.noEmail");

                    return (
                      <tr
                        key={`${account}-${index}`}
                        className="border-b border-border/40 last:border-0"
                      >
                        <td className="max-w-[16rem] truncate px-2 py-2 font-medium text-foreground">
                          {account}
                        </td>
                        <td
                          className={cn(
                            "px-2 py-2 text-right tabular-nums",
                            user.applicationCount > 0
                              ? "text-foreground"
                              : "text-muted-foreground",
                          )}
                        >
                          {user.applicationCount}
                        </td>
                        <td className="whitespace-nowrap px-2 py-2 text-muted-foreground">
                          {formatActivityTime(
                            user.lastSignInAt,
                            dateLocale,
                            t("admin.recentActivity.neverSignedIn"),
                          )}
                        </td>
                        <td className="whitespace-nowrap px-2 py-2 text-muted-foreground">
                          {user.applicationCount === 0
                            ? t("admin.recentActivity.noApplications")
                            : formatActivityTime(
                                user.lastApplicationAt,
                                dateLocale,
                                t("admin.recentActivity.noApplications"),
                              )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="border-t border-border/50 pt-3 text-xs text-muted-foreground">
              {t("admin.recentActivity.footer")}
            </p>
          </div>
        )}
      </DashboardPanel>

      <DashboardPanel title={t("admin.applicationsByMonth.title")}>
        {monthTotal === 0 ? (
          <DashboardPanelEmpty
            message={t("admin.applicationsByMonth.empty")}
          />
        ) : (
          <div className="space-y-4">
            <div className="flex h-36 items-end justify-between gap-2">
              {data.applicationsByMonth.map((month) => {
                const height =
                  month.count === 0
                    ? "8%"
                    : `${Math.max((month.count / maxMonthCount) * 100, 12)}%`;
                const label = formatMonthLabel(month.month, dateLocale);

                return (
                  <div
                    key={month.month}
                    className="flex min-w-0 flex-1 flex-col items-center gap-1.5"
                  >
                    <span className="text-[0.6875rem] font-medium tabular-nums text-foreground">
                      {month.count}
                    </span>
                    <div className="flex h-28 w-full items-end">
                      <div
                        className={cn(
                          "w-full rounded-t-md bg-muted/40 transition-all",
                          month.count > 0 && "bg-accent/70",
                        )}
                        style={{ height }}
                        title={`${month.count} · ${label}`}
                      />
                    </div>
                    <span className="text-[0.6875rem] text-muted-foreground">
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="border-t border-border/50 pt-3 text-xs text-muted-foreground">
              {t("admin.applicationsByMonth.footer", { count: monthTotal })}
            </p>
          </div>
        )}
      </DashboardPanel>
    </div>
  );
}

function MetricRow({
  stats,
  t,
  columns = 3,
}: {
  stats: { key: string; label: string; hint: string; value: number }[];
  t: Translator;
  columns?: 2 | 3;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border/60 bg-card">
      <div
        className={cn(
          "grid grid-cols-1 divide-y divide-border/50 sm:divide-x sm:divide-y-0",
          columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3",
        )}
      >
        {stats.map((stat) => (
          <div
            key={stat.key}
            className="flex min-w-0 flex-col gap-1 px-5 py-5"
            aria-label={t("admin.statAria", {
              label: stat.label,
              value: stat.value,
              hint: stat.hint,
            })}
          >
            <p className="text-[0.6875rem] font-medium leading-snug text-muted-foreground">
              {stat.label}
            </p>
            <p className="text-3xl font-semibold tracking-tight tabular-nums text-foreground">
              {stat.value}
            </p>
            <p className="text-[0.6875rem] leading-snug text-muted-foreground">
              {stat.hint}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function formatMonthLabel(monthKey: string, dateLocale: string) {
  const [year, month] = monthKey.split("-").map(Number);
  if (!year || !month) {
    return monthKey;
  }

  return new Date(year, month - 1, 1).toLocaleDateString(dateLocale, {
    month: "short",
  });
}

function formatActivityTime(
  iso: string | null,
  dateLocale: string,
  empty: string,
) {
  if (!iso) {
    return empty;
  }

  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return empty;
  }

  return date.toLocaleString(dateLocale, {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}
