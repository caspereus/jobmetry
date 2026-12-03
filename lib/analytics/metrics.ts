import {
  addDays,
  daysBetween,
  parseDateKey,
  startOfDay,
  toDateKey,
} from "@/lib/dashboard/dates";
import {
  buildStagesByApplication,
  computeAverage,
  computeRate,
  filterApplicationsByDateRange,
  formatSourceLabel,
  getFirstInterviewDate,
  getSubmissionDate,
  hasEmployerResponse,
  isAccepted,
  isGhosted,
  isRejection,
  isSubmittedApplication,
  isTerminalApplication,
  isWithdrawn,
  MIN_ANALYTICS_SAMPLE_SIZE,
  normalizeSource,
  reachedInterviewStage,
  receivedOffer,
} from "@/lib/analytics/helpers";
import type { AnalyticsParams } from "@/lib/analytics/params";
import {
  resolveAnalyticsDateRange,
  toAnalyticsDateRange,
} from "@/lib/analytics/params";
import type {
  ApplicationStatus,
  JobApplicationWithCompany,
} from "@/types/applications";
import {
  getApplicationStatusLabels,
  getEmploymentTypeLabels,
  getWorkplaceTypeLabels,
} from "@/lib/i18n/labels/applications";
import {
  getInterviewFormatLabels,
  getInterviewStageTypeLabels,
} from "@/lib/i18n/labels/interviews";
import type { Translator } from "@/lib/i18n";
import type {
  AnalyticsApplicationRef,
  AnalyticsConversionBreakdown,
  AnalyticsData,
  AnalyticsDurationMetric,
  AnalyticsInterviewFormatBreakdown,
  AnalyticsInterviewMetrics,
  AnalyticsInterviewStageBreakdown,
  AnalyticsOutcomeRates,
  AnalyticsPeriodComparison,
  AnalyticsRateDelta,
  AnalyticsRateMetric,
  AnalyticsRejectionStage,
  AnalyticsRoleWorkplaceRow,
  AnalyticsSourceBreakdown,
  AnalyticsStatusBucket,
  AnalyticsTimeSeriesPoint,
} from "@/types/analytics";
import type { InterviewStage } from "@/types/interviews";

type BuildAnalyticsMetricsInput = {
  applications: JobApplicationWithCompany[];
  interviewStages: InterviewStage[];
  params: AnalyticsParams;
  t: Translator;
  now?: Date;
};

function buildApplicationIndex(
  applications: JobApplicationWithCompany[],
): Record<string, AnalyticsApplicationRef> {
  const index: Record<string, AnalyticsApplicationRef> = {};

  for (const application of applications) {
    index[application.id] = {
      id: application.id,
      position: application.position,
      companyName: application.company.name,
      currentStatus: application.currentStatus,
      href: `/applications/${application.id}`,
    };
  }

  return index;
}

function buildRateMetric(
  key: string,
  label: string,
  definition: string,
  numeratorIds: string[],
  denominatorIds: string[],
): AnalyticsRateMetric {
  const numerator = numeratorIds.length;
  const denominator = denominatorIds.length;
  const rate = computeRate(numerator, denominator);

  return {
    key,
    label,
    definition,
    rate,
    numerator,
    denominator,
    minSampleSize: MIN_ANALYTICS_SAMPLE_SIZE,
    insufficientData: denominator < MIN_ANALYTICS_SAMPLE_SIZE,
    applicationIds: numeratorIds,
  };
}

function buildDurationMetric(
  key: string,
  label: string,
  definition: string,
  dayValues: Array<{ id: string; days: number }>,
): AnalyticsDurationMetric {
  const sampleSize = dayValues.length;
  const averageDays = computeAverage(dayValues.map((entry) => entry.days));

  return {
    key,
    label,
    definition,
    averageDays,
    sampleSize,
    minSampleSize: MIN_ANALYTICS_SAMPLE_SIZE,
    insufficientData: sampleSize < MIN_ANALYTICS_SAMPLE_SIZE,
    applicationIds: dayValues.map((entry) => entry.id),
  };
}

