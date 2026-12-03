import {
  addDays,
  daysBetween,
  formatRelativeTime,
  formatShortWeekday,
  startOfDay,
  startOfWeek,
  toDateKey,
} from "@/lib/dashboard/dates";
import { getInterviewStageTypeLabel } from "@/types/interviews";
import type {
  ApplicationStatus,
  JobApplicationWithCompany,
} from "@/types/applications";
import { getApplicationStatusLabels } from "@/lib/i18n/labels/applications";
import type { Translator } from "@/lib/i18n";
import type {
  DashboardActivityItem,
  DashboardData,
  DashboardInsight,
  DashboardOverdueFollowUp,
  DashboardStat,
  StageCount,
  WeeklyActivityDay,
} from "@/types/dashboard";
import type {
  InterviewStage,
  InterviewReminderWithStage,
  UpcomingInterviewStage,
} from "@/types/interviews";

const TERMINAL_STATUSES = new Set<ApplicationStatus>([
  "accepted",
  "rejected",
  "ghosted",
  "withdrawn",
  "archived",
]);

const NO_RESPONSE_STATUSES = new Set<ApplicationStatus>([
  "screening",
  "assessment",
  "waiting",
]);

const PIPELINE_STATUS_ORDER: ApplicationStatus[] = [
  "wishlist",
  "preparing",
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
];

const RESPONSE_WAIT_DAYS = 7;
const FOLLOW_UP_APPLIED_DAYS = 7;
const FOLLOW_UP_WAITING_DAYS = 5;
const STALE_EARLY_DAYS = 14;
const STALE_PIPELINE_DAYS = 21;

type BuildDashboardMetricsInput = {
  applications: JobApplicationWithCompany[];
  upcomingInterviews: UpcomingInterviewStage[];
  overdueReminders: InterviewReminderWithStage[];
  activeInterviewStages: InterviewStage[];
  prepInterviewStages: UpcomingInterviewStage[];
  recentStages: InterviewStage[];
  t: Translator;
  now?: Date;
};

function isActiveApplication(status: ApplicationStatus): boolean {
  return !TERMINAL_STATUSES.has(status);
}

function getSubmissionDate(application: JobApplicationWithCompany): Date | null {
  if (application.appliedDate) {
    return startOfDay(new Date(`${application.appliedDate}T12:00:00`));
  }

  if (application.currentStatus === "wishlist" || application.currentStatus === "preparing") {
    return null;
  }

  return startOfDay(new Date(application.createdAt));
}

function buildStats(
  applications: JobApplicationWithCompany[],
  activeInterviewStages: InterviewStage[],
  overdueReminders: InterviewReminderWithStage[],
  t: Translator,
  now: Date,
): DashboardStat[] {
  const weekStart = startOfWeek(now);

  const activeApplications = applications.filter((application) =>
    isActiveApplication(application.currentStatus),
  ).length;

  const submittedThisWeek = applications.filter((application) => {
    const submissionDate = getSubmissionDate(application);
    return submissionDate ? submissionDate >= weekStart : false;
  }).length;

  const applicationsInInterview = new Set(
    activeInterviewStages.map((stage) => stage.applicationId),
  );
  const interviewingWithoutStages = applications.filter(
    (application) =>
      application.currentStatus === "interviewing" &&
      !applicationsInInterview.has(application.id),
  ).length;
  const activeInterviews = activeInterviewStages.length + interviewingWithoutStages;

  const offers = applications.filter((application) =>
    ["offer", "accepted"].includes(application.currentStatus),
  ).length;

  const rejections = applications.filter((application) =>
    ["rejected", "ghosted"].includes(application.currentStatus),
  ).length;

  const overdueFollowUps = overdueReminders.length;

  const statKeys = [
    "activeApplications",
    "submittedThisWeek",
    "activeInterviews",
    "offers",
    "rejections",
    "overdueFollowUps",
  ] as const;

  const values: Record<(typeof statKeys)[number], number> = {
    activeApplications,
    submittedThisWeek,
    activeInterviews,
    offers,
    rejections,
    overdueFollowUps,
  };

  const hrefs: Partial<Record<(typeof statKeys)[number], string>> = {
    activeApplications: "/applications?status=active",
    submittedThisWeek: "/applications",
    activeInterviews: "/calendar",
    offers: "/applications?status=offer",
    rejections: "/applications?status=rejected",
    overdueFollowUps: "/calendar",
  };

  return statKeys.map((key) => ({
    key,
    label: t(`dashboard.stats.${key}.label`),
    value: values[key],
    hint: t(`dashboard.stats.${key}.hint`),
    href: hrefs[key],
  }));
}

