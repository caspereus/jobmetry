import type { Translator } from "@/lib/i18n";
import { getInterviewStageTypeLabels } from "@/lib/i18n/labels/interviews";
import type { InterviewPrepData } from "@/types/interview-prep";

export const INTERVIEW_STAGE_TYPES = [
  "recruiter_screening",
  "hiring_manager",
  "technical",
  "live_coding",
  "take_home",
  "system_design",
  "culture_fit",
  "final",
  "offer_discussion",
  "custom",
] as const;

export type InterviewStageType = (typeof INTERVIEW_STAGE_TYPES)[number];

export const INTERVIEW_STAGE_STATUSES = [
  "pending",
  "scheduled",
  "completed",
  "passed",
  "failed",
  "cancelled",
] as const;

export type InterviewStageStatus = (typeof INTERVIEW_STAGE_STATUSES)[number];

export const INTERVIEW_FORMATS = [
  "phone",
  "video",
  "in_person",
  "async",
  "hybrid",
] as const;

export type InterviewFormat = (typeof INTERVIEW_FORMATS)[number];

export type InterviewStage = {
  id: string;
  userId: string;
  applicationId: string;
  name: string;
  stageType: InterviewStageType;
  customTypeLabel: string | null;
  status: InterviewStageStatus;
  scheduledAt: string | null;
  timezone: string | null;
  durationMinutes: number | null;
  interviewFormat: InterviewFormat | null;
  meetingLink: string | null;
  interviewers: string[];
  preparationNotes: string | null;
  prepData: InterviewPrepData;
  postInterviewNotes: string | null;
  result: string | null;
  nextStep: string | null;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type InterviewStageWithReminders = InterviewStage & {
  reminders: InterviewReminder[];
};

export type InterviewReminder = {
  id: string;
  userId: string;
  stageId: string;
  remindAt: string;
  message: string | null;
  dismissedAt: string | null;
  createdAt: string;
};

export type UpcomingInterviewStage = InterviewStage & {
  application: {
    id: string;
    position: string;
    companyName: string;
  };
};

export type InterviewReminderWithStage = InterviewReminder & {
  stage: {
    id: string;
    name: string;
    stageType: InterviewStageType;
    customTypeLabel: string | null;
    applicationId: string;
    application: {
      id: string;
      position: string;
      companyName: string;
    };
  };
};

export function getInterviewStageTypeLabel(
  stage: {
    stageType: InterviewStageType;
    customTypeLabel: string | null;
  },
  t: Translator,
): string {
  if (stage.stageType === "custom" && stage.customTypeLabel) {
    return stage.customTypeLabel;
  }

  return getInterviewStageTypeLabels(t)[stage.stageType];
}

export function getDefaultStageName(
  stageType: InterviewStageType,
  t: Translator,
): string {
  return getInterviewStageTypeLabels(t)[stageType];
}