function getTimeSeriesGranularity(from: Date, to: Date): "day" | "week" | "month" {
  const spanDays = daysBetween(from, to) + 1;

  if (spanDays <= 45) {
    return "day";
  }

  if (spanDays <= 210) {
    return "week";
  }

  return "month";
}

function formatTimeSeriesLabel(dateKey: string, granularity: "day" | "week" | "month") {
  const date = parseDateKey(dateKey);

  if (granularity === "month") {
    return new Intl.DateTimeFormat(undefined, {
      month: "short",
      year: "numeric",
    }).format(date);
  }

  if (granularity === "week") {
    return new Intl.DateTimeFormat(undefined, {
      month: "short",
      day: "numeric",
    }).format(date);
  }

  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(date);
}

function startOfWeek(date: Date): Date {
  const next = startOfDay(date);
  const day = next.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  next.setDate(next.getDate() + diff);
  return next;
}

function startOfMonth(date: Date): Date {
  const next = startOfDay(date);
  next.setDate(1);
  return next;
}

function getBucketKey(date: Date, granularity: "day" | "week" | "month"): string {
  if (granularity === "week") {
    return toDateKey(startOfWeek(date));
  }

  if (granularity === "month") {
    return toDateKey(startOfMonth(date));
  }

  return toDateKey(date);
}

function buildApplicationsOverTime(
  applications: JobApplicationWithCompany[],
  from: Date,
  to: Date,
): AnalyticsTimeSeriesPoint[] {
  const granularity = getTimeSeriesGranularity(from, to);
  const buckets = new Map<string, string[]>();

  for (const application of applications) {
    const submissionDate = getSubmissionDate(application);
    if (!submissionDate) continue;

    const bucketKey = getBucketKey(submissionDate, granularity);
    const existing = buckets.get(bucketKey) ?? [];
    existing.push(application.id);
    buckets.set(bucketKey, existing);
  }

  const points: AnalyticsTimeSeriesPoint[] = [];
  let cursor =
    granularity === "month"
      ? startOfMonth(from)
      : granularity === "week"
        ? startOfWeek(from)
        : startOfDay(from);

  while (cursor <= to) {
    const dateKey = getBucketKey(cursor, granularity);
    const applicationIds = buckets.get(dateKey) ?? [];

    if (!points.some((point) => point.dateKey === dateKey)) {
      points.push({
        dateKey,
        label: formatTimeSeriesLabel(dateKey, granularity),
        count: applicationIds.length,
        applicationIds,
      });
    }

    if (granularity === "month") {
      const nextMonth = new Date(cursor);
      nextMonth.setMonth(nextMonth.getMonth() + 1);
      cursor = startOfMonth(nextMonth);
    } else if (granularity === "week") {
      cursor = addDays(cursor, 7);
    } else {
      cursor = addDays(cursor, 1);
    }
  }

  return points;
}

function buildApplicationsBySource(
  applications: JobApplicationWithCompany[],
  t: Translator,
): AnalyticsSourceBreakdown[] {
  const groups = new Map<
    string,
    { applicationIds: string[]; respondedIds: string[] }
  >();

  for (const application of applications) {
    if (!isSubmittedApplication(application)) continue;

    const source = normalizeSource(application.source);
    const group = groups.get(source) ?? { applicationIds: [], respondedIds: [] };
    group.applicationIds.push(application.id);

    if (hasEmployerResponse(application)) {
      group.respondedIds.push(application.id);
    }

    groups.set(source, group);
  }

  return [...groups.entries()]
    .map(([source, group]) => {
      const responseRate = computeRate(
        group.respondedIds.length,
        group.applicationIds.length,
      );

      return {
        source,
        label: formatSourceLabel(source, t),
        count: group.applicationIds.length,
        responseRate,
        responseNumerator: group.respondedIds.length,
        responseDenominator: group.applicationIds.length,
        insufficientData:
          group.applicationIds.length < MIN_ANALYTICS_SAMPLE_SIZE,
        applicationIds: group.applicationIds,
        respondedApplicationIds: group.respondedIds,
      };
    })
    .sort((left, right) => right.count - left.count);
}

