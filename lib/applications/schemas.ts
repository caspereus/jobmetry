import { z } from "zod";

import {
  APPLICATION_STATUSES,
  EMPLOYMENT_TYPES,
  WORKPLACE_TYPES,
} from "@/types/applications";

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

const optionalDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid date")
  .nullable()
  .optional();

const optionalSalary = z
  .number()
  .nonnegative("Salary must be zero or greater")
  .nullable()
  .optional();

export const createCompanySchema = z.object({
  name: z.string().trim().min(1, "Company name is required").max(200, "Company name must be 200 characters or fewer"),
  website: optionalUrl,
  logoUrl: optionalUrl,
});

export const createApplicationSchema = z
  .object({
    companyId: z.string().uuid("Invalid company id").optional(),
    companyName: z.string().trim().min(1, "Company name is required").max(200, "Company name must be 200 characters or fewer").optional(),
    position: z.string().trim().min(1, "Position is required").max(200, "Position must be 200 characters or fewer"),
    jobUrl: optionalUrl,
    location: optionalTrimmedString,
    workplaceType: z.enum(WORKPLACE_TYPES).nullable().optional(),
    employmentType: z.enum(EMPLOYMENT_TYPES).nullable().optional(),
    source: optionalTrimmedString,
    appliedDate: optionalDate,
    currentStatus: z.enum(APPLICATION_STATUSES).default("wishlist"),
    salaryMinimum: optionalSalary,
    salaryMaximum: optionalSalary,
    salaryCurrency: z.string().trim().length(3, "Use a 3 letter currency code").default("USD"),
    priority: z
      .number()
      .int()
      .min(1, "Priority must be between 1 and 5")
      .max(5, "Priority must be between 1 and 5")
      .nullable()
      .optional(),
    cvId: z.string().uuid("Invalid CV id").nullable().optional(),
    jobDescription: optionalTrimmedString,
    notes: optionalTrimmedString,
  })
  .superRefine((value, ctx) => {
    if (!value.companyId && !value.companyName) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Choose an existing company or enter a new company name",
        path: ["companyName"],
      });
    }

    if (
      value.salaryMinimum != null &&
      value.salaryMaximum != null &&
      value.salaryMinimum > value.salaryMaximum
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Minimum salary cannot exceed maximum salary",
        path: ["salaryMaximum"],
      });
    }
  });

export const updateApplicationSchema = z
  .object({
    companyId: z.string().uuid("Invalid company id").optional(),
    companyName: z.string().trim().min(1, "Company name is required").max(200, "Company name must be 200 characters or fewer").optional(),
    position: z.string().trim().min(1, "Position is required").max(200, "Position must be 200 characters or fewer").optional(),
    jobUrl: optionalUrl,
    location: optionalTrimmedString,
    workplaceType: z.enum(WORKPLACE_TYPES).nullable().optional(),
    employmentType: z.enum(EMPLOYMENT_TYPES).nullable().optional(),
    source: optionalTrimmedString,
    appliedDate: optionalDate,
    currentStatus: z.enum(APPLICATION_STATUSES).optional(),
    salaryMinimum: optionalSalary,
    salaryMaximum: optionalSalary,
    salaryCurrency: z.string().trim().length(3, "Use a 3 letter currency code").optional(),
    priority: z
      .number()
      .int()
      .min(1, "Priority must be between 1 and 5")
      .max(5, "Priority must be between 1 and 5")
      .nullable()
      .optional(),
    cvId: z.string().uuid("Invalid CV id").nullable().optional(),
    jobDescription: optionalTrimmedString,
    notes: optionalTrimmedString,
    archivedAt: z.string().datetime().nullable().optional(),
  })
  .superRefine((value, ctx) => {
    if (value.companyId && value.companyName) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Choose an existing company or create a new one, not both",
        path: ["companyName"],
      });
    }

    if (
      value.salaryMinimum != null &&
      value.salaryMaximum != null &&
      value.salaryMinimum > value.salaryMaximum
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Minimum salary cannot exceed maximum salary",
        path: ["salaryMaximum"],
      });
    }
  });

export const archiveApplicationsSchema = z.union([
  z.object({
    all: z.literal(true),
  }),
  z.object({
    ids: z.array(z.string().uuid("Invalid application id")).min(1),
  }),
]);

export type CreateApplicationInput = z.infer<typeof createApplicationSchema>;
export type UpdateApplicationInput = z.infer<typeof updateApplicationSchema>;
export type CreateCompanyInput = z.infer<typeof createCompanySchema>;
export type ArchiveApplicationsInput = z.infer<typeof archiveApplicationsSchema>;
