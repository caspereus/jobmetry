import { z } from "zod";

import { interviewPrepDataSchema } from "@/lib/interview-prep/schemas";
import {
  INTERVIEW_FORMATS,
  INTERVIEW_STAGE_STATUSES,
  INTERVIEW_STAGE_TYPES,
} from "@/types/interviews";

const optionalTrimmedString = z
  .string()
  .trim()
  .transform((value) => (value.length === 0 ? null : value))
  .nullable()
  .optional();

const optionalUrl = z
  .string()
  .trim()
  .url("Enter a valid URL, including https://")
  .nullable()
  .optional()
  .or(z.literal("").transform(() => null));

const optionalDuration = z
  .number()
  .int()
  .min(1, "Duration must be at least 1 minute")
  .max(480, "Duration must be 8 hours or less")
  .nullable()
  .optional();

const interviewersField = z
  .union([
    z.array(z.string().trim().min(1)).max(20),
    z
      .string()
      .trim()
      .transform((value) =>
        value.length === 0
          ? []
          : value
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean),
      ),
  ])
  .optional();

const stageBaseSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Stage name is required")
    .max(200, "Stage name must be 200 characters or fewer"),
  stageType: z.enum(INTERVIEW_STAGE_TYPES),
  customTypeLabel: optionalTrimmedString,
  status: z.enum(INTERVIEW_STAGE_STATUSES).default("pending"),
  scheduledAt: z
    .string()
    .datetime({ offset: true, message: "Enter a valid date and time" })
    .nullable()
    .optional(),
  timezone: optionalTrimmedString,
  durationMinutes: optionalDuration,
  interviewFormat: z.enum(INTERVIEW_FORMATS).nullable().optional(),
  meetingLink: optionalUrl,
  interviewers: interviewersField,
  preparationNotes: optionalTrimmedString,
  prepData: interviewPrepDataSchema.optional(),
  postInterviewNotes: optionalTrimmedString,
  result: optionalTrimmedString,
  nextStep: optionalTrimmedString,
});

function validateCustomTypeLabel(
  data: {
    stageType: (typeof INTERVIEW_STAGE_TYPES)[number];
    customTypeLabel?: string | null;
  },
  ctx: z.RefinementCtx,
) {
  if (data.stageType === "custom" && !data.customTypeLabel?.trim()) {
    ctx.addIssue({
      code: "custom",
      message: "Custom type label is required for custom stages",
      path: ["customTypeLabel"],
    });
  }
}

export const createInterviewStageSchema = stageBaseSchema.superRefine(
  validateCustomTypeLabel,
);

export const updateInterviewStageSchema = stageBaseSchema
  .partial()
  .superRefine((data, ctx) => {
    if (data.stageType === "custom" && data.customTypeLabel === null) {
      ctx.addIssue({
        code: "custom",
        message: "Custom type label is required for custom stages",
        path: ["customTypeLabel"],
      });
    }
  });

export const reorderInterviewStagesSchema = z.object({
  stageIds: z
    .array(z.string().uuid("Invalid stage id"))
    .min(1, "At least one stage is required"),
});

export const createInterviewReminderSchema = z.object({
  remindAt: z.string().datetime({
    offset: true,
    message: "Enter a valid reminder date and time",
  }),
  message: optionalTrimmedString,
});

export type CreateInterviewStageInput = z.infer<
  typeof createInterviewStageSchema
>;
export type UpdateInterviewStageInput = z.infer<
  typeof updateInterviewStageSchema
>;
export type ReorderInterviewStagesInput = z.infer<
  typeof reorderInterviewStagesSchema
>;
export type CreateInterviewReminderInput = z.infer<
  typeof createInterviewReminderSchema
>;

export const quickStatusUpdateSchema = z.object({
  status: z.enum(INTERVIEW_STAGE_STATUSES),
});