function classifyRejectionStage(
  application: JobApplicationWithCompany,
  stagesByApplication: Map<string, InterviewStage[]>,
): AnalyticsRejectionStage["key"] {
  const stages = stagesByApplication.get(application.id) ?? [];

  if (stages.length === 0) {
    return "application_review";
  }

  const hasPassedStage = stages.some((stage) =>
    ["passed", "completed"].includes(stage.status),
  );
  const hasFailedStage = stages.some((stage) => stage.status === "failed");

  if (hasFailedStage) {
    return "interview";
  }

  if (hasPassedStage) {
    return "post_interview";
  }

  return "interview";
}

const REJECTION_STAGE_KEYS = [
  "application_review",
  "interview",
  "post_interview",
] as const;

function getRejectionStageMeta(
  t: Translator,
): Record<
  AnalyticsRejectionStage["key"],
  Pick<AnalyticsRejectionStage, "label" | "description">
> {
  return {
    application_review: {
      label: t("analytics.rejections.applicationReview.label"),
      description: t("analytics.rejections.applicationReview.description"),
    },
    interview: {
      label: t("analytics.rejections.interviewStage.label"),
      description: t("analytics.rejections.interviewStage.description"),
    },
    post_interview: {
      label: t("analytics.rejections.afterInterview.label"),
      description: t("analytics.rejections.afterInterview.description"),
    },
  };
}

function buildRejectionsByStage(
  applications: JobApplicationWithCompany[],
  stagesByApplication: Map<string, InterviewStage[]>,
  t: Translator,
): AnalyticsRejectionStage[] {
  const rejectionStageMeta = getRejectionStageMeta(t);
  const groups = new Map<string, string[]>();

  for (const application of applications) {
    if (!isRejection(application)) continue;

    const key = classifyRejectionStage(application, stagesByApplication);
    const existing = groups.get(key) ?? [];
    existing.push(application.id);
    groups.set(key, existing);
  }

  return REJECTION_STAGE_KEYS.map((key) => ({
      key,
      ...rejectionStageMeta[key],
      count: groups.get(key)?.length ?? 0,
      applicationIds: groups.get(key) ?? [],
    }))
    .filter((entry) => entry.count > 0);
}

function buildApplicationsByRoleWorkplace(
  applications: JobApplicationWithCompany[],
  t: Translator,
): AnalyticsRoleWorkplaceRow[] {
  const workplaceLabels = getWorkplaceTypeLabels(t);
  const groups = new Map<string, AnalyticsRoleWorkplaceRow>();

  for (const application of applications) {
    if (!isSubmittedApplication(application)) continue;

    const role = application.position.trim() || t("analytics.untitledRole");
    const workplaceKey = application.workplaceType ?? "unset";
    const workplaceLabel = application.workplaceType
      ? workplaceLabels[application.workplaceType]
      : t("applications.filters.notSet");
    const groupKey = `${role}::${workplaceKey}`;

    const existing = groups.get(groupKey) ?? {
      role,
      workplaceKey,
      workplaceLabel,
      count: 0,
      applicationIds: [],
    };

    existing.count += 1;
    existing.applicationIds.push(application.id);
    groups.set(groupKey, existing);
  }

  return [...groups.values()].sort((left, right) => {
    if (right.count !== left.count) {
      return right.count - left.count;
    }

    return left.role.localeCompare(right.role);
  });
}

