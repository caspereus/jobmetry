import type { Translator } from "@/lib/i18n";
import type {
  InterviewFormat,
  InterviewStageStatus,
  InterviewStageType,
} from "@/types/interviews";

export function getInterviewStageTypeLabels(
  t: Translator,
): Record<InterviewStageType, string> {
  return {
    recruiter_screening: t("interviews.stageType.recruiter_screening"),
    hiring_manager: t("interviews.stageType.hiring_manager"),
    technical: t("interviews.stageType.technical"),
    live_coding: t("interviews.stageType.live_coding"),
    take_home: t("interviews.stageType.take_home"),
    system_design: t("interviews.stageType.system_design"),
    culture_fit: t("interviews.stageType.culture_fit"),
    final: t("interviews.stageType.final"),
    offer_discussion: t("interviews.stageType.offer_discussion"),
    custom: t("interviews.stageType.custom"),
  };
}

export function getInterviewStageStatusLabels(
  t: Translator,
): Record<InterviewStageStatus, string> {
  return {
    pending: t("interviews.status.pending"),
    scheduled: t("interviews.status.scheduled"),
    completed: t("interviews.status.completed"),
    passed: t("interviews.status.passed"),
    failed: t("interviews.status.failed"),
    cancelled: t("interviews.status.cancelled"),
  };
}

export function getInterviewFormatLabels(
  t: Translator,
): Record<InterviewFormat, string> {
  return {
    phone: t("interviews.format.phone"),
    video: t("interviews.format.video"),
    in_person: t("interviews.format.in_person"),
    async: t("interviews.format.async"),
    hybrid: t("interviews.format.hybrid"),
  };
}
