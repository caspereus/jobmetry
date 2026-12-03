import { addDays, startOfDay, toDateKey } from "@/lib/dashboard/dates";
import type { AnalyticsDatePreset, AnalyticsDateRange } from "@/types/analytics";
import type { Translator } from "@/lib/i18n";

export type AnalyticsParams = {
  preset: AnalyticsDatePreset;
  from: string | null;
  to: string | null;
};

export const DEFAULT_ANALYTICS_PRESET: AnalyticsDatePreset = "90d";

const PRESETS = new Set<AnalyticsDatePreset>([
  "30d",
  "90d",
  "365d",
  "all",
  "custom",
]);

function isValidDateKey(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

export function parseAnalyticsParams(
  searchParams: URLSearchParams,
): AnalyticsParams {
  const presetParam = searchParams.get("range");
  const preset =
    presetParam && PRESETS.has(presetParam as AnalyticsDatePreset)
      ? (presetParam as AnalyticsDatePreset)
      : DEFAULT_ANALYTICS_PRESET;

  const from = searchParams.get("from");
  const to = searchParams.get("to");

  return {
    preset,
    from: from && isValidDateKey(from) ? from : null,
    to: to && isValidDateKey(to) ? to : null,
  };
}

export function serializeAnalyticsParams(
  params: AnalyticsParams,
): URLSearchParams {
  const next = new URLSearchParams();

  if (params.preset !== DEFAULT_ANALYTICS_PRESET) {
    next.set("range", params.preset);
  }

  if (params.preset === "custom") {
    if (params.from) {
      next.set("from", params.from);
    }
    if (params.to) {
      next.set("to", params.to);
    }
  }

  return next;
}

export function analyticsParamsEqual(
  left: AnalyticsParams,
  right: AnalyticsParams,
) {
  return (
    left.preset === right.preset &&
    left.from === right.from &&
    left.to === right.to
  );
}

type ResolvedAnalyticsDateRange = {
  from: Date;
  to: Date;
};

export function resolveAnalyticsDateRange(
  params: AnalyticsParams,
  now = new Date(),
  earliestSubmission: Date | null = null,
): ResolvedAnalyticsDateRange {
  const end = startOfDay(now);

  if (params.preset === "custom" && params.from && params.to) {
    const from = startOfDay(new Date(`${params.from}T12:00:00`));
    const to = startOfDay(new Date(`${params.to}T12:00:00`));
    return { from, to: to >= from ? to : from };
  }

  if (params.preset === "all") {
    return {
      from: earliestSubmission ? startOfDay(earliestSubmission) : addDays(end, -365),
      to: end,
    };
  }

  const lookbackDays =
    params.preset === "30d"
      ? 30
      : params.preset === "365d"
        ? 365
        : 90;

  return {
    from: addDays(end, -(lookbackDays - 1)),
    to: end,
  };
}

export function toAnalyticsDateRange(
  params: AnalyticsParams,
  resolved: ResolvedAnalyticsDateRange,
): AnalyticsDateRange {
  return {
    preset: params.preset,
    from: toDateKey(resolved.from),
    to: toDateKey(resolved.to),
  };
}

export function getAnalyticsPresetOptions(t: Translator): Array<{
  value: AnalyticsDatePreset;
  label: string;
}> {
  return [
    { value: "30d", label: t("analytics.presets.30d") },
    { value: "90d", label: t("analytics.presets.90d") },
    { value: "365d", label: t("analytics.presets.365d") },
    { value: "all", label: t("analytics.presets.all") },
    { value: "custom", label: t("analytics.presets.custom") },
  ];
}