function buildConversionBreakdown(
  groups: Map<
    string,
    {
      label: string;
      applicationIds: string[];
      respondedIds: string[];
      interviewedIds: string[];
    }
  >,
): AnalyticsConversionBreakdown[] {
  return [...groups.entries()]
    .map(([key, group]) => {
      const responseRate = computeRate(
        group.respondedIds.length,
        group.applicationIds.length,
      );
      const interviewRate = computeRate(
        group.interviewedIds.length,
        group.respondedIds.length,
      );

      return {
        key,
        label: group.label,
        count: group.applicationIds.length,
        responseRate,
        responseNumerator: group.respondedIds.length,
        responseDenominator: group.applicationIds.length,
        interviewRate,
        interviewNumerator: group.interviewedIds.length,
        interviewDenominator: group.respondedIds.length,
        insufficientData:
          group.applicationIds.length < MIN_ANALYTICS_SAMPLE_SIZE,
        applicationIds: group.applicationIds,
        respondedApplicationIds: group.respondedIds,
        interviewedApplicationIds: group.interviewedIds,
      };
    })
    .sort((left, right) => right.count - left.count);
}

function buildApplicationsByWorkplace(
  applications: JobApplicationWithCompany[],
  stagesByApplication: Map<string, InterviewStage[]>,
  t: Translator,
): AnalyticsConversionBreakdown[] {
  const workplaceLabels = getWorkplaceTypeLabels(t);
  const groups = new Map<
    string,
    {
      label: string;
      applicationIds: string[];
      respondedIds: string[];
      interviewedIds: string[];
    }
  >();

  for (const application of applications) {
    if (!isSubmittedApplication(application)) continue;

    const key = application.workplaceType ?? "unset";
    const label = application.workplaceType
      ? workplaceLabels[application.workplaceType]
      : t("applications.filters.notSet");
    const group = groups.get(key) ?? {
      label,
      applicationIds: [],
      respondedIds: [],
      interviewedIds: [],
    };

    group.applicationIds.push(application.id);
    if (hasEmployerResponse(application)) {
      group.respondedIds.push(application.id);
    }
    if (reachedInterviewStage(application, stagesByApplication)) {
      group.interviewedIds.push(application.id);
    }

    groups.set(key, group);
  }

  return buildConversionBreakdown(groups);
}

function buildApplicationsByEmployment(
  applications: JobApplicationWithCompany[],
  stagesByApplication: Map<string, InterviewStage[]>,
  t: Translator,
): AnalyticsConversionBreakdown[] {
  const employmentLabels = getEmploymentTypeLabels(t);
  const groups = new Map<
    string,
    {
      label: string;
      applicationIds: string[];
      respondedIds: string[];
      interviewedIds: string[];
    }
  >();

  for (const application of applications) {
    if (!isSubmittedApplication(application)) continue;

    const key = application.employmentType ?? "unset";
    const label = application.employmentType
      ? employmentLabels[application.employmentType]
      : t("applications.filters.notSet");
    const group = groups.get(key) ?? {
      label,
      applicationIds: [],
      respondedIds: [],
      interviewedIds: [],
    };

    group.applicationIds.push(application.id);
    if (hasEmployerResponse(application)) {
      group.respondedIds.push(application.id);
    }
    if (reachedInterviewStage(application, stagesByApplication)) {
      group.interviewedIds.push(application.id);
    }

    groups.set(key, group);
  }

  return buildConversionBreakdown(groups);
}

function buildApplicationsByCompany(
  applications: JobApplicationWithCompany[],
  stagesByApplication: Map<string, InterviewStage[]>,
): AnalyticsConversionBreakdown[] {
  const groups = new Map<
    string,
    {
      label: string;
      applicationIds: string[];
      respondedIds: string[];
      interviewedIds: string[];
    }
  >();

  for (const application of applications) {
    if (!isSubmittedApplication(application)) continue;

    const key = application.company.id;
    const group = groups.get(key) ?? {
      label: application.company.name,
      applicationIds: [],
      respondedIds: [],
      interviewedIds: [],
    };

    group.applicationIds.push(application.id);
    if (hasEmployerResponse(application)) {
      group.respondedIds.push(application.id);
    }
    if (reachedInterviewStage(application, stagesByApplication)) {
      group.interviewedIds.push(application.id);
    }

    groups.set(key, group);
  }

  return buildConversionBreakdown(groups).slice(0, 12);
}

