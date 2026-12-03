import { z } from "zod";

import { CV_TEMPLATE_SLUGS } from "@/lib/cv/templates";

const jsonContentSchema: z.ZodType<unknown> = z.lazy(() =>
  z
    .object({
      type: z.string().optional(),
      attrs: z.record(z.string(), z.unknown()).optional(),
      marks: z
        .array(
          z.object({
            type: z.string(),
            attrs: z.record(z.string(), z.unknown()).optional(),
          }),
        )
        .optional(),
      text: z.string().optional(),
      content: z.array(jsonContentSchema).optional(),
    })
    .passthrough(),
);

export const cvContentSchema = z.object({
  version: z.literal(2),
  doc: jsonContentSchema,
  templateSlug: z.string().optional(),
});

export const createCvSchema = z.object({
  title: z.string().trim().min(1).max(200).optional(),
  content: cvContentSchema.optional(),
  templateSlug: z.enum(CV_TEMPLATE_SLUGS).optional(),
});

export const updateCvSchema = z
  .object({
    title: z.string().trim().min(1).max(200).optional(),
    content: cvContentSchema.optional(),
  })
  .refine((value) => value.title !== undefined || value.content !== undefined, {
    message: "At least one field is required",
  });

export type CreateCvInput = z.infer<typeof createCvSchema>;
export type UpdateCvInput = z.infer<typeof updateCvSchema>;
export type CvContentInput = z.infer<typeof cvContentSchema>;
