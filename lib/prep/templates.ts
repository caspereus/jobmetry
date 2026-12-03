import type { InterviewQuestionSlug } from "@/data/interview-questions";
import { en } from "@/lib/i18n/messages/en";
import { id } from "@/lib/i18n/messages/id";
import type { CreateAnswerBankItemInput } from "@/lib/prep/schemas";

export function getTemplatePrefill(
  slug: InterviewQuestionSlug,
): CreateAnswerBankItemInput {
  const enQuestion = en.prep.questions[slug];
  const idQuestion = id.prep.questions[slug];

  return {
    templateSlug: slug,
    questionEn: enQuestion.title,
    questionId: idQuestion.title,
    contentEn: enQuestion.templateEn,
    contentId: idQuestion.templateId,
  };
}

export function getTemplateAnswerPrefill(slug: InterviewQuestionSlug) {
  return {
    contentEn: en.prep.questions[slug].templateEn,
    contentId: id.prep.questions[slug].templateId,
  };
}