const STATUS_ORDER: ApplicationStatus[] = [
  "applied",
  "screening",
  "assessment",
  "interviewing",
  "waiting",
  "offer",
  "accepted",
  "rejected",
  "ghosted",
  "withdrawn",
  "archived",
  "wishlist",
  "preparing",
];

function buildStatusDistribution(
  applications: JobApplicationWithCompany[],
  t: Translator,
): AnalyticsStatusBucket[] {
  const statusLabels = getApplicationStatusLabels(t);
  const groups = new Map<ApplicationStatus, string[]>();

  for (const application of applications) {
    if (!isSubmittedApplication(application)) continue;

    const existing = groups.get(application.currentStatus) ?? [];
    existing.push(application.id);
    groups.set(application.currentStatus, existing);
  }

  return STATUS_ORDER.filter((status) => (groups.get(status)?.length ?? 0) > 0).map(
    (status) => ({
      status,
      label: statusLabels[status],
      count: groups.get(status)?.length ?? 0,
      applicationIds: groups.get(status) ?? [],
    }),
  );
}

function buildOutcomeRates(
  applications: JobApplicationWithCompany[],
  t: Translator,
): AnalyticsOutcomeRates {
  const submittedIds = applications.map((application) => application.id);
  const acceptedIds = applications
    .filter(isAccepted)
    .map((application) => application.id);
  const ghostedIds = applications
    .filter(isGhosted)
    .map((application) => application.id);
  const withdrawnIds = applications
    .filter(isWithdrawn)
    .map((application) => application.id);
  const offerIds = applications
    .filter(receivedOffer)
    .map((application) => application.id);

  return {
    winRate: buildRateMetric(
      "winRate",
      t("analytics.metrics.winRate.label"),
      t("analytics.metrics.winRate.definitionLong"),
      acceptedIds,
      submittedIds,
    ),
    ghostRate: buildRateMetric(
      "ghostRate",
      t("analytics.metrics.ghostRate.label"),
      t("analytics.metrics.ghostRate.definitionLong"),
      ghostedIds,
      submittedIds,
    ),
    withdrawRate: buildRateMetric(
      "withdrawRate",
      t("analytics.metrics.withdrawRate.label"),
      t("analytics.metrics.withdrawRate.definitionLong"),
      withdrawnIds,
      submittedIds,
    ),
    offerAcceptanceRate: buildRateMetric(
      "offerAcceptanceRate",
      t("analytics.metrics.offerAcceptanceRate.label"),
      t("analytics.metrics.offerAcceptanceRate.definitionLong"),
      acceptedIds,
      offerIds,
    ),
  };
}

