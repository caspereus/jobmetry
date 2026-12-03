"use client";

import {
  DashboardPanel,
  DashboardPanelEmpty,
} from "@/components/dashboard/dashboard-panels";
import { formatAnalyticsPercent } from "@/lib/analytics/helpers";
import { useTranslations } from "@/hooks/use-translations";
import type {
  AnalyticsConversionBreakdown,
  AnalyticsInterviewFormatBreakdown,
  AnalyticsInterviewStageBreakdown,
  AnalyticsRejectionStage,
  AnalyticsRoleWorkplaceRow,
  AnalyticsSourceBreakdown,
  AnalyticsStatusBucket,
  AnalyticsTimeSeriesPoint,
} from "@/types/analytics";
import { cn } from "@/lib/utils";

type InspectHandler = (payload: {
  title: string;
  description?: string;
  applicationIds: string[];
}) => void;

type AnalyticsApplicationsOverTimeProps = {
  points: AnalyticsTimeSeriesPoint[];
  onInspect: InspectHandler;
};

export function AnalyticsApplicationsOverTime({
  points,
  onInspect,
}: AnalyticsApplicationsOverTimeProps) {
  const { t } = useTranslations();
  const total = points.reduce((sum, point) => sum + point.count, 0);
  const maxCount = Math.max(...points.map((point) => point.count), 1);
  const chartLabelId = "analytics-applications-over-time-label";

  return (
    <DashboardPanel title={t("analytics.charts.overTime.title")}>
      {total === 0 ? (
        <DashboardPanelEmpty message={t("analytics.charts.overTime.empty")} />
      ) : (
        <div className="space-y-4">
          <p id={chartLabelId} className="sr-only">
            {t("analytics.charts.overTime.srLabel", { total })}
          </p>
          <div
            className="flex h-40 min-w-0 items-end gap-1 overflow-x-auto pb-1"
            role="list"
            aria-labelledby={chartLabelId}
          >
            {points.map((point) => {
              const height =
                point.count === 0
                  ? "8%"
                  : `${Math.max((point.count / maxCount) * 100, 12)}%`;
              const barAria =
                point.count === 1
                  ? t("analytics.charts.overTime.barAriaOne", {
                      label: point.label,
                      count: point.count,
                    })
                  : t("analytics.charts.overTime.barAriaMany", {
                      label: point.label,
                      count: point.count,
                    });

              return (
                <button
                  key={point.dateKey}
                  type="button"
                  role="listitem"
                  disabled={point.count === 0}
                  aria-label={barAria}
                  title={`${point.label}: ${point.count}`}
                  onClick={() =>
                    onInspect({
                      title: t("analytics.charts.overTime.inspectTitle", {
                        label: point.label,
                      }),
                      applicationIds: point.applicationIds,
                    })
                  }
                  className={cn(
                    "flex min-w-[2.25rem] flex-1 flex-col items-center gap-2",
                    point.count > 0 && "cursor-pointer",
                  )}
                >
                  <span className="text-xs font-medium text-foreground">
                    {point.count}
                  </span>
                  <div className="flex h-28 w-full items-end">
                    <div
                      className={cn(
                        "w-full rounded-t-md bg-muted/40 transition-all",
                        point.count > 0 && "bg-accent/70 hover:bg-accent/80",
                      )}
                      style={{ height }}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="max-w-full truncate text-xs text-muted-foreground">
                    {point.label}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-muted-foreground">
            {total === 1
              ? t("analytics.charts.overTime.footerOne", { total })
              : t("analytics.charts.overTime.footerMany", { total })}
          </p>
        </div>
      )}
    </DashboardPanel>
  );
}

type AnalyticsApplicationsBySourceProps = {
  items: AnalyticsSourceBreakdown[];
  onInspect: InspectHandler;
};

export function AnalyticsApplicationsBySource({
  items,
  onInspect,
}: AnalyticsApplicationsBySourceProps) {
  const { t } = useTranslations();
  const total = items.reduce((sum, item) => sum + item.count, 0);
  const maxCount = Math.max(...items.map((item) => item.count), 1);

  return (
    <DashboardPanel title={t("analytics.charts.bySource.title")}>
      {total === 0 ? (
        <DashboardPanelEmpty message={t("analytics.charts.bySource.empty")} />
      ) : (
        <ul className="space-y-3">
          {items.map((item) => {
            const width = `${Math.max((item.count / maxCount) * 100, 8)}%`;

            return (
              <li key={item.source}>
                <button
                  type="button"
                  className="w-full space-y-1.5 text-left"
                  aria-label={t("analytics.charts.bySource.rowAria", {
                    label: item.label,
                    count: item.count,
                  })}
                  onClick={() =>
                    onInspect({
                      title: t("analytics.charts.bySource.inspectTitle", {
                        label: item.label,
                      }),
                      applicationIds: item.applicationIds,
                    })
                  }
                >
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-medium text-foreground">{item.label}</span>
                    <span className="text-muted-foreground">
                      {item.count}
                      <span className="sr-only">
                        {t("analytics.charts.bySource.srApplications")}
                      </span>
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted/50">
                    <div
                      className="h-full rounded-full bg-foreground/70"
                      style={{ width }}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </DashboardPanel>
  );
}

type AnalyticsConversionBySourceProps = {
  items: AnalyticsSourceBreakdown[];
  onInspect: InspectHandler;
};

export function AnalyticsConversionBySource({
  items,
  onInspect,
}: AnalyticsConversionBySourceProps) {
  const { t } = useTranslations();

  if (items.length === 0) {
    return (
      <DashboardPanel title={t("analytics.charts.conversion.title")}>
        <DashboardPanelEmpty message={t("analytics.charts.conversion.empty")} />
      </DashboardPanel>
    );
  }

  return (
    <DashboardPanel title={t("analytics.charts.conversion.title")}>
      <div className="min-w-0 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border/60 text-xs text-muted-foreground">
              <th scope="col" className="px-2 py-2 font-medium">
                {t("analytics.charts.conversion.source")}
              </th>
              <th scope="col" className="px-2 py-2 font-medium">
                {t("analytics.charts.conversion.applications")}
              </th>
              <th scope="col" className="px-2 py-2 font-medium">
                {t("analytics.charts.conversion.responseRate")}
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.source} className="border-b border-border/40 last:border-0">
                <td className="px-2 py-2">
                  <button
                    type="button"
                    className="font-medium text-foreground hover:underline"
                    onClick={() =>
                      onInspect({
                        title: t("analytics.charts.conversion.inspectTitle", {
                          label: item.label,
                        }),
                        description: t("analytics.charts.conversion.inspectDescription"),
                        applicationIds: item.applicationIds,
                      })
                    }
                  >
                    {item.label}
                  </button>
                </td>
                <td className="px-2 py-2 text-muted-foreground">{item.count}</td>
                <td className="px-2 py-2">
                  {item.insufficientData ? (
                    <span
                      className="text-muted-foreground"
                      title={t("analytics.charts.conversion.sampleTooSmall", {
                        count: item.responseDenominator,
                      })}
                    >
                      {t("common.na")}
                      <span className="sr-only">
                        {t("analytics.charts.conversion.insufficientData", {
                          count: item.responseDenominator,
                        })}
                      </span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="font-medium text-foreground hover:underline"
                      aria-label={t("analytics.charts.conversion.responseRateAria", {
                        label: item.label,
                        rate: formatAnalyticsPercent(item.responseRate, t),
                      })}
                      onClick={() =>
                        onInspect({
                          title: t("analytics.charts.conversion.responsesTitle", {
                            label: item.label,
                          }),
                          description: t(
                            "analytics.charts.conversion.responsesDescription",
                            {
                              numerator: item.responseNumerator,
                              denominator: item.responseDenominator,
                            },
                          ),
                          applicationIds: item.respondedApplicationIds,
                        })
                      }
                    >
                      {formatAnalyticsPercent(item.responseRate, t)}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardPanel>
  );
}

type AnalyticsRejectionsByStageProps = {
  items: AnalyticsRejectionStage[];
  onInspect: InspectHandler;
};

export function AnalyticsRejectionsByStage({
  items,
  onInspect,
}: AnalyticsRejectionsByStageProps) {
  const { t } = useTranslations();
  const total = items.reduce((sum, item) => sum + item.count, 0);
  const maxCount = Math.max(...items.map((item) => item.count), 1);

  return (
    <DashboardPanel title={t("analytics.charts.rejections.title")}>
      {total === 0 ? (
        <DashboardPanelEmpty message={t("analytics.charts.rejections.empty")} />
      ) : (
        <ul className="space-y-3">
          {items.map((item) => {
            const width = `${Math.max((item.count / maxCount) * 100, 8)}%`;

            return (
              <li key={item.key}>
                <button
                  type="button"
                  className="w-full space-y-1.5 text-left"
                  aria-label={t("analytics.charts.rejections.rowAria", {
                    label: item.label,
                    count: item.count,
                  })}
                  onClick={() =>
                    onInspect({
                      title: item.label,
                      description: item.description,
                      applicationIds: item.applicationIds,
                    })
                  }
                >
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-medium text-foreground">{item.label}</span>
                    <span className="text-muted-foreground">
                      {item.count}
                      <span className="sr-only">
                        {t("analytics.charts.rejections.srRejections")}
                      </span>
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted/50">
                    <div
                      className="h-full rounded-full bg-destructive/70"
                      style={{ width }}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </DashboardPanel>
  );
}

type AnalyticsRoleWorkplaceProps = {
  items: AnalyticsRoleWorkplaceRow[];
  onInspect: InspectHandler;
};

export function AnalyticsRoleWorkplace({
  items,
  onInspect,
}: AnalyticsRoleWorkplaceProps) {
  const { t } = useTranslations();

  if (items.length === 0) {
    return (
      <DashboardPanel title={t("analytics.charts.roleWorkplace.title")}>
        <DashboardPanelEmpty message={t("analytics.charts.roleWorkplace.empty")} />
      </DashboardPanel>
    );
  }

  const preview = items.slice(0, 12);

  return (
    <DashboardPanel title={t("analytics.charts.roleWorkplace.title")}>
      <div className="min-w-0 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border/60 text-xs text-muted-foreground">
              <th scope="col" className="px-2 py-2 font-medium">
                {t("analytics.charts.roleWorkplace.role")}
              </th>
              <th scope="col" className="px-2 py-2 font-medium">
                {t("analytics.charts.roleWorkplace.workplace")}
              </th>
              <th scope="col" className="px-2 py-2 font-medium">
                {t("analytics.charts.roleWorkplace.count")}
              </th>
            </tr>
          </thead>
          <tbody>
            {preview.map((item) => (
              <tr
                key={`${item.role}-${item.workplaceKey}`}
                className="border-b border-border/40 last:border-0"
              >
                <td className="px-2 py-2 font-medium text-foreground">{item.role}</td>
                <td className="px-2 py-2 text-muted-foreground">
                  {item.workplaceLabel}
                </td>
                <td className="px-2 py-2">
                  <button
                    type="button"
                    className="font-medium text-foreground hover:underline"
                    aria-label={t("analytics.charts.roleWorkplace.rowAria", {
                      count: item.count,
                      role: item.role,
                      workplace: item.workplaceLabel,
                    })}
                    onClick={() =>
                      onInspect({
                        title: t("analytics.charts.roleWorkplace.inspectTitle", {
                          role: item.role,
                          workplace: item.workplaceLabel,
                        }),
                        applicationIds: item.applicationIds,
                      })
                    }
                  >
                    {item.count}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {items.length > preview.length ? (
        <p className="mt-3 text-xs text-muted-foreground">
          {t("analytics.charts.roleWorkplace.showingTop", {
            shown: preview.length,
            total: items.length,
          })}
        </p>
      ) : null}
    </DashboardPanel>
  );
}

type AnalyticsStatusDistributionProps = {
  items: AnalyticsStatusBucket[];
  onInspect: InspectHandler;
};

export function AnalyticsStatusDistribution({
  items,
  onInspect,
}: AnalyticsStatusDistributionProps) {
  const { t } = useTranslations();
  const total = items.reduce((sum, item) => sum + item.count, 0);
  const maxCount = Math.max(...items.map((item) => item.count), 1);

  return (
    <DashboardPanel title={t("analytics.charts.status.title")}>
      {total === 0 ? (
        <DashboardPanelEmpty message={t("analytics.charts.status.empty")} />
      ) : (
        <ul className="space-y-3">
          {items.map((item) => {
            const width = `${Math.max((item.count / maxCount) * 100, 8)}%`;
            const share = Math.round((item.count / total) * 100);

            return (
              <li key={item.status}>
                <button
                  type="button"
                  className="w-full space-y-1.5 text-left"
                  aria-label={t("analytics.charts.status.rowAria", {
                    label: item.label,
                    count: item.count,
                    share,
                  })}
                  onClick={() =>
                    onInspect({
                      title: t("analytics.charts.status.inspectTitle", {
                        label: item.label,
                      }),
                      applicationIds: item.applicationIds,
                    })
                  }
                >
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-medium text-foreground">{item.label}</span>
                    <span className="tabular-nums text-muted-foreground">
                      {item.count}
                      <span className="text-muted-foreground/70"> · {share}%</span>
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted/50">
                    <div
                      className="h-full rounded-full bg-foreground/70"
                      style={{ width }}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </DashboardPanel>
  );
}

type AnalyticsConversionBreakdownProps = {
  title: string;
  empty: string;
  dimensionLabel: string;
  items: AnalyticsConversionBreakdown[];
  onInspect: InspectHandler;
};

export function AnalyticsConversionBreakdownTable({
  title,
  empty,
  dimensionLabel,
  items,
  onInspect,
}: AnalyticsConversionBreakdownProps) {
  const { t } = useTranslations();

  if (items.length === 0) {
    return (
      <DashboardPanel title={title}>
        <DashboardPanelEmpty message={empty} />
      </DashboardPanel>
    );
  }

  return (
    <DashboardPanel title={title}>
      <div className="min-w-0 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border/60 text-xs text-muted-foreground">
              <th scope="col" className="px-2 py-2 font-medium">
                {dimensionLabel}
              </th>
              <th scope="col" className="px-2 py-2 font-medium">
                {t("analytics.charts.conversion.applications")}
              </th>
              <th scope="col" className="px-2 py-2 font-medium">
                {t("analytics.charts.conversion.responseRate")}
              </th>
              <th scope="col" className="px-2 py-2 font-medium">
                {t("analytics.charts.conversion.interviewRate")}
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.key} className="border-b border-border/40 last:border-0">
                <td className="px-2 py-2">
                  <button
                    type="button"
                    className="font-medium text-foreground hover:underline"
                    onClick={() =>
                      onInspect({
                        title: item.label,
                        applicationIds: item.applicationIds,
                      })
                    }
                  >
                    {item.label}
                  </button>
                </td>
                <td className="px-2 py-2 text-muted-foreground">{item.count}</td>
                <td className="px-2 py-2">
                  {item.insufficientData ? (
                    <span className="text-muted-foreground">{t("common.na")}</span>
                  ) : (
                    <button
                      type="button"
                      className="font-medium text-foreground hover:underline"
                      onClick={() =>
                        onInspect({
                          title: t("analytics.charts.conversion.responsesTitle", {
                            label: item.label,
                          }),
                          description: t(
                            "analytics.charts.conversion.responsesDescription",
                            {
                              numerator: item.responseNumerator,
                              denominator: item.responseDenominator,
                            },
                          ),
                          applicationIds: item.respondedApplicationIds,
                        })
                      }
                    >
                      {formatAnalyticsPercent(item.responseRate, t)}
                    </button>
                  )}
                </td>
                <td className="px-2 py-2">
                  {item.interviewDenominator < 3 ? (
                    <span className="text-muted-foreground">{t("common.na")}</span>
                  ) : (
                    <button
                      type="button"
                      className="font-medium text-foreground hover:underline"
                      onClick={() =>
                        onInspect({
                          title: t("analytics.charts.conversion.interviewsTitle", {
                            label: item.label,
                          }),
                          description: t(
                            "analytics.charts.conversion.interviewsDescription",
                            {
                              numerator: item.interviewNumerator,
                              denominator: item.interviewDenominator,
                            },
                          ),
                          applicationIds: item.interviewedApplicationIds,
                        })
                      }
                    >
                      {formatAnalyticsPercent(item.interviewRate, t)}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardPanel>
  );
}

type AnalyticsInterviewStagesProps = {
  items: AnalyticsInterviewStageBreakdown[];
  onInspect: InspectHandler;
};

export function AnalyticsInterviewStages({
  items,
  onInspect,
}: AnalyticsInterviewStagesProps) {
  const { t } = useTranslations();

  if (items.length === 0) {
    return (
      <DashboardPanel title={t("analytics.charts.interviewStages.title")}>
        <DashboardPanelEmpty
          message={t("analytics.charts.interviewStages.empty")}
        />
      </DashboardPanel>
    );
  }

  return (
    <DashboardPanel title={t("analytics.charts.interviewStages.title")}>
      <div className="min-w-0 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border/60 text-xs text-muted-foreground">
              <th scope="col" className="px-2 py-2 font-medium">
                {t("analytics.charts.interviewStages.stage")}
              </th>
              <th scope="col" className="px-2 py-2 font-medium">
                {t("analytics.charts.interviewStages.count")}
              </th>
              <th scope="col" className="px-2 py-2 font-medium">
                {t("analytics.charts.interviewStages.passRate")}
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.key} className="border-b border-border/40 last:border-0">
                <td className="px-2 py-2">
                  <button
                    type="button"
                    className="font-medium text-foreground hover:underline"
                    onClick={() =>
                      onInspect({
                        title: item.label,
                        applicationIds: item.applicationIds,
                      })
                    }
                  >
                    {item.label}
                  </button>
                </td>
                <td className="px-2 py-2 text-muted-foreground">{item.count}</td>
                <td className="px-2 py-2">
                  {item.insufficientData ? (
                    <span className="text-muted-foreground">{t("common.na")}</span>
                  ) : (
                    <button
                      type="button"
                      className="font-medium text-foreground hover:underline"
                      onClick={() =>
                        onInspect({
                          title: t("analytics.charts.interviewStages.passedTitle", {
                            label: item.label,
                          }),
                          description: t(
                            "analytics.charts.interviewStages.passedDescription",
                            {
                              numerator: item.passNumerator,
                              denominator: item.passDenominator,
                            },
                          ),
                          applicationIds: item.passedApplicationIds,
                        })
                      }
                    >
                      {formatAnalyticsPercent(item.passRate, t)}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardPanel>
  );
}

type AnalyticsInterviewFormatsProps = {
  items: AnalyticsInterviewFormatBreakdown[];
  onInspect: InspectHandler;
};

export function AnalyticsInterviewFormats({
  items,
  onInspect,
}: AnalyticsInterviewFormatsProps) {
  const { t } = useTranslations();
  const total = items.reduce((sum, item) => sum + item.count, 0);
  const maxCount = Math.max(...items.map((item) => item.count), 1);

  return (
    <DashboardPanel title={t("analytics.charts.interviewFormats.title")}>
      {total === 0 ? (
        <DashboardPanelEmpty
          message={t("analytics.charts.interviewFormats.empty")}
        />
      ) : (
        <ul className="space-y-3">
          {items.map((item) => {
            const width = `${Math.max((item.count / maxCount) * 100, 8)}%`;

            return (
              <li key={item.key}>
                <button
                  type="button"
                  className="w-full space-y-1.5 text-left"
                  aria-label={t("analytics.charts.interviewFormats.rowAria", {
                    label: item.label,
                    count: item.count,
                  })}
                  onClick={() =>
                    onInspect({
                      title: t("analytics.charts.interviewFormats.inspectTitle", {
                        label: item.label,
                      }),
                      applicationIds: item.applicationIds,
                    })
                  }
                >
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-medium text-foreground">{item.label}</span>
                    <span className="text-muted-foreground">{item.count}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted/50">
                    <div
                      className="h-full rounded-full bg-accent/70"
                      style={{ width }}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </DashboardPanel>
  );
}
