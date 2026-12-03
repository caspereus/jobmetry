import { z } from "zod";

import { INTERVIEW_QUESTION_SLUGS } from "@/data/interview-questions";

export const createAnswerBankItemSchema = z.object({
  questionEn: z.string().max(500).optional(),
  questionId: z.string().max(500).optional(),
  contentEn: z.string().max(10000).optional(),
  contentId: z.string().max(10000).optional(),
  templateSlug: z.enum(INTERVIEW_QUESTION_SLUGS).nullable().optional(),
});

export const updateAnswerBankItemSchema = z.object({
  questionEn: z.string().max(500).optional(),
  questionId: z.string().max(500).optional(),
  contentEn: z.string().max(10000).optional(),
  contentId: z.string().max(10000).optional(),
});

export type CreateAnswerBankItemInput = z.infer<
  typeof createAnswerBankItemSchema
>;
export type UpdateAnswerBankItemInput = z.infer<
  typeof updateAnswerBankItemSchema
>;
