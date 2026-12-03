import type { InterviewQuestionSlug } from "@/data/interview-questions";
import type { AnswerBankItem } from "@/types/prep";
import type { JobApplicationWithCompany } from "@/types/applications";
import type { InterviewStage, InterviewStageType } from "@/types/interviews";

export type PrepListItem = {
  id: string;
  text: string;
  done: boolean;
};

export type InterviewPrepData = {
  checklist?: PrepListItem[];
  questionsToAsk?: PrepListItem[];
  technicalTopics?: PrepListItem[];
  keyRequirements?: string[];
  stageIntroNote?: string;
  practicedQuestionSlugs?: InterviewQuestionSlug[];
};

export type InterviewPrepPageData = {
  stage: InterviewStage;
  application: JobApplicationWithCompany;
  answerBankItems: AnswerBankItem[];
  prepData: InterviewPrepData;
  companyResearchNotes: string | null;
};

export const TECHNICAL_STAGE_TYPES = [
  "technical",
  "live_coding",
  "system_design",
  "take_home",
] as const satisfies readonly InterviewStageType[];

export function isTechnicalStage(stageType: InterviewStageType): boolean {
  return (TECHNICAL_STAGE_TYPES as readonly string[]).includes(stageType);
}

export const STAR_QUESTION_SLUGS = [
  "greatest_achievement",
  "conflict_at_work",
  "leadership_story",
  "failure_story",
] as const satisfies readonly InterviewQuestionSlug[];

export const INTRO_QUESTION_SLUG = "tell_me_about_yourself" as const satisfies InterviewQuestionSlug;
