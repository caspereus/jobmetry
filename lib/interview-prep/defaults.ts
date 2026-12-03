import type { InterviewQuestionSlug } from "@/data/interview-questions";
import type { Translator } from "@/lib/i18n";
import type { InterviewPrepData, PrepListItem } from "@/types/interview-prep";
import { isTechnicalStage } from "@/types/interview-prep";
import type { InterviewStageType } from "@/types/interviews";

const DEFAULT_CHECKLIST_IDS = [
  "review_job_description",
  "research_company",
  "prepare_questions",
  "review_star_stories",
  "test_meeting_link",
  "review_intro",
] as const;

export function getDefaultChecklist(t: Translator): PrepListItem[] {
  return DEFAULT_CHECKLIST_IDS.map((id) => ({
    id,
    text: t(`interviewPrep.defaultChecklist.${id}`),
    done: false,
  }));
}

const QUESTIONS_TO_ASK_BY_STAGE: Partial<
  Record<InterviewStageType, readonly string[]>
> = {
  recruiter_screening: [
    "role_day_to_day",
    "team_structure",
    "hiring_timeline",
  ],
  hiring_manager: [
    "team_success",
    "role_challenges",
    "management_style",
  ],
  technical: [
    "tech_stack",
    "team_practices",
    "onboarding",
  ],
  live_coding: [
    "interview_format",
    "evaluation_criteria",
    "tech_stack",
  ],
  system_design: [
    "architecture",
    "scale_challenges",
    "team_practices",
  ],
  culture_fit: [
    "team_culture",
    "collaboration",
    "growth_opportunities",
  ],
  final: [
    "decision_timeline",
    "team_priorities",
    "onboarding",
  ],
  offer_discussion: [
    "compensation_structure",
    "benefits",
    "start_date",
  ],
};

const FALLBACK_QUESTION_KEYS = [
  "role_day_to_day",
  "team_structure",
  "hiring_timeline",
] as const;

export function getDefaultQuestionsToAsk(
  stageType: InterviewStageType,
  t: Translator,
): PrepListItem[] {
  const keys =
    QUESTIONS_TO_ASK_BY_STAGE[stageType] ?? FALLBACK_QUESTION_KEYS;

  return keys.map((key) => ({
    id: `default:${key}`,
    text: t(`interviewPrep.defaultQuestionsToAsk.${key}`),
    done: false,
  }));
}

const SUGGESTED_SLUGS_BY_STAGE: Partial<
  Record<InterviewStageType, readonly InterviewQuestionSlug[]>
> = {
  recruiter_screening: [
    "tell_me_about_yourself",
    "why_leaving",
    "why_this_company",
    "salary_expectation",
  ],
  hiring_manager: [
    "tell_me_about_yourself",
    "why_this_company",
    "greatest_achievement",
    "leadership_story",
  ],
  technical: ["tell_me_about_yourself", "greatest_achievement"],
  live_coding: ["tell_me_about_yourself", "greatest_achievement"],
  system_design: ["tell_me_about_yourself", "greatest_achievement"],
  culture_fit: [
    "why_this_company",
    "conflict_at_work",
    "leadership_story",
  ],
  final: ["why_this_company", "greatest_achievement", "why_leaving"],
  offer_discussion: ["why_this_company", "salary_expectation"],
};

const FALLBACK_SUGGESTED_SLUGS: InterviewQuestionSlug[] = [
  "tell_me_about_yourself",
  "why_this_company",
  "greatest_achievement",
];

export function getSuggestedQuestionSlugs(
  stageType: InterviewStageType,
): InterviewQuestionSlug[] {
  return [...(SUGGESTED_SLUGS_BY_STAGE[stageType] ?? FALLBACK_SUGGESTED_SLUGS)];
}

const DEFAULT_TECHNICAL_TOPICS = [
  "review_fundamentals",
  "practice_coding",
  "system_design",
] as const;

export function getDefaultTechnicalTopics(t: Translator): PrepListItem[] {
  return DEFAULT_TECHNICAL_TOPICS.map((id) => ({
    id,
    text: t(`interviewPrep.defaultTechnicalTopics.${id}`),
    done: false,
  }));
}

export function resolvePrepData(
  stored: InterviewPrepData | null,
  stageType: InterviewStageType,
  t: Translator,
): InterviewPrepData {
  const checklist =
    stored?.checklist !== undefined
      ? stored.checklist
      : getDefaultChecklist(t);

  const questionsToAsk =
    stored?.questionsToAsk !== undefined
      ? stored.questionsToAsk
      : getDefaultQuestionsToAsk(stageType, t);

  const technicalTopics =
    stored?.technicalTopics !== undefined
      ? stored.technicalTopics
      : isTechnicalStage(stageType)
        ? getDefaultTechnicalTopics(t)
        : [];

  return {
    ...stored,
    checklist,
    questionsToAsk,
    technicalTopics,
    keyRequirements: stored?.keyRequirements ?? [],
    stageIntroNote: stored?.stageIntroNote ?? "",
    practicedQuestionSlugs: stored?.practicedQuestionSlugs ?? [],
  };
}

export function interviewPrepPath(applicationId: string, stageId: string) {
  return `/applications/${applicationId}/interviews/${stageId}/prep`;
}