function buildStageCounts(
  applications: JobApplicationWithCompany[],
  t: Translator,
): StageCount[] {
  const statusLabels = getApplicationStatusLabels(t);
  const counts = new Map<ApplicationStatus, number>();

  for (const application of applications) {
    counts.set(
      application.currentStatus,
      (counts.get(application.currentStatus) ?? 0) + 1,
    );
  }

  return PIPELINE_STATUS_ORDER.filter((status) => (counts.get(status) ?? 0) > 0).map(
    (status) => ({
      status,
      label: statusLabels[status],
      count: counts.get(status) ?? 0,
    }),
  );
}

function buildWeeklyActivity(
  applications: JobApplicationWithCompany[],
  now: Date,
): WeeklyActivityDay[] {
  const days: WeeklyActivityDay[] = [];

  for (let offset = 6; offset >= 0; offset -= 1) {
    const day = startOfDay(addDays(now, -offset));
    const dateKey = toDateKey(day);
    const count = applications.filter((application) => {
      const submissionDate = getSubmissionDate(application);
      return submissionDate ? toDateKey(submissionDate) === dateKey : false;
    }).length;

    days.push({
      dateKey,
      label: formatShortWeekday(dateKey),
      count,
    });
  }

  return days;
}

function buildRecentActivity(
  applications: JobApplicationWithCompany[],
  recentStages: InterviewStage[],
  applicationById: Map<string, JobApplicationWithCompany>,
  t: Translator,
  now: Date,
): DashboardActivityItem[] {
  const statusLabels = getApplicationStatusLabels(t);
  const items: DashboardActivityItem[] = [];

  for (const application of applications) {
    const createdAt = new Date(application.createdAt).getTime();
    const updatedAt = new Date(application.updatedAt).getTime();

    items.push({
      id: `created-${application.id}`,
      type: "application_created",
      title: `${application.position} at ${application.company.name}`,
      description: "Application added",
      timestamp: application.createdAt,
      href: `/applications/${application.id}`,
    });

    if (updatedAt - createdAt > 60_000) {
      items.push({
        id: `updated-${application.id}-${application.updatedAt}`,
        type: "application_updated",
        title: `${application.position} at ${application.company.name}`,
        description: t("dashboard.statusDescription", {
          status: statusLabels[application.currentStatus],
        }),
        timestamp: application.updatedAt,
        href: `/applications/${application.id}`,
      });
    }
  }

  for (const stage of recentStages) {
    const application = applicationById.get(stage.applicationId);
    if (!application) continue;

    const type = stage.scheduledAt ? "interview_scheduled" : "interview_updated";
    const stageLabel = stage.name.trim() || getInterviewStageTypeLabel(stage, t);

    items.push({
      id: `stage-${stage.id}-${stage.updatedAt}`,
      type,
      title: `${stageLabel} · ${application.company.name}`,
      description:
        type === "interview_scheduled" && stage.scheduledAt
          ? `Scheduled ${formatRelativeTime(stage.scheduledAt, now)}`
          : `Updated ${formatRelativeTime(stage.updatedAt, now)}`,
      timestamp: stage.updatedAt,
      href: `/applications/${application.id}`,
    });
  }

  return items
    .sort(
      (left, right) =>
        new Date(right.timestamp).getTime() - new Date(left.timestamp).getTime(),
    )
    .slice(0, 8);
}

