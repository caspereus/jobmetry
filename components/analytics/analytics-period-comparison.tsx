"use client";

import { formatAnalyticsPercent } from "@/lib/analytics/helpers";
import { useTranslations } from "@/hooks/use-translations";
import type { Translator } from "@/lib/i18n";
import type { AnalyticsPeriodComparison } from "@/types/analytics";
import { cn } from "@/lib/utils";

type AnalyticsPeriodComparisonProps = {
  comparison: AnalyticsPeriodComparison;
};

function formatDelta(deltaPoints: number | null, t: Translator) {
  if (deltaPoints === null) {
    return t("common.na");
  }

  const abs = Math.abs(deltaPoints);
  const formatted = Number.isInteger(abs) ? `${abs}` : abs.toFixed(1);

  if (deltaPoints > 0) {
    return t("analytics.periodComparison.up", { value: formatted });
  }

  if (deltaPoints < 0) {
    return t("analytics.periodComparison.down", { value: formatted });
  }

  return t("analytics.periodComparison.flat");
}

export function AnalyticsPeriodComparisonCard({
  comparison,
}: AnalyticsPeriodComparisonProps) {
  const { t } = useTranslations();

  if (!comparison.available) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-border/60 bg-card px-4 py-3.5 sm:px-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-base font-semibold text-foreground">
          {t("analytics.periodComparison.title")}
        </p>
        <p className="text-xs text-muted-foreground">
          {t("analytics.periodComparison.vsPrevious", {
            from: comparison.previousFrom,
            to: comparison.previousTo,
            count: comparison.previousTotal,
          })}
        </p>
      </div>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {comparison.deltas.map((delta) => {
          const tone =
            delta.deltaPoints === null
              ? "muted"
              : delta.deltaPoints > 0
                ? "up"
                : delta.deltaPoints < 0
                  ? "down"
                  : "flat";

          return (
            <li
              key={delta.key}
              className="rounded-xl border border-border/40 bg-muted/20 px-3 py-2.5"
            >
              <p className="text-xs font-medium text-muted-foreground">
                {delta.label}
              </p>
              <div className="mt-1 flex items-baseline justify-between gap-2">
                <p className="text-lg font-semibold tabular-nums text-foreground">
                  {formatAnalyticsPercent(delta.currentRate, t)}
                </p>
                <p
                  className={cn(
                    "text-xs font-medium tabular-nums",
                    tone === "up" && "text-emerald-600 dark:text-emerald-400",
                    tone === "down" && "text-destructive",
                    (tone === "flat" || tone === "muted") &&
                      "text-muted-foreground",
                  )}
                >
                  {formatDelta(delta.deltaPoints, t)}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
