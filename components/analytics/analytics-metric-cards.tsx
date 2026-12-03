"use client";

import type { ReactNode } from "react";

import {
  formatAnalyticsDays,
  formatAnalyticsPercent,
} from "@/lib/analytics/helpers";
import { useTranslations } from "@/hooks/use-translations";
import type {
  AnalyticsDurationMetric,
  AnalyticsFunnelRates,
  AnalyticsOutcomeRates,
  AnalyticsRateMetric,
} from "@/types/analytics";
import { cn } from "@/lib/utils";

type InspectPayload = {
  title: string;
  description: string;
  applicationIds: string[];
};

type AnalyticsMetricCardsProps = {
  funnelRates: AnalyticsFunnelRates;
  durations: {
    averageResponseTime: AnalyticsDurationMetric;
    averageHiringProcess: AnalyticsDurationMetric;
  };
  outcomeRates: AnalyticsOutcomeRates;
  interviewTimeToFirst: AnalyticsDurationMetric;
  interviewPassRate: AnalyticsRateMetric;
  onInspect: (metric: InspectPayload) => void;
};

function RateCell({
  metric,
  onInspect,
  className,
}: {
  metric: AnalyticsRateMetric;
  onInspect: AnalyticsMetricCardsProps["onInspect"];
  className?: string;
}) {
  const { t } = useTranslations();
  const value = formatAnalyticsPercent(metric.rate, t);
  const detail = metric.insufficientData
    ? t("analytics.cards.needApplications", {
        min: metric.minSampleSize,
        count: metric.denominator,
      })
    : t("analytics.cards.numeratorOfDenominator", {
        numerator: metric.numerator,
        denominator: metric.denominator,
      });

  return (
    <MetricCell
      metric={metric}
      value={value}
      detail={detail}
      onInspect={onInspect}
      className={className}
    />
  );
}

function DurationCell({
  metric,
  onInspect,
  className,
}: {
  metric: AnalyticsDurationMetric;
  onInspect: AnalyticsMetricCardsProps["onInspect"];
  className?: string;
}) {
  const { t } = useTranslations();
  const value = formatAnalyticsDays(metric.averageDays, t);
  const detail = metric.insufficientData
    ? t("analytics.cards.needRecords", {
        min: metric.minSampleSize,
        count: metric.sampleSize,
      })
    : metric.sampleSize === 1
      ? t("analytics.cards.basedOnOne", { count: metric.sampleSize })
      : t("analytics.cards.basedOnMany", { count: metric.sampleSize });

  return (
    <MetricCell
      metric={metric}
      value={value}
      detail={detail}
      onInspect={onInspect}
      className={className}
    />
  );
}

function MetricCell({
  metric,
  value,
  detail,
  onInspect,
  className,
}: {
  metric: AnalyticsRateMetric | AnalyticsDurationMetric;
  value: string;
  detail: string;
  onInspect: AnalyticsMetricCardsProps["onInspect"];
  className?: string;
}) {
  const { t } = useTranslations();
  const hasApplications = metric.applicationIds.length > 0;

  return (
    <button
      type="button"
      onClick={() =>
        onInspect({
          title: metric.label,
          description: metric.definition,
          applicationIds: metric.applicationIds,
        })
      }
      disabled={!hasApplications}
      aria-label={t("analytics.cards.inspectAria", {
        label: metric.label,
        value,
        detail,
      })}
      className={cn(
        "flex flex-col gap-1 px-4 py-3.5 text-left transition sm:px-5 sm:py-4",
        hasApplications
          ? "hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/40"
          : "cursor-default opacity-80",
        className,
      )}
    >
      <p className="text-xs font-medium whitespace-nowrap text-muted-foreground">
        {metric.label}
      </p>
      <p className="text-2xl font-semibold tracking-tight tabular-nums text-foreground">
        {value}
      </p>
      <p className="text-xs leading-snug text-muted-foreground">{detail}</p>
    </button>
  );
}

function MetricSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border/60 bg-card">
      <div className="border-b border-border/50 px-4 py-2.5 sm:px-5">
        <p className="text-base font-semibold text-foreground">
          {title}
        </p>
      </div>
      {children}
    </div>
  );
}

export function AnalyticsMetricCards({
  funnelRates,
  durations,
  outcomeRates,
  interviewTimeToFirst,
  interviewPassRate,
  onInspect,
}: AnalyticsMetricCardsProps) {
  const { t } = useTranslations();

  return (
    <div className="space-y-4">
      <MetricSection title={t("analytics.sections.funnel")}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-border/50">
          <RateCell
            metric={funnelRates.applicationToResponse}
            onInspect={onInspect}
          />
          <RateCell
            metric={funnelRates.responseToInterview}
            onInspect={onInspect}
          />
          <RateCell
            metric={funnelRates.interviewToOffer}
            onInspect={onInspect}
            className="border-t border-border/50 sm:border-t-0"
          />
          <DurationCell
            metric={durations.averageResponseTime}
            onInspect={onInspect}
            className="border-t border-border/50 lg:border-t-0"
          />
          <DurationCell
            metric={durations.averageHiringProcess}
            onInspect={onInspect}
            className="col-span-2 border-t border-border/50 sm:col-span-1 lg:border-t-0"
          />
        </div>
      </MetricSection>

      <MetricSection title={t("analytics.sections.outcomes")}>
        <div className="grid grid-cols-2 sm:grid-cols-4 sm:divide-x sm:divide-border/50">
          <RateCell metric={outcomeRates.winRate} onInspect={onInspect} />
          <RateCell metric={outcomeRates.ghostRate} onInspect={onInspect} />
          <RateCell
            metric={outcomeRates.withdrawRate}
            onInspect={onInspect}
            className="border-t border-border/50 sm:border-t-0"
          />
          <RateCell
            metric={outcomeRates.offerAcceptanceRate}
            onInspect={onInspect}
            className="border-t border-border/50 sm:border-t-0"
          />
        </div>
      </MetricSection>

      <MetricSection title={t("analytics.sections.interviews")}>
        <div className="grid grid-cols-2 divide-x divide-border/50">
          <DurationCell
            metric={interviewTimeToFirst}
            onInspect={onInspect}
          />
          <RateCell metric={interviewPassRate} onInspect={onInspect} />
        </div>
      </MetricSection>
    </div>
  );
}