function buildInterviewMetrics(
  applications: JobApplicationWithCompany[],
  stagesByApplication: Map<string, InterviewStage[]>,
  t: Translator,
): AnalyticsInterviewMetrics {
  const stageTypeLabels = getInterviewStageTypeLabels(t);
  const formatLabels = getInterviewFormatLabels(t);

  const timeToInterviewValues = applications
    .map((application) => {
      const submissionDate = getSubmissionDate(application);
      const firstInterview = getFirstInterviewDate(
        application,
        stagesByApplication,
      );
      if (!submissionDate || !firstInterview) return null;

      const days = daysBetween(submissionDate, firstInterview);
      if (days < 0) return null;

      return { id: application.id, days };
    })
    .filter((entry): entry is { id: string; days: number } => entry !== null);

  const stageGroups = new Map<
    string,
    {
      label: string;
      applicationIds: Set<string>;
      decidedIds: Set<string>;
      passedIds: Set<string>;
    }
  >();
  const formatGroups = new Map<string, { label: string; applicationIds: Set<string> }>();

  let decidedStageCount = 0;
  let passedStageCount = 0;
  const passedApplicationIds: string[] = [];

  for (const application of applications) {
    const stages = stagesByApplication.get(application.id) ?? [];

    for (const stage of stages) {
      const stageKey = stage.stageType;
      const stageLabel =
        stage.stageType === "custom" && stage.customTypeLabel?.trim()
          ? stage.customTypeLabel.trim()
          : stageTypeLabels[stage.stageType];

      const stageGroup = stageGroups.get(stageKey) ?? {
        label: stageLabel,
        applicationIds: new Set<string>(),
        decidedIds: new Set<string>(),
        passedIds: new Set<string>(),
      };
      stageGroup.applicationIds.add(application.id);

      if (stage.status === "passed" || stage.status === "failed") {
        stageGroup.decidedIds.add(application.id);
        decidedStageCount += 1;

        if (stage.status === "passed") {
          stageGroup.passedIds.add(application.id);
          passedStageCount += 1;
          passedApplicationIds.push(application.id);
        }
      }

      stageGroups.set(stageKey, stageGroup);

      const formatKey = stage.interviewFormat ?? "unset";
      const formatLabel = stage.interviewFormat
        ? formatLabels[stage.interviewFormat]
        : t("applications.filters.notSet");
      const formatGroup = formatGroups.get(formatKey) ?? {
        label: formatLabel,
        applicationIds: new Set<string>(),
      };
      formatGroup.applicationIds.add(application.id);
      formatGroups.set(formatKey, formatGroup);
    }
  }

  const byStageType: AnalyticsInterviewStageBreakdown[] = [...stageGroups.entries()]
    .map(([key, group]) => {
      const passRate = computeRate(group.passedIds.size, group.decidedIds.size);

      return {
        key,
        label: group.label,
        count: group.applicationIds.size,
        passRate,
        passNumerator: group.passedIds.size,
        passDenominator: group.decidedIds.size,
        insufficientData: group.decidedIds.size < MIN_ANALYTICS_SAMPLE_SIZE,
        applicationIds: [...group.applicationIds],
        passedApplicationIds: [...group.passedIds],
      };
    })
    .sort((left, right) => right.count - left.count);

  const byFormat: AnalyticsInterviewFormatBreakdown[] = [...formatGroups.entries()]
    .map(([key, group]) => ({
      key,
      label: group.label,
      count: group.applicationIds.size,
      applicationIds: [...group.applicationIds],
    }))
    .sort((left, right) => right.count - left.count);

  const passRate = computeRate(passedStageCount, decidedStageCount);

  return {
    timeToFirstInterview: buildDurationMetric(
      "timeToFirstInterview",
      t("analytics.metrics.timeToFirstInterview.label"),
      t("analytics.metrics.timeToFirstInterview.definitionLong"),
      timeToInterviewValues,
    ),
    overallPassRate: {
      key: "interviewPassRate",
      label: t("analytics.metrics.interviewPassRate.label"),
      definition: t("analytics.metrics.interviewPassRate.definitionLong"),
      rate: passRate,
      numerator: passedStageCount,
      denominator: decidedStageCount,
      minSampleSize: MIN_ANALYTICS_SAMPLE_SIZE,
      insufficientData: decidedStageCount < MIN_ANALYTICS_SAMPLE_SIZE,
      applicationIds: [...new Set(passedApplicationIds)],
    },
    byStageType,
    byFormat,
  };
}

