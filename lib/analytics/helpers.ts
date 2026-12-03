import { startOfDay, toDateKey } from "@/lib/dashboard/dates";
import type { Translator } from "@/lib/i18n";
import type { ApplicationStatus, JobApplicationWithCompany } from "@/types/applications";
import type { InterviewStage } from "@/types/interviews";

export const UNKNOWN_SOURCE_KEY = "Unknown";

export const MIN_ANALYTICS_SAMPLE_SIZE = 3;

const PRE_SUBMISSION_STATUSES = new Set<ApplicationStatus>(["wishlist", "preparing"]);

const RESPONSE_STATUSES = new Set<ApplicationStatus>([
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
]);

const INTERVIEW_MILESTONE_STATUSES = new Set<ApplicationStatus>([
  "interviewing",
  "waiting",
  "offer",
  "accepted",
]);

const OFFER_STATUSES = new Set<ApplicationStatus>(["offer", "accepted"]);

const TERMINAL_STATUSES = new Set<ApplicationStatus>([
  "accepted",
  "rejected",
  "ghosted",
  "withdrawn",
  "archived",
]);

const REJECTION_STATUSES = new Set<ApplicationStatus>(["rejected", "ghosted"]);

export function getSubmissionDate(
  application: JobApplicationWithCompany,
): Date | null {
  if (application.appliedDate) {
    return startOfDay(new Date(`${application.appliedDate}T12:00:00`));
  }

  if (PRE_SUBMISSION_STATUSES.has(application.currentStatus)) {
    return null;
  }

  return startOfDay(new Date(application.createdAt));
}

export function isSubmittedApplication(
  application: JobApplicationWithCompany,
): boolean {
  return getSubmissionDate(application) !== null;
}

export function hasEmployerResponse(
  application: JobApplicationWithCompany,
): boolean {
  return RESPONSE_STATUSES.has(application.currentStatus);
}

export function reachedInterviewStage(
  application: JobApplicationWithCompany,
  stagesByApplication: Map<string, InterviewStage[]>,
): boolean {
  if (INTERVIEW_MILESTONE_STATUSES.has(application.currentStatus)) {
    return true;
  }

  const stages = stagesByApplication.get(application.id) ?? [];
  return stages.length > 0;
}

export function receivedOffer(application: JobApplicationWithCompany): boolean {
  return OFFER_STATUSES.has(application.currentStatus);
}

export function isTerminalApplication(
  application: JobApplicationWithCompany,
): boolean {
  return TERMINAL_STATUSES.has(application.currentStatus);
}

export function isRejection(application: JobApplicationWithCompany): boolean {
  return REJECTION_STATUSES.has(application.currentStatus);
}

export function isGhosted(application: JobApplicationWithCompany): boolean {
  return application.currentStatus === "ghosted";
}

export function isWithdrawn(application: JobApplicationWithCompany): boolean {
  return application.currentStatus === "withdrawn";
}

export function isAccepted(application: JobApplicationWithCompany): boolean {
  return application.currentStatus === "accepted";
}

export function getFirstInterviewDate(
  application: JobApplicationWithCompany,
  stagesByApplication: Map<string, InterviewStage[]>,
): Date | null {
  const stages = stagesByApplication.get(application.id) ?? [];
  let earliest: Date | null = null;

  for (const stage of stages) {
    const raw = stage.scheduledAt ?? stage.createdAt;
    if (!raw) continue;

    const date = startOfDay(new Date(raw));
    if (!earliest || date < earliest) {
      earliest = date;
    }
  }

  return earliest;
}

export function normalizeSource(source: string | null): string {
  const trimmed = source?.trim();
  return trimmed ? trimmed : UNKNOWN_SOURCE_KEY;
}

export function formatSourceLabel(source: string, t: Translator): string {
  return source === UNKNOWN_SOURCE_KEY ? t("analytics.unknownSource") : source;
}

export function buildStagesByApplication(
  stages: InterviewStage[],
): Map<string, InterviewStage[]> {
  const map = new Map<string, InterviewStage[]>();

  for (const stage of stages) {
    const existing = map.get(stage.applicationId) ?? [];
    existing.push(stage);
    map.set(stage.applicationId, existing);
  }

  return map;
}

export function filterApplicationsByDateRange(
  applications: JobApplicationWithCompany[],
  from: Date,
  to: Date,
): JobApplicationWithCompany[] {
  const fromKey = toDateKey(from);
  const toKey = toDateKey(to);

  return applications.filter((application) => {
    const submissionDate = getSubmissionDate(application);
    if (!submissionDate) {
      return false;
    }

    const key = toDateKey(submissionDate);
    return key >= fromKey && key <= toKey;
  });
}

export function formatAnalyticsPercent(
  rate: number | null,
  t?: Translator,
): string {
  if (rate === null) {
    return t ? t("common.na") : "N/A";
  }

  return `${Math.round(rate * 100)}%`;
}

export function formatAnalyticsDays(days: number | null, t?: Translator): string {
  if (days === null) {
    return t ? t("common.na") : "N/A";
  }

  if (days === 1) {
    return t ? t("common.day") : "1 day";
  }

  return t ? t("common.days", { count: days }) : `${days} days`;
}

export function computeRate(
  numerator: number,
  denominator: number,
  minSampleSize = MIN_ANALYTICS_SAMPLE_SIZE,
): number | null {
  if (denominator < minSampleSize) {
    return null;
  }

  if (denominator === 0) {
    return null;
  }

  return numerator / denominator;
}

export function computeAverage(values: number[]): number | null {
  if (values.length === 0) {
    return null;
  }

  const total = values.reduce((sum, value) => sum + value, 0);
  return Math.round(total / values.length);
}