function buildInsights(
  applications: JobApplicationWithCompany[],
  prepInterviewStages: UpcomingInterviewStage[],
  t: Translator,
  now: Date,
): DashboardInsight[] {
  const statusLabels = getApplicationStatusLabels(t);
  const insights: DashboardInsight[] = [];

  const seenApplicationIds = new Set<string>();

  for (const application of applications) {
    if (!isActiveApplication(application.currentStatus)) continue;

    const referenceDate = application.appliedDate
      ? new Date(`${application.appliedDate}T12:00:00`)
      : new Date(application.createdAt);
    const daysSinceReference = daysBetween(referenceDate, now);
    const daysSinceUpdate = daysBetween(new Date(application.updatedAt), now);

    if (
      application.currentStatus === "applied" &&
      daysSinceReference >= FOLLOW_UP_APPLIED_DAYS
    ) {
      insights.push({
        id: `followup-${application.id}`,
        type: "needs_followup",
        title: `Follow up with ${application.company.name}`,
        description: `Applied ${daysSinceReference} days ago with no update.`,
        href: `/applications/${application.id}`,
      });
      seenApplicationIds.add(application.id);
    } else if (
      application.currentStatus === "waiting" &&
      daysSinceUpdate >= FOLLOW_UP_WAITING_DAYS
    ) {
      insights.push({
        id: `followup-waiting-${application.id}`,
        type: "needs_followup",
        title: `Check in on ${application.company.name}`,
        description: `Waiting for ${daysSinceUpdate} days without activity.`,
        href: `/applications/${application.id}`,
      });
      seenApplicationIds.add(application.id);
    }

    if (
      NO_RESPONSE_STATUSES.has(application.currentStatus) &&
      daysSinceReference >= RESPONSE_WAIT_DAYS &&
      !seenApplicationIds.has(application.id)
    ) {
      insights.push({
        id: `no-response-${application.id}`,
        type: "no_response",
        title: `${application.company.name} · ${application.position}`,
        description: `No status change for ${daysSinceReference} days since submission.`,
        href: `/applications/${application.id}`,
      });
      seenApplicationIds.add(application.id);
    }

    const isEarlyStage =
      application.currentStatus === "wishlist" ||
      application.currentStatus === "preparing";
    const staleThreshold = isEarlyStage ? STALE_EARLY_DAYS : STALE_PIPELINE_DAYS;

    if (daysSinceUpdate >= staleThreshold && !seenApplicationIds.has(application.id)) {
      insights.push({
        id: `stale-${application.id}`,
        type: "stale",
        title: `${application.position} needs attention`,
        description: t("dashboard.noUpdates", {
          days: daysSinceUpdate,
          status: statusLabels[application.currentStatus],
        }),
        href: `/applications/${application.id}`,
      });
    }
  }

  for (const stage of prepInterviewStages) {
    const relative = stage.scheduledAt
      ? formatRelativeTime(stage.scheduledAt, now)
      : "soon";
    insights.push({
      id: `prep-${stage.id}`,
      type: "interview_prep",
      title: `Prepare for ${stage.name}`,
      description: `${stage.application.companyName} · ${stage.application.position} · ${relative}`,
      href: `/applications/${stage.application.id}/interviews/${stage.id}/prep`,
    });
  }

  const priority: Record<DashboardInsight["type"], number> = {
    interview_prep: 0,
    needs_followup: 1,
    no_response: 2,
    stale: 3,
  };

  return insights
    .sort((left, right) => priority[left.type] - priority[right.type])
    .slice(0, 6);
}

function buildOverdueFollowUps(
  overdueReminders: InterviewReminderWithStage[],
): DashboardOverdueFollowUp[] {
  return overdueReminders.map((reminder) => ({
    id: reminder.id,
    message: reminder.message,
    remindAt: reminder.remindAt,
    stageName: reminder.stage.name,
    applicationId: reminder.stage.applicationId,
    position: reminder.stage.application.position,
    companyName: reminder.stage.application.companyName,
    href: `/applications/${reminder.stage.applicationId}`,
  }));
}

export function buildDashboardMetrics(
  input: BuildDashboardMetricsInput,
): DashboardData {
  const now = input.now ?? new Date();
  const applicationById = new Map(
    input.applications.map((application) => [application.id, application]),
  );

  return {
    stats: buildStats(
      input.applications,
      input.activeInterviewStages,
      input.overdueReminders,
      input.t,
      now,
    ),
    stageCounts: buildStageCounts(input.applications, input.t),
    weeklyActivity: buildWeeklyActivity(input.applications, now),
    upcomingInterviews: input.upcomingInterviews,
    recentActivity: buildRecentActivity(
      input.applications,
      input.recentStages,
      applicationById,
      input.t,
      now,
    ),
    insights: buildInsights(input.applications, input.prepInterviewStages, input.t, now),
    overdueFollowUps: buildOverdueFollowUps(input.overdueReminders),
    hasApplications: input.applications.length > 0,
  };
}