function buildFunnelRates(
  applications: JobApplicationWithCompany[],
  stagesByApplication: Map<string, InterviewStage[]>,
  t: Translator,
) {
  const submittedApplications = applications.filter(isSubmittedApplication);
  const respondedApplications = submittedApplications.filter(hasEmployerResponse);
  const interviewedApplications = submittedApplications.filter((application) =>
    reachedInterviewStage(application, stagesByApplication),
  );
  const offeredApplications = submittedApplications.filter(receivedOffer);

  return {
    applicationToResponse: buildRateMetric(
      "applicationToResponse",
      t("analytics.metrics.responseRate.label"),
      t("analytics.metrics.responseRate.definitionLong"),
      respondedApplications.map((application) => application.id),
      submittedApplications.map((application) => application.id),
    ),
    responseToInterview: buildRateMetric(
      "responseToInterview",
      t("analytics.metrics.interviewRate.label"),
      t("analytics.metrics.interviewRate.definitionLong"),
      interviewedApplications
        .filter(hasEmployerResponse)
        .map((application) => application.id),
      respondedApplications.map((application) => application.id),
    ),
    interviewToOffer: buildRateMetric(
      "interviewToOffer",
      t("analytics.metrics.offerRate.label"),
      t("analytics.metrics.offerRate.definitionLong"),
      offeredApplications
        .filter((application) =>
          reachedInterviewStage(application, stagesByApplication),
        )
        .map((application) => application.id),
      interviewedApplications.map((application) => application.id),
    ),
  };
}

function buildRateDelta(
  key: string,
  label: string,
  current: AnalyticsRateMetric,
  previous: AnalyticsRateMetric,
): AnalyticsRateDelta {
  const deltaPoints =
    current.rate !== null && previous.rate !== null
      ? Math.round((current.rate - previous.rate) * 1000) / 10
      : null;

  return {
    key,
    label,
    currentRate: current.rate,
    previousRate: previous.rate,
    deltaPoints,
    currentInsufficient: current.insufficientData,
    previousInsufficient: previous.insufficientData,
  };
}

function buildPeriodComparison(
  allApplications: JobApplicationWithCompany[],
  stagesByApplication: Map<string, InterviewStage[]>,
  currentFrom: Date,
  currentTo: Date,
  currentFunnel: ReturnType<typeof buildFunnelRates>,
  currentWinRate: AnalyticsRateMetric,
  t: Translator,
): AnalyticsPeriodComparison {
  const spanDays = daysBetween(currentFrom, currentTo) + 1;
  const previousTo = addDays(currentFrom, -1);
  const previousFrom = addDays(previousTo, -(spanDays - 1));

  const previousApplications = filterApplicationsByDateRange(
    allApplications,
    previousFrom,
    previousTo,
  ).filter(isSubmittedApplication);

  if (previousApplications.length === 0) {
    return {
      available: false,
      previousFrom: toDateKey(previousFrom),
      previousTo: toDateKey(previousTo),
      previousTotal: 0,
      deltas: [],
    };
  }

  const previousFunnel = buildFunnelRates(
    previousApplications,
    stagesByApplication,
    t,
  );
  const previousOutcomes = buildOutcomeRates(previousApplications, t);

  return {
    available: true,
    previousFrom: toDateKey(previousFrom),
    previousTo: toDateKey(previousTo),
    previousTotal: previousApplications.length,
    deltas: [
      buildRateDelta(
        "applicationToResponse",
        t("analytics.metrics.responseRate.label"),
        currentFunnel.applicationToResponse,
        previousFunnel.applicationToResponse,
      ),
      buildRateDelta(
        "responseToInterview",
        t("analytics.metrics.interviewRate.label"),
        currentFunnel.responseToInterview,
        previousFunnel.responseToInterview,
      ),
      buildRateDelta(
        "interviewToOffer",
        t("analytics.metrics.offerRate.label"),
        currentFunnel.interviewToOffer,
        previousFunnel.interviewToOffer,
      ),
      buildRateDelta(
        "winRate",
        t("analytics.metrics.winRate.label"),
        currentWinRate,
        previousOutcomes.winRate,
      ),
    ],
  };
}

function getEarliestSubmissionDate(
  applications: JobApplicationWithCompany[],
): Date | null {
  let earliest: Date | null = null;

  for (const application of applications) {
    const submissionDate = getSubmissionDate(application);
    if (!submissionDate) continue;

    if (!earliest || submissionDate < earliest) {
      earliest = submissionDate;
    }
  }

  return earliest;
}

