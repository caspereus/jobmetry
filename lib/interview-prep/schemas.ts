import { z } from "zod";

import { INTERVIEW_QUESTION_SLUGS } from "@/data/interview-questions";

const prepListItemSchema = z.object({
  id: z.string().min(1),
  text: z.string().trim().min(1).max(500),
  done: z.boolean(),
});

export const interviewPrepDataSchema = z.object({
  checklist: z.array(prepListItemSchema).max(50).optional(),
  questionsToAsk: z.array(prepListItemSchema).max(50).optional(),
  technicalTopics: z.array(prepListItemSchema).max(50).optional(),
  keyRequirements: z
    .array(z.string().trim().min(1).max(300))
    .max(30)
    .optional(),
  stageIntroNote: z
    .string()
    .trim()
    .max(5000)
    .transform((value) => (value.length === 0 ? undefined : value))
    .optional(),
  practicedQuestionSlugs: z
    .array(z.enum(INTERVIEW_QUESTION_SLUGS))
    .max(20)
    .optional(),
});

export const updateInterviewPrepSchema = z.object({
  prepData: interviewPrepDataSchema.optional(),
  companyResearchNotes: z
    .string()
    .trim()
    .max(10000)
    .transform((value) => (value.length === 0 ? null : value))
    .nullable()
    .optional(),
});

export type UpdateInterviewPrepInput = z.infer<typeof updateInterviewPrepSchema>;
