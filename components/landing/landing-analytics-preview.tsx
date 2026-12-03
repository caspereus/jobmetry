"use client";

import { useTranslations } from "@/hooks/use-translations";
import { localeToIntl, type Translator } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const chartPointDates = [
  { date: new Date(Date.UTC(2026, 4, 19)), count: 3 },
  { date: new Date(Date.UTC(2026, 4, 26)), count: 5 },
  { date: new Date(Date.UTC(2026, 5, 2)), count: 4 },
  { date: new Date(Date.UTC(2026, 5, 9)), count: 7 },
  { date: new Date(Date.UTC(2026, 5, 16)), count: 6 },
  { date: new Date(Date.UTC(2026, 5, 23)), count: 9 },
  { date: new Date(Date.UTC(2026, 5, 30)), count: 8 },
  { date: new Date(Date.UTC(2026, 6, 7)), count: 11 },
] as const;

const chartMax = Math.max(...chartPointDates.map((point) => point.count));

function getFunnelRates(t: Translator) {
  return [
    {
      key: "responseRate",
      label: t("analytics.metrics.responseRate.label"),
      value: "68%",
      detail: t("landing.previews.analytics.ofApplications", {
        numerator: 34,
        denominator: 50,
      }),
    },
    {
      key: "interviewRate",
      label: t("analytics.metrics.interviewRate.label"),
      value: "42%",
      detail: t("landing.previews.analytics.ofResponses", {
        numerator: 14,
        denominator: 33,
      }),
    },
    {
      key: "offerRate",
      label: t("analytics.metrics.offerRate.label"),
      value: "21%",
      detail: t("landing.previews.analytics.ofInterviews", {
        numerator: 3,
        denominator: 14,
      }),
    },
  ] as const;
}

function formatChartLabel(date: Date, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function LandingAnalyticsPreview({ className }: { className?: string }) {
  const { locale, t } = useTranslations();
  const intlLocale = localeToIntl(locale);
  const funnelRates = getFunnelRates(t);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border/50 bg-card",
        className,
      )}
    >
      <p className="border-b border-border/50 px-4 py-3 text-sm text-foreground sm:px-5">
        {t("analytics.view.submittedInRangeMany", { count: 50 })}
      </p>

      <div className="grid grid-cols-1 divide-y divide-border/50 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {funnelRates.map((rate) => (
          <div key={rate.key} className="flex flex-col gap-1 px-4 py-3.5 sm:px-5 sm:py-4">
            <p className="text-xs font-medium text-foreground">{rate.label}</p>
            <p className="text-2xl font-semibold tracking-tight tabular-nums text-foreground">
              {rate.value}
            </p>
            <p className="text-xs leading-snug text-foreground">{rate.detail}</p>
          </div>
        ))}
      </div>

      <div className="border-t border-border/50 px-4 py-4 sm:px-5 sm:py-5">
        <h3 className="text-sm font-semibold text-foreground">
          {t("analytics.charts.overTime.title")}
        </h3>
        <div className="mt-4 flex h-36 items-end gap-1 sm:h-40">
          {chartPointDates.map((point) => {
            const height = `${Math.max((point.count / chartMax) * 100, 12)}%`;
            const label = formatChartLabel(point.date, intlLocale);

            return (
              <div
                key={point.date.toISOString()}
                className="flex min-w-0 flex-1 flex-col items-center gap-1.5 sm:gap-2"
              >
                <span className="text-xs font-medium text-foreground">
                  {point.count}
                </span>
                <div className="flex h-24 w-full items-end sm:h-28">
                  <div
                    className="w-full rounded-t-md bg-accent/70"
                    style={{ height }}
                  />
                </div>
                <span className="max-w-full truncate text-[0.625rem] text-foreground">
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