export function buildAnalyticsMetrics(
  input: BuildAnalyticsMetricsInput,
): AnalyticsData {
  const { t } = input;
  const now = input.now ?? new Date();
  const stagesByApplication = buildStagesByApplication(input.interviewStages);
  const earliestSubmission = getEarliestSubmissionDate(input.applications);
  const resolvedRange = resolveAnalyticsDateRange(
    input.params,
    now,
    earliestSubmission,
  );
  const dateRange = toAnalyticsDateRange(input.params, resolvedRange);

  const filteredApplications = filterApplicationsByDateRange(
    input.applications,
    resolvedRange.from,
    resolvedRange.to,
  );

  const submittedApplications = filteredApplications.filter(isSubmittedApplication);
  const respondedApplications = submittedApplications.filter(hasEmployerResponse);

  const responseTimeValues = respondedApplications
    .map((application) => {
      const submissionDate = getSubmissionDate(application);
      if (!submissionDate) return null;

      const updatedAt = startOfDay(new Date(application.updatedAt));
      const days = daysBetween(submissionDate, updatedAt);

      if (days < 0) return null;

      return { id: application.id, days };
    })
    .filter((entry): entry is { id: string; days: number } => entry !== null);

  const hiringProcessValues = submittedApplications
    .filter(isTerminalApplication)
    .map((application) => {
      const submissionDate = getSubmissionDate(application);
      if (!submissionDate) return null;

      const endDate = startOfDay(new Date(application.updatedAt));
      const days = daysBetween(submissionDate, endDate);

      if (days < 0) return null;

      return { id: application.id, days };
    })
    .filter((entry): entry is { id: string; days: number } => entry !== null);

  const funnelRates = buildFunnelRates(
    submittedApplications,
    stagesByApplication,
    t,
  );
  const outcomeRates = buildOutcomeRates(submittedApplications, t);

  return {
    dateRange,
    hasApplications: input.applications.some(isSubmittedApplication),
    hasFilteredApplications: submittedApplications.length > 0,
    totalInRange: submittedApplications.length,
    funnelRates,
    durations: {
      averageResponseTime: buildDurationMetric(
        "averageResponseTime",
        t("analytics.metrics.averageResponseTime.label"),
        t("analytics.metrics.averageResponseTime.definitionLong"),
        responseTimeValues,
      ),
      averageHiringProcess: buildDurationMetric(
        "averageHiringProcess",
        t("analytics.metrics.averageHiringDuration.label"),
        t("analytics.metrics.averageHiringDuration.definitionLong"),
        hiringProcessValues,
      ),
    },
    outcomeRates,
    statusDistribution: buildStatusDistribution(submittedApplications, t),
    applicationsOverTime: buildApplicationsOverTime(
      submittedApplications,
      resolvedRange.from,
      resolvedRange.to,
    ),
    applicationsBySource: buildApplicationsBySource(submittedApplications, t),
    rejectionsByStage: buildRejectionsByStage(
      submittedApplications,
      stagesByApplication,
      t,
    ),
    applicationsByRoleWorkplace: buildApplicationsByRoleWorkplace(
      submittedApplications,
      t,
    ),
    applicationsByWorkplace: buildApplicationsByWorkplace(
      submittedApplications,
      stagesByApplication,
      t,
    ),
    applicationsByEmployment: buildApplicationsByEmployment(
      submittedApplications,
      stagesByApplication,
      t,
    ),
    applicationsByCompany: buildApplicationsByCompany(
      submittedApplications,
      stagesByApplication,
    ),
    interviewMetrics: buildInterviewMetrics(
      submittedApplications,
      stagesByApplication,
      t,
    ),
    periodComparison: buildPeriodComparison(
      input.applications,
      stagesByApplication,
      resolvedRange.from,
      resolvedRange.to,
      funnelRates,
      outcomeRates.winRate,
      t,
    ),
    applicationIndex: buildApplicationIndex(input.applications),
  };
}
