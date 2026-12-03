import type { ApplicationStatus } from "@/types/applications";
import type { UpcomingInterviewStage } from "@/types/interviews";

export type DashboardStatKey =
  | "activeApplications"
  | "submittedThisWeek"
  | "activeInterviews"
  | "offers"
  | "rejections"
  | "overdueFollowUps";

export type DashboardStat = {
  key: DashboardStatKey;
  label: string;
  value: number;
  hint?: string;
  href?: string;
};

export type StageCount = {
  status: ApplicationStatus;
  label: string;
  count: number;
};

export type WeeklyActivityDay = {
  dateKey: string;
  label: string;
  count: number;
};

export type DashboardInsightType =
  | "no_response"
  | "needs_followup"
  | "interview_prep"
  | "stale";

export type DashboardInsight = {
  id: string;
  type: DashboardInsightType;
  title: string;
  description: string;
  href: string;
};

export type DashboardActivityType =
  | "application_created"
  | "application_updated"
  | "interview_scheduled"
  | "interview_updated";

export type DashboardActivityItem = {
  id: string;
  type: DashboardActivityType;
  title: string;
  description: string;
  timestamp: string;
  href: string;
};

export type DashboardOverdueFollowUp = {
  id: string;
  message: string | null;
  remindAt: string;
  stageName: string;
  applicationId: string;
  position: string;
  companyName: string;
  href: string;
};

export type DashboardData = {
  stats: DashboardStat[];
  stageCounts: StageCount[];
  weeklyActivity: WeeklyActivityDay[];
  upcomingInterviews: UpcomingInterviewStage[];
  recentActivity: DashboardActivityItem[];
  insights: DashboardInsight[];
  overdueFollowUps: DashboardOverdueFollowUp[];
  hasApplications: boolean;
};
