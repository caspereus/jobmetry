"use client";

import type { AnalyticsParams } from "@/lib/analytics/params";
import { getAnalyticsPresetOptions } from "@/lib/analytics/params";
import { SelectField } from "@/components/motion/select-field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslations } from "@/hooks/use-translations";
import type { AnalyticsDateRange } from "@/types/analytics";
import { cn } from "@/lib/utils";

type AnalyticsDateFilterProps = {
  dateRange: AnalyticsDateRange;
  params: AnalyticsParams;
  onParamsChange: (patch: Partial<AnalyticsParams>) => void;
  className?: string;
  submittedLabel?: string;
};

function formatDisplayDate(dateKey: string) {
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${dateKey}T12:00:00`));
}

export function AnalyticsDateFilter({
  dateRange,
  params,
  onParamsChange,
  className,
  submittedLabel,
}: AnalyticsDateFilterProps) {
  const { t } = useTranslations();
  const presetOptions = getAnalyticsPresetOptions(t);

  return (
    <section
      aria-label={t("analytics.dateFilter.ariaLabel")}
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className="min-w-0 space-y-0.5">
        <p className="text-sm text-muted-foreground">
          {formatDisplayDate(dateRange.from)} {t("common.to")}{" "}
          {formatDisplayDate(dateRange.to)}
          {submittedLabel ? (
            <span className="text-muted-foreground/80"> · {submittedLabel}</span>
          ) : null}
        </p>
        <p className="text-xs text-muted-foreground">
          {t("analytics.view.minSampleHint")}
        </p>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-end">
        <div className="min-w-0 w-full sm:w-auto sm:min-w-[10rem]">
          <Label htmlFor="analytics-range-preset" className="mb-1.5 text-xs">
            {t("analytics.dateFilter.preset")}
          </Label>
          <SelectField
            id="analytics-range-preset"
            value={params.preset}
            onChange={(value) =>
              onParamsChange({
                preset: value as AnalyticsParams["preset"],
                from: null,
                to: null,
              })
            }
            options={presetOptions}
          />
        </div>

        {params.preset === "custom" ? (
          <>
            <div className="min-w-0 w-full sm:w-auto sm:min-w-[10rem]">
              <Label htmlFor="analytics-range-from" className="mb-1.5 text-xs">
                {t("analytics.dateFilter.from")}
              </Label>
              <Input
                id="analytics-range-from"
                type="date"
                value={params.from ?? dateRange.from}
                onChange={(event) =>
                  onParamsChange({ from: event.target.value || null })
                }
              />
            </div>
            <div className="min-w-0 w-full sm:w-auto sm:min-w-[10rem]">
              <Label htmlFor="analytics-range-to" className="mb-1.5 text-xs">
                {t("analytics.dateFilter.to")}
              </Label>
              <Input
                id="analytics-range-to"
                type="date"
                value={params.to ?? dateRange.to}
                onChange={(event) =>
                  onParamsChange({ to: event.target.value || null })
                }
              />
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
